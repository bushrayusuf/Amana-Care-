import type { EmailMessage, EmailProvider, EmailSendOutcome } from './provider.js';

/**
 * Non-production console simulator. Never prints personal data and is
 * forbidden when NODE_ENV=production or DEPLOY_ENV=production.
 */
export class ConsoleEmailProvider implements EmailProvider {
  readonly name = 'console';

  constructor(isProduction: boolean) {
    if (isProduction) {
      throw new Error('ConsoleEmailProvider cannot be used in production.');
    }
  }

  async send(message: EmailMessage): Promise<EmailSendOutcome> {
    // Log only non-PII metadata (idempotency key suffix).
    console.info(`[email:console] simulated send (key=${message.idempotencyKey.slice(0, 16)}...)`);
    return {
      status: 'accepted',
      messageId: `simulated-${message.idempotencyKey.slice(0, 12)}`,
      simulated: true,
    };
  }
}
