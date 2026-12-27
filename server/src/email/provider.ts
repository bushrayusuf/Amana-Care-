export interface EmailMessage {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
  idempotencyKey: string;
}

export type EmailSendOutcome =
  | { status: 'accepted'; messageId: string; simulated?: boolean }
  | {
      status: 'rejected';
      reasonCode: string;
      httpStatus?: number;
      failedField?: string;
    }
  | {
      status: 'unknown';
      reasonCode: string;
      httpStatus?: number;
      failedField?: string;
    };

export interface EmailProvider {
  readonly name: string;
  send(message: EmailMessage): Promise<EmailSendOutcome>;
}
