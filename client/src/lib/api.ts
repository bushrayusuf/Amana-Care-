import type {
  ApiErrorResponse,
  ApiSuccessResponse,
  ContactSubmissionInput,
} from '@amana-care/shared';

export type SubmitEnquiryResult =
  | { kind: 'success'; data: ApiSuccessResponse }
  | { kind: 'api_error'; status: number; error: ApiErrorResponse }
  | { kind: 'network_or_timeout' };

function getApiBaseUrl(): string {
  const configured = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();
  if (configured && configured.length > 0) {
    return configured.replace(/\/+$/, '');
  }
  if (import.meta.env.DEV) {
    // Dev mode uses Vite proxy `/api` -> http://localhost:3001
    return '';
  }
  throw new Error('VITE_API_BASE_URL is not configured for production.');
}

export async function submitContactEnquiry(
  payload: ContactSubmissionInput,
  options?: { onSlowRequest?: () => void },
): Promise<SubmitEnquiryResult> {
  const baseUrl = getApiBaseUrl();
  const endpoint = `${baseUrl}/api/contact`;
  const controller = new AbortController();

  const slowTimer = window.setTimeout(() => {
    options?.onSlowRequest?.();
  }, 8000);

  const timeoutTimer = window.setTimeout(() => {
    controller.abort();
  }, 75000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const contentType = response.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
      return {
        kind: 'api_error',
        status: response.status,
        error: {
          ok: false,
          code: response.status >= 500 ? 'SEND_UNCONFIRMED' : 'BAD_REQUEST',
          message: 'Unexpected response from server.',
        },
      };
    }

    const parsed = (await response.json()) as ApiSuccessResponse | ApiErrorResponse;
    if (response.ok && parsed.ok) {
      return { kind: 'success', data: parsed };
    }

    if (!parsed.ok) {
      return { kind: 'api_error', status: response.status, error: parsed };
    }

    return { kind: 'network_or_timeout' };
  } catch {
    return { kind: 'network_or_timeout' };
  } finally {
    window.clearTimeout(slowTimer);
    window.clearTimeout(timeoutTimer);
  }
}
