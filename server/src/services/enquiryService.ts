import { createHash, randomUUID } from 'node:crypto';
import {
  normalizeEmail,
  normalizePhone,
  type ApiErrorResponse,
  type ApiSuccessResponse,
  type ContactSubmissionInput,
} from '@amana-care/shared';
import type { EmailProvider } from '../email/provider.js';
import {
  buildOrganizationEmail,
  buildVisitorAckEmail,
} from '../email/templates.js';

const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;
const MAX_EMAILS_PER_24H = 3;

interface EmailSlot {
  slotId: string;
  submissionKey: string;
  state: 'pending' | 'accepted' | 'unknown';
  expiresAt: number;
}

interface CachedSubmission {
  expiresAt: number;
  state: 'accepted' | 'unknown';
  referenceId: string;
  orgMessageId?: string;
  ackSent?: boolean;
  ackMessageId?: string;
  simulated?: boolean;
}

export type EnquiryOutcome =
  | { status: 200; body: ApiSuccessResponse }
  | { status: 429 | 502 | 503; body: ApiErrorResponse; retryAfterSeconds?: number };

export interface EnquiryServiceOptions {
  provider: EmailProvider;
  emailFrom: string;
  orgNotifyEmail: string;
  ackReplyTo: string;
  now?: () => number;
}

function sha256Hex(value: string): string {
  return createHash('sha256').update(value, 'utf8').digest('hex');
}

export function computeContentHash(submission: ContactSubmissionInput): string {
  return sha256Hex(
    JSON.stringify({
      fullName: submission.fullName,
      email: normalizeEmail(submission.email),
      phone: normalizePhone(submission.phone),
      message: submission.message,
      submittedAt: submission.submittedAt,
    }),
  );
}

export function computeReferenceId(submissionId: string, contentHash: string): string {
  return `AC-${sha256Hex(`${submissionId}:${contentHash}`).slice(0, 8).toUpperCase()}`;
}

export function buildIdempotencyKey(
  submissionId: string,
  contentHash: string,
  emailType: 'org' | 'ack',
): string {
  // 36 + 1 + 64 + 1 + 3 = 105 chars, strictly <= Resend's 256-char limit.
  return `${submissionId}:${contentHash}:${emailType}`;
}

function formatDiagnosticSuffix(outcome: {
  httpStatus?: number;
  failedField?: string;
}): string {
  const parts: string[] = [];
  if (outcome.httpStatus !== undefined) {
    parts.push(`httpStatus=${outcome.httpStatus}`);
  }
  if (outcome.failedField) {
    parts.push(`field=${outcome.failedField}`);
  }
  return parts.length > 0 ? ` ${parts.join(' ')}` : '';
}

export class EnquiryService {
  private readonly provider: EmailProvider;
  private readonly emailFrom: string;
  private readonly orgNotifyEmail: string;
  private readonly ackReplyTo: string;
  private readonly now: () => number;

  private readonly emailSlots = new Map<string, EmailSlot[]>();
  private readonly submissionCache = new Map<string, CachedSubmission>();
  private readonly inFlight = new Map<string, Promise<EnquiryOutcome>>();

  constructor(options: EnquiryServiceOptions) {
    this.provider = options.provider;
    this.emailFrom = options.emailFrom;
    this.orgNotifyEmail = options.orgNotifyEmail;
    this.ackReplyTo = options.ackReplyTo;
    this.now = options.now ?? (() => Date.now());
  }

  private pruneExpired(nowMs: number): void {
    for (const [key, entry] of this.submissionCache.entries()) {
      if (entry.expiresAt <= nowMs) {
        this.submissionCache.delete(key);
      }
    }
    for (const [emailHash, slots] of this.emailSlots.entries()) {
      const active = slots.filter((slot) => slot.expiresAt > nowMs);
      if (active.length === 0) {
        this.emailSlots.delete(emailHash);
      } else if (active.length !== slots.length) {
        this.emailSlots.set(emailHash, active);
      }
    }
  }

