import type { ContactFieldName } from './contactSchema.js';

export type ApiErrorCode =
  | 'VALIDATION_ERROR'
  | 'INVALID_ORIGIN'
  | 'PAYLOAD_TOO_LARGE'
  | 'UNSUPPORTED_MEDIA_TYPE'
  | 'IP_RATE_LIMIT'
  | 'EMAIL_DAILY_LIMIT'
  | 'EMAIL_NOT_CONFIGURED'
  | 'SEND_FAILED'
  | 'SEND_UNCONFIRMED'
  | 'BAD_REQUEST';

export interface ApiErrorResponse {
  ok: false;
  code: ApiErrorCode;
  message: string;
  fieldErrors?: Partial<Record<ContactFieldName, string>>;
  retryAfterSeconds?: number;
}

export interface ApiSuccessResponse {
  ok: true;
  ackSent: boolean;
  referenceId: string;
  simulated?: boolean;
}

export interface HealthResponse {
  status: 'ok';
}
