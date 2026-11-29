import dotenv from 'dotenv';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, '../../.env') });

export interface ServerConfig {
  nodeEnv: 'development' | 'production' | 'test';
  deployEnv: 'production' | 'preview';
  port: number;
  allowedOrigins: string[];
  emailProvider: 'resend' | 'console' | 'unconfigured';
  resendApiKey: string;
  emailFrom: string;
  orgNotifyEmail: string;
  ackReplyTo: string;
  siteUrl: string;
  trustProxy: boolean | number | string;
  rateLimitMax: number;
  rateLimitWindowMs: number;
}

function parseTrustProxy(raw: string | undefined): boolean | number | string {
  if (!raw || raw.trim() === '') return false;
  const trimmed = raw.trim().toLowerCase();
  if (trimmed === 'false') return false;
  if (trimmed === 'true') return true;
  if (/^\d+$/.test(trimmed)) return Number.parseInt(trimmed, 10);
  return raw.trim();
}

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw.trim(), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function isValidEmail(raw: string): boolean {
  const trimmed = raw.trim();
  const match = trimmed.match(/<([^>]+)>/);
  const addr = (match?.[1] ?? trimmed).trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr) && addr.length <= 254;
}

export function loadServerConfig(env: NodeJS.ProcessEnv = process.env): ServerConfig {
  const rawNodeEnv = env.NODE_ENV?.trim();
  const nodeEnv: ServerConfig['nodeEnv'] =
    rawNodeEnv === 'production' || rawNodeEnv === 'test' ? rawNodeEnv : 'development';

  const deployEnv: ServerConfig['deployEnv'] =
    env.DEPLOY_ENV?.trim() === 'production' ? 'production' : 'preview';

  const port = parsePositiveInt(env.PORT, 3001);

  const rawOrigins = env.ALLOWED_ORIGINS?.trim() ?? '';
  const allowedOrigins = rawOrigins
    ? rawOrigins
        .split(',')
        .map((o) => o.trim().replace(/\/+$/, ''))
        .filter((o) => o.length > 0 && o !== '*')
    : nodeEnv === 'production'
      ? []
      : ['http://localhost:5173'];

  const rawProvider = env.EMAIL_PROVIDER?.trim().toLowerCase();
  let emailProvider: ServerConfig['emailProvider'] = 'unconfigured';
  if (rawProvider === 'resend') {
    emailProvider = 'resend';
  } else if (rawProvider === 'console') {
    emailProvider = 'console';
  }

  return {
    nodeEnv,
    deployEnv,
    port,
    allowedOrigins,
    emailProvider,
    resendApiKey: env.RESEND_API_KEY?.trim() ?? '',
    emailFrom: env.EMAIL_FROM?.trim() ?? '',
    orgNotifyEmail: env.ORG_NOTIFY_EMAIL?.trim() ?? '',
    ackReplyTo: env.ACK_REPLY_TO?.trim() ?? '',
    siteUrl: env.SITE_URL?.trim() ?? '',
    trustProxy: parseTrustProxy(env.TRUST_PROXY),
    rateLimitMax: parsePositiveInt(env.RATE_LIMIT_MAX, 5),
    rateLimitWindowMs: parsePositiveInt(env.RATE_LIMIT_WINDOW_MS, 15 * 60 * 1000),
  };
}

export function isEmailConfigValid(config: ServerConfig): boolean {
  const isProd = config.nodeEnv === 'production' || config.deployEnv === 'production';

  if (config.emailProvider === 'console') {
    // Server must refuse to use console mode in production.
    return !isProd;
  }

  if (config.emailProvider !== 'resend') {
    return false;
  }

  return (
    config.resendApiKey.length > 0 &&
    !config.resendApiKey.toLowerCase().includes('placeholder') &&
    isValidEmail(config.emailFrom) &&
    isValidEmail(config.orgNotifyEmail) &&
    isValidEmail(config.ackReplyTo)
  );
}
