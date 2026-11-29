import cors from 'cors';
import express, {
  type NextFunction,
  type Request,
  type Response,
} from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import {
  contactSubmissionSchema,
  type ApiErrorResponse,
  type ContactFieldName,
  type HealthResponse,
} from '@amana-care/shared';
import { isEmailConfigValid, type ServerConfig } from './config/env.js';
import { ConsoleEmailProvider } from './email/consoleProvider.js';
import type { EmailProvider } from './email/provider.js';
import { ResendEmailProvider } from './email/resendProvider.js';
import { EnquiryService } from './services/enquiryService.js';

export interface CreateAppOptions {
  config: ServerConfig;
  emailProvider?: EmailProvider;
  now?: () => number;
}

function sendError(
  res: Response,
  status: number,
  payload: ApiErrorResponse,
): void {
  res.status(status).json(payload);
}

export function createApp(options: CreateAppOptions) {
  const { config } = options;
  const app = express();

  app.set('trust proxy', config.trustProxy);

  app.use(helmet());

  const allowedSet = new Set(config.allowedOrigins);

  // Enforce strict Origin allowlist on CORS preflight and POST requests
  app.use((req: Request, res: Response, next: NextFunction) => {
    const origin = req.headers.origin;
    if (origin) {
      const normalized = origin.replace(/\/+$/, '');
      if (!allowedSet.has(normalized)) {
        sendError(res, 403, {
          ok: false,
          code: 'INVALID_ORIGIN',
          message: 'Origin not allowed.',
        });
        return;
      }
    }
    next();
  });

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) {
          callback(null, true);
          return;
        }
        const normalized = origin.replace(/\/+$/, '');
        callback(null, allowedSet.has(normalized));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Accept'],
    }),
  );

  // Health endpoint — returns status only, no secrets, no email sent
  app.get('/api/health', (_req: Request, res: Response) => {
    const body: HealthResponse = { status: 'ok' };
    res.status(200).json(body);
  });

  const ipLimiter = rateLimit({
    windowMs: config.rateLimitWindowMs,
    max: config.rateLimitMax,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req: Request, res: Response) => {
      sendError(res, 429, {
        ok: false,
        code: 'IP_RATE_LIMIT',
        message: 'Too many attempts. Please wait a few minutes and try again.',
      });
    },
  });

  // Require JSON content-type on POST /api/contact before body parsing
  app.post('/api/contact', (req: Request, res: Response, next: NextFunction) => {
    if (!req.is('application/json')) {
      sendError(res, 415, {
        ok: false,
        code: 'UNSUPPORTED_MEDIA_TYPE',
        message: 'Content-Type must be application/json.',
      });
      return;
    }
    next();
  });

  app.post('/api/contact', ipLimiter);
  app.post('/api/contact', express.json({ limit: '10kb' }));

  // Handle body parser errors (413 payload too large, 400 malformed JSON)
  app.use(
    (
      err: Error & { type?: string; status?: number },
      _req: Request,
      res: Response,
      next: NextFunction,
    ) => {
      if (err.type === 'entity.too.large' || err.status === 413) {
        sendError(res, 413, {
          ok: false,
          code: 'PAYLOAD_TOO_LARGE',
          message: 'Request body exceeds the 10 KB limit.',
        });
        return;
      }
      if (err instanceof SyntaxError && err.status === 400) {
        sendError(res, 400, {
          ok: false,
          code: 'BAD_REQUEST',
          message: 'Invalid JSON request body.',
        });
        return;
      }
      next(err);
    },
  );

  // Initialize email service only when config is valid (or injected in tests)
  const emailConfigured =
    options.emailProvider !== undefined || isEmailConfigValid(config);

  let enquiryService: EnquiryService | null = null;
  if (emailConfigured) {
    let provider: EmailProvider | undefined = options.emailProvider;
    if (!provider) {
      if (config.emailProvider === 'resend') {
        provider = new ResendEmailProvider(config.resendApiKey);
      } else if (config.emailProvider === 'console') {
        const isProd =
          config.nodeEnv === 'production' || config.deployEnv === 'production';
        provider = new ConsoleEmailProvider(isProd);
      }
    }
    if (provider) {
      enquiryService = new EnquiryService({
        provider,
        emailFrom: config.emailFrom || 'Amana Care Test <test@example.com>',
        orgNotifyEmail: config.orgNotifyEmail || 'org@example.com',
        ackReplyTo: config.ackReplyTo || 'reply@example.com',
        now: options.now,
      });
    }
  }

  app.post('/api/contact', async (req: Request, res: Response) => {
    if (typeof req.body !== 'object' || req.body === null || Array.isArray(req.body)) {
      sendError(res, 400, {
        ok: false,
        code: 'BAD_REQUEST',
        message: 'Invalid request body.',
      });
      return;
    }

    const rawBody = req.body as Record<string, unknown>;

    // Honeypot check: if filled, send nothing and return generic 400 (never fake success)
    if (
      typeof rawBody.contactFaxExt === 'string' &&
      rawBody.contactFaxExt.trim().length > 0
    ) {
      sendError(res, 400, {
        ok: false,
        code: 'BAD_REQUEST',
        message: 'Unable to process request.',
      });
      return;
    }

    // Shared Zod validation
    const parsed = contactSubmissionSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<ContactFieldName, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as ContactFieldName | undefined;
        if (
          (key === 'fullName' ||
            key === 'email' ||
            key === 'phone' ||
            key === 'message') &&
          !fieldErrors[key]
        ) {
          fieldErrors[key] = issue.message;
        }
      }
      sendError(res, 400, {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    // Email config check after request & validation checks
    if (!enquiryService) {
      sendError(res, 503, {
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        message: 'Enquiry email service is currently unavailable.',
      });
      return;
    }

    const outcome = await enquiryService.handleSubmission(parsed.data);
    if (outcome.status === 200) {
      res.status(200).json(outcome.body);
      return;
    }

    if (outcome.retryAfterSeconds !== undefined) {
      res.setHeader('Retry-After', String(outcome.retryAfterSeconds));
    }
    sendError(res, outcome.status, outcome.body);
  });

  // Fallback safe error handler (no stack traces exposed)
  app.use((_err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    sendError(res, 500, {
      ok: false,
      code: 'BAD_REQUEST',
      message: 'An unexpected error occurred.',
    });
  });

  return app;
}
