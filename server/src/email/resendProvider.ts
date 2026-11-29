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

export function classifyResendError(error: {
  name?: string;
  statusCode?: number | null;
}): EmailSendOutcome {
  const name = (error.name ?? 'unknown_error').toLowerCase();
  const status = error.statusCode ?? null;

  if (UNKNOWN_CONFLICT_NAMES.has(name) || status === 409) {
    return { status: 'unknown', reasonCode: name || 'idempotency_conflict' };
  }

  if (status !== null && status >= 500) {
    return { status: 'unknown', reasonCode: name || `http_${status}` };
  }

  if (name === 'rate_limit_exceeded' || status === 429) {
    return { status: 'unknown', reasonCode: name };
  }

  if (
    REJECTED_ERROR_NAMES.has(name) ||
    (status !== null && status >= 400 && status < 500)
  ) {
    return { status: 'rejected', reasonCode: name || `http_${status}` };
  }

  return { status: 'unknown', reasonCode: name };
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
          from: message.from,
          to: [message.to],
          replyTo: message.replyTo,
          subject: message.subject,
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
