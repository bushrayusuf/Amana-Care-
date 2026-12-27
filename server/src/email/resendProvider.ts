import { Resend } from 'resend';
import type { EmailMessage, EmailProvider, EmailSendOutcome } from './provider.js';

const DEFAULT_TIMEOUT_MS = 10_000;

const REJECTED_ERROR_NAMES = new Set([
  'validation_error',
  'missing_required_field',
  'invalid_api_key',
  'restricted_api_key',
  'missing_api_key',
  'invalid_from_address',
  'invalid_to_address',
  'invalid_access',
  'not_found',
  'method_not_allowed',
  'invalid_parameter',
  'invalid_region',
  'daily_quota_exceeded',
  'monthly_quota_exceeded',
  'security_error',
  'invalid_attachment',
]);

const UNKNOWN_CONFLICT_NAMES = new Set([
  'invalid_idempotent_request',
  'concurrent_idempotent_requests',
]);

export interface ResendErrorLike {
  name?: string;
  statusCode?: number | null;
  message?: string;
}

/**
 * Extracts a safe, non-PII field/cause identifier from Resend's error payload.
 * Never returns raw error messages because they may echo recipient or sender emails.
 */
export function extractSafeFailedField(error: ResendErrorLike): string {
  const msg = (error.message ?? '').toLowerCase();
  if (!msg) return 'unspecified';

  if (
    msg.includes('only send testing emails') ||
    msg.includes('verify a domain')
  ) {
    return 'from_testing_restriction';
  }
  if (msg.includes('domain is not verified') || msg.includes('not verified')) {
    return 'from_unverified_domain';
  }
  if (/\bfrom\b|`from`|from address|from field/.test(msg)) {
    return 'from';
  }
  if (/\breply_to\b|\breply-to\b|\breplyto\b|`reply_to`/.test(msg)) {
    return 'reply_to';
  }
  if (/\bto\b|`to`|to field|recipient/.test(msg)) {
    return 'to';
  }
  if (msg.includes('idempotency')) {
    return 'idempotency_key';
  }
  if (msg.includes('subject')) {
    return 'subject';
  }
  if (msg.includes('html') || msg.includes('text')) {
    return 'body';
  }
  if (msg.includes('api key') || msg.includes('api_key')) {
    return 'api_key';
  }
  return 'unspecified';
}

export function classifyResendError(error: ResendErrorLike): EmailSendOutcome {
  const name = (error.name ?? 'unknown_error').toLowerCase();
  const status = error.statusCode ?? null;
  const httpStatus = typeof status === 'number' ? status : undefined;
  const failedField = error.message ? extractSafeFailedField(error) : undefined;
  const meta = {
    ...(httpStatus !== undefined ? { httpStatus } : {}),
    ...(failedField ? { failedField } : {}),
  };

  if (UNKNOWN_CONFLICT_NAMES.has(name) || status === 409) {
    return { status: 'unknown', reasonCode: name || 'idempotency_conflict', ...meta };
  }

  if (status !== null && status >= 500) {
    return { status: 'unknown', reasonCode: name || `http_${status}`, ...meta };
  }

  if (name === 'rate_limit_exceeded' || status === 429) {
    return { status: 'unknown', reasonCode: name, ...meta };
  }

  if (
    REJECTED_ERROR_NAMES.has(name) ||
    (status !== null && status >= 400 && status < 500)
  ) {
    return { status: 'rejected', reasonCode: name || `http_${status}`, ...meta };
  }

  return { status: 'unknown', reasonCode: name, ...meta };
}

export class ResendEmailProvider implements EmailProvider {
  readonly name = 'resend';
  private readonly client: Resend;
  private readonly timeoutMs: number;

  constructor(apiKey: string, timeoutMs: number = DEFAULT_TIMEOUT_MS) {
    this.client = new Resend(apiKey);
    this.timeoutMs = timeoutMs;
  }

  async send(message: EmailMessage): Promise<EmailSendOutcome> {
    let timer: NodeJS.Timeout | undefined;
    try {
      const sendPromise = this.client.emails.send(
        {
          from: message.from.replace(/[\r\n]+/g, ' ').trim(),
          to: [message.to.replace(/[\r\n]+/g, ' ').trim()],
          replyTo: message.replyTo.replace(/[\r\n]+/g, ' ').trim(),
          subject: message.subject.replace(/[\r\n]+/g, ' ').trim(),
          html: message.html,
          text: message.text,
        },
        {
          idempotencyKey: message.idempotencyKey,
        },
      );

      const timeoutPromise = new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          reject(new Error('RESEND_TIMEOUT'));
        }, this.timeoutMs);
      });

      const response = await Promise.race([sendPromise, timeoutPromise]);

      if (response.error) {
        return classifyResendError(response.error);
      }

      if (response.data && typeof response.data.id === 'string' && response.data.id.trim()) {
        return { status: 'accepted', messageId: response.data.id.trim() };
      }

      return { status: 'unknown', reasonCode: 'missing_message_id' };
    } catch (err) {
      if (err instanceof Error && err.message === 'RESEND_TIMEOUT') {
        return { status: 'unknown', reasonCode: 'send_timeout' };
      }
      return { status: 'unknown', reasonCode: 'network_or_sdk_exception' };
    } finally {
      if (timer) clearTimeout(timer);
    }
  }
}
