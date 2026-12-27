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

function stripWrappingQuotes(raw: string | undefined): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function parseTrustProxy(raw: string | undefined): boolean | number | string {
  if (!raw || raw.trim() === '') return false;
  const trimmed = stripWrappingQuotes(raw).toLowerCase();
  if (trimmed === 'false') return false;
  if (trimmed === 'true') return true;
  if (/^\d+$/.test(trimmed)) return Number.parseInt(trimmed, 10);
  return stripWrappingQuotes(raw);
}

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const parsed = Number.parseInt(stripWrappingQuotes(raw), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

const BARE_EMAIL_RE = /^[^\s@<>,;"']+@[^\s@<>,;"']+\.[^\s@<>,;"']+$/;
const DISPLAY_MAILBOX_RE = /^[^<>\r\n]+<\s*([^\s@<>,;"']+@[^\s@<>,;"']+\.[^\s@<>,;"']+)\s*>$/;

export function extractBareEmailAddress(raw: string): string | null {
  const cleaned = stripWrappingQuotes(raw);
  if (!cleaned || /[\r\n]/.test(cleaned)) return null;
  if (BARE_EMAIL_RE.test(cleaned)) {
    return cleaned.length <= 254 ? cleaned : null;
  }
  const match = cleaned.match(DISPLAY_MAILBOX_RE);
  if (!match) return null;
  const addr = match[1]!.trim();
  return BARE_EMAIL_RE.test(addr) && addr.length <= 254 ? addr : null;
}

function isValidEmail(raw: string, allowDisplayName: boolean): boolean {
  const cleaned = stripWrappingQuotes(raw);
  if (!cleaned || /[\r\n]/.test(cleaned)) return false;
  if (BARE_EMAIL_RE.test(cleaned)) {
    return cleaned.length <= 254;
  }
  if (!allowDisplayName) return false;
  return extractBareEmailAddress(cleaned) !== null;
}

export function loadServerConfig(env: NodeJS.ProcessEnv = process.env): ServerConfig {
  const rawNodeEnv = stripWrappingQuotes(env.NODE_ENV);
  const nodeEnv: ServerConfig['nodeEnv'] =
    rawNodeEnv === 'production' || rawNodeEnv === 'test' ? rawNodeEnv : 'development';

  const deployEnv: ServerConfig['deployEnv'] =
    stripWrappingQuotes(env.DEPLOY_ENV) === 'production' ? 'production' : 'preview';

  const port = parsePositiveInt(env.PORT, 3001);

  const rawOrigins = stripWrappingQuotes(env.ALLOWED_ORIGINS);
  const allowedOrigins = rawOrigins
    ? rawOrigins
        .split(',')
        .map((o) => stripWrappingQuotes(o).replace(/\/+$/, ''))
        .filter((o) => o.length > 0 && o !== '*')
    : nodeEnv === 'production'
      ? []
      : ['http://localhost:5173'];

  const rawProvider = stripWrappingQuotes(env.EMAIL_PROVIDER).toLowerCase();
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
    resendApiKey: stripWrappingQuotes(env.RESEND_API_KEY),
    emailFrom: stripWrappingQuotes(env.EMAIL_FROM),
    orgNotifyEmail: stripWrappingQuotes(env.ORG_NOTIFY_EMAIL),
    ackReplyTo: stripWrappingQuotes(env.ACK_REPLY_TO),
    siteUrl: stripWrappingQuotes(env.SITE_URL),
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

  const fromAddr = extractBareEmailAddress(config.emailFrom);
  if (!fromAddr || !isValidEmail(config.emailFrom, true)) {
    return false;
  }

  // Resend's onboarding@resend.dev test sender cannot deliver to external addresses in production.
  if (isProd && fromAddr.toLowerCase().endsWith('@resend.dev')) {
    return false;
  }

  return (
    config.resendApiKey.length > 0 &&
    !config.resendApiKey.toLowerCase().includes('placeholder') &&
    isValidEmail(config.orgNotifyEmail, false) &&
    isValidEmail(config.ackReplyTo, false)
  );
}