  private reserveSlotSynchronously(
    emailHash: string,
    submissionKey: string,
    nowMs: number,
  ):
    | { allowed: true; slotId: string }
    | { allowed: false; retryAfterSeconds: number } {
    this.pruneExpired(nowMs);

    const slots = this.emailSlots.get(emailHash) ?? [];
    const existingForSubmission = slots.find(
      (slot) => slot.submissionKey === submissionKey,
    );
    if (existingForSubmission) {
      return { allowed: true, slotId: existingForSubmission.slotId };
    }

    if (slots.length >= MAX_EMAILS_PER_24H) {
      const oldestExpiry = Math.min(...slots.map((s) => s.expiresAt));
      const retryAfterSeconds = Math.max(1, Math.ceil((oldestExpiry - nowMs) / 1000));
      return { allowed: false, retryAfterSeconds };
    }

    const slotId = randomUUID();
    slots.push({
      slotId,
      submissionKey,
      state: 'pending',
      expiresAt: nowMs + TWENTY_FOUR_HOURS_MS,
    });
    this.emailSlots.set(emailHash, slots);
    return { allowed: true, slotId };
  }

  private updateSlotState(
    emailHash: string,
    slotId: string,
    state: 'accepted' | 'unknown',
    nowMs: number,
  ): void {
    const slots = this.emailSlots.get(emailHash);
    if (!slots) return;
    const target = slots.find((s) => s.slotId === slotId);
    if (target) {
      target.state = state;
      target.expiresAt = nowMs + TWENTY_FOUR_HOURS_MS;
    }
  }

  private releaseSlot(emailHash: string, slotId: string): void {
    const slots = this.emailSlots.get(emailHash);
    if (!slots) return;
    const remaining = slots.filter((s) => s.slotId !== slotId);
    if (remaining.length === 0) {
      this.emailSlots.delete(emailHash);
    } else {
      this.emailSlots.set(emailHash, remaining);
    }
  }

  async handleSubmission(submission: ContactSubmissionInput): Promise<EnquiryOutcome> {
    const nowMs = this.now();
    this.pruneExpired(nowMs);

    const contentHash = computeContentHash(submission);
    const submissionKey = `${submission.submissionId}:${contentHash}`;
    const referenceId = computeReferenceId(submission.submissionId, contentHash);
    const emailHash = sha256Hex(normalizeEmail(submission.email));

    // 1. Concurrent duplicate check
    const activePromise = this.inFlight.get(submissionKey);
    if (activePromise) {
      return activePromise;
    }

    // 2. Completed duplicate lookup
    const cached = this.submissionCache.get(submissionKey);
    if (cached && cached.state === 'accepted' && cached.orgMessageId) {
      console.info(
        `[enquiry] ref=${referenceId} outcome=duplicate_cached providerId=${cached.orgMessageId}`,
      );
      return {
        status: 200,
        body: {
          ok: true,
          ackSent: Boolean(cached.ackSent),
          referenceId: cached.referenceId,
          ...(cached.simulated ? { simulated: true } : {}),
        },
      };
    }

    // 3. Per-email daily limit (reuses slot automatically if retry of 'unknown' submission)
    const reservation = this.reserveSlotSynchronously(emailHash, submissionKey, nowMs);
    if (!reservation.allowed) {
      console.info(`[enquiry] ref=${referenceId} outcome=email_daily_limit`);
      return {
        status: 429,
        retryAfterSeconds: reservation.retryAfterSeconds,
        body: {
          ok: false,
          code: 'EMAIL_DAILY_LIMIT',
          message:
            'This email address has reached the website limit of 3 enquiries in 24 hours. Please try again later.',
          retryAfterSeconds: reservation.retryAfterSeconds,
        },
      };
    }

    // 4. Execute send pipeline and register in-flight promise synchronously
    const workPromise = this.executeSend({
      submission,
      contentHash,
      submissionKey,
      referenceId,
      emailHash,
      slotId: reservation.slotId,
      nowMs,
    });

    this.inFlight.set(submissionKey, workPromise);
    try {
      return await workPromise;
    } finally {
      this.inFlight.delete(submissionKey);
    }
  }

  private async executeSend(params: {
    submission: ContactSubmissionInput;
    contentHash: string;
    submissionKey: string;
    referenceId: string;
    emailHash: string;
    slotId: string;
    nowMs: number;
  }): Promise<EnquiryOutcome> {
    const {
      submission,
      contentHash,
      submissionKey,
      referenceId,
      emailHash,
      slotId,
      nowMs,
    } = params;

    const orgTemplate = buildOrganizationEmail(submission, referenceId, nowMs);
    const orgOutcome = await this.provider.send({
      from: this.emailFrom,
      to: this.orgNotifyEmail,
      replyTo: orgTemplate.replyTo,
      subject: orgTemplate.subject,
      html: orgTemplate.html,
      text: orgTemplate.text,
      idempotencyKey: buildIdempotencyKey(submission.submissionId, contentHash, 'org'),
    });

    if (orgOutcome.status === 'rejected') {
      this.releaseSlot(emailHash, slotId);
      this.submissionCache.delete(submissionKey);
      console.info(
        `[enquiry] ref=${referenceId} outcome=org_rejected reason=${orgOutcome.reasonCode}${formatDiagnosticSuffix(orgOutcome)}`,
      );
      return {
        status: 502,
        body: {
          ok: false,
          code: 'SEND_FAILED',
          message: 'Sorry, we could not send your enquiry. Please try again.',
        },
      };
    }

    if (orgOutcome.status === 'unknown') {
      // Hold slot for 24h against this submissionKey; never treat 409 as accepted without stored message ID.
      const checkTime = this.now();
      this.updateSlotState(emailHash, slotId, 'unknown', checkTime);
      this.submissionCache.set(submissionKey, {
        expiresAt: checkTime + TWENTY_FOUR_HOURS_MS,
        state: 'unknown',
        referenceId,
      });
      console.info(
        `[enquiry] ref=${referenceId} outcome=org_unknown reason=${orgOutcome.reasonCode}${formatDiagnosticSuffix(orgOutcome)}`,
      );
      return {
        status: 502,
        body: {
          ok: false,
          code: 'SEND_UNCONFIRMED',
          message:
            'We could not confirm whether your enquiry was sent. You can try again without changing the form.',
        },
      };
    }

    // Organization email accepted with message ID!
    const acceptMs = this.now();
    this.updateSlotState(emailHash, slotId, 'accepted', acceptMs);

    const ackTemplate = buildVisitorAckEmail(
      submission.fullName,
      this.ackReplyTo,
      referenceId,
    );
    const ackOutcome = await this.provider.send({
      from: this.emailFrom,
      to: submission.email,
      replyTo: ackTemplate.replyTo,
      subject: ackTemplate.subject,
      html: ackTemplate.html,
      text: ackTemplate.text,
      idempotencyKey: buildIdempotencyKey(submission.submissionId, contentHash, 'ack'),
    });

    const ackSent = ackOutcome.status === 'accepted';
    if (!ackSent) {
      console.info(
        `[enquiry] ref=${referenceId} outcome=ack_${ackOutcome.status} reason=${ackOutcome.reasonCode}${formatDiagnosticSuffix(ackOutcome)}`,
      );
    }
    const simulated = Boolean(orgOutcome.simulated || (ackOutcome.status === 'accepted' && ackOutcome.simulated));

    this.submissionCache.set(submissionKey, {
      expiresAt: acceptMs + TWENTY_FOUR_HOURS_MS,
      state: 'accepted',
      referenceId,
      orgMessageId: orgOutcome.messageId,
      ackSent,
      ackMessageId: ackOutcome.status === 'accepted' ? ackOutcome.messageId : undefined,
      simulated,
    });

    console.info(
      `[enquiry] ref=${referenceId} outcome=accepted orgId=${orgOutcome.messageId} ackSent=${ackSent}`,
    );

    return {
      status: 200,
      body: {
        ok: true,
        ackSent,
        referenceId,
        ...(simulated ? { simulated: true } : {}),
      },
    };
  }
}
