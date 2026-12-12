import { existsSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  confirmations,
  CONFIRMATION_LABELS,
  type OwnerConfirmations,
} from '../client/src/config/confirmations.js';
import {
  siteConfig,
  isPlaceholderOrEmpty,
} from '../client/src/config/siteConfig.js';

export type LaunchScope = 'client' | 'server' | 'all';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, '..');

function loadEnvFile(relativePath: string): Record<string, string> {
  const fullPath = resolve(ROOT_DIR, relativePath);
  if (!existsSync(fullPath)) return {};
  const raw = readFileSync(fullPath, 'utf8');
  const parsed: Record<string, string> = {};
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    parsed[key] = value;
  }
  return parsed;
}

function getEnv(
  key: string,
  fallbackMap: Record<string, string>,
): string | undefined {
  const direct = process.env[key];
  if (direct !== undefined && direct !== '') return direct;
  const fromFile = fallbackMap[key];
  return fromFile !== undefined && fromFile !== '' ? fromFile : undefined;
}

function isHttpsPublicUrl(raw: string | undefined): boolean {
  if (!raw) return false;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0') {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function isValidEmailAddress(raw: string | undefined): boolean {
  if (!raw) return false;
  const trimmed = raw.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) && trimmed.length <= 254;
}

function extractEmailFromSender(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const match = raw.match(/<([^>]+)>/);
  return (match ? match[1] : raw).trim();
}

export function checkClientLaunch(): string[] {
  const errors: string[] = [];
  const clientEnv = loadEnvFile('client/.env');

  if (siteConfig.phone.trim() !== '' && isPlaceholderOrEmpty(siteConfig.phone)) {
    errors.push(
      '[Client Config] siteConfig.phone still uses an unconfirmed placeholder (clear to empty string or set real phone).',
    );
  }
  if (isPlaceholderOrEmpty(siteConfig.email)) {
    errors.push(
      '[Client Config] siteConfig.email is missing or still uses an unconfirmed placeholder.',
    );
  }

  const siteUrl = getEnv('VITE_SITE_URL', clientEnv);
  if (!isHttpsPublicUrl(siteUrl) || (siteUrl && siteUrl.includes('amanacare.in') && !confirmations.businessContactAndRecipient)) {
    errors.push(
      '[Client Env] VITE_SITE_URL must be set to the confirmed production https:// domain (no localhost or unconfirmed placeholder).',
    );
  }

  const apiBaseUrl = getEnv('VITE_API_BASE_URL', clientEnv);
  if (!isHttpsPublicUrl(apiBaseUrl)) {
    errors.push(
      '[Client Env] VITE_API_BASE_URL must be set to the live https:// backend API URL (no localhost).',
    );
  }

  (Object.keys(confirmations) as Array<keyof OwnerConfirmations>).forEach(
    (key) => {
      if (!confirmations[key]) {
        errors.push(`[Owner Confirmation] ${CONFIRMATION_LABELS[key]}`);
      }
    },
  );

  return errors;
}

export function checkServerLaunch(): string[] {
  const errors: string[] = [];
  const serverEnv = loadEnvFile('server/.env');

  const nodeEnv = getEnv('NODE_ENV', serverEnv);
  if (nodeEnv !== 'production') {
    errors.push(
      '[Server Env] NODE_ENV must be set to "production" for live deployment.',
    );
  }

  const emailProvider = getEnv('EMAIL_PROVIDER', serverEnv);
  if (emailProvider !== 'resend') {
    errors.push(
      '[Server Env] EMAIL_PROVIDER must be set to "resend" (console mode is disallowed in production).',
    );
  }

  const resendApiKey = getEnv('RESEND_API_KEY', serverEnv);
  if (
    !resendApiKey ||
    resendApiKey.toLowerCase().includes('placeholder') ||
    resendApiKey.toLowerCase().includes('your_') ||
    resendApiKey === 're_xxxxxxxxx'
  ) {
    errors.push(
      '[Server Env] RESEND_API_KEY must be set to a real Resend sending key (value hidden).',
    );
  }

  const emailFrom = getEnv('EMAIL_FROM', serverEnv);
  const emailFromAddr = extractEmailFromSender(emailFrom);
  if (
    !isValidEmailAddress(emailFromAddr) ||
    emailFromAddr?.toLowerCase() === 'onboarding@resend.dev' ||
    (emailFromAddr?.toLowerCase().endsWith('@amanacare.in') &&
      !confirmations.businessContactAndRecipient)
  ) {
    errors.push(
      '[Server Env] EMAIL_FROM must use a verified custom domain sender (cannot be onboarding@resend.dev or an unconfirmed placeholder).',
    );
  }

  const orgNotifyEmail = getEnv('ORG_NOTIFY_EMAIL', serverEnv);
  if (
    !isValidEmailAddress(orgNotifyEmail) ||
    (orgNotifyEmail?.toLowerCase().endsWith('@amanacare.in') &&
      !confirmations.businessContactAndRecipient)
  ) {
    errors.push(
      '[Server Env] ORG_NOTIFY_EMAIL must be set to the confirmed Amana Care receiving email address.',
    );
  }

  const ackReplyTo = getEnv('ACK_REPLY_TO', serverEnv);
  if (
    !isValidEmailAddress(ackReplyTo) ||
    (ackReplyTo?.toLowerCase().endsWith('@amanacare.in') &&
      !confirmations.businessContactAndRecipient)
  ) {
    errors.push(
      '[Server Env] ACK_REPLY_TO must be set to a confirmed monitored reply-to mailbox.',
    );
  }

  const siteUrl = getEnv('SITE_URL', serverEnv);
  if (!isHttpsPublicUrl(siteUrl)) {
    errors.push(
      '[Server Env] SITE_URL must be set to a valid public https:// URL (no localhost).',
    );
  }

  const allowedOrigins = getEnv('ALLOWED_ORIGINS', serverEnv);
  if (!allowedOrigins) {
    errors.push('[Server Env] ALLOWED_ORIGINS must be set to the production frontend origin(s).');
  } else {
    const origins = allowedOrigins
      .split(',')
      .map((o) => o.trim())
      .filter(Boolean);
    if (origins.length === 0 || origins.includes('*')) {
      errors.push('[Server Env] ALLOWED_ORIGINS cannot be empty or contain "*".');
    } else {
      for (const origin of origins) {
        if (!isHttpsPublicUrl(origin)) {
          errors.push(
            `[Server Env] ALLOWED_ORIGINS entry "${origin}" must be a public https:// origin (no localhost).`,
          );
        }
      }
    }
  }

  const trustProxy = getEnv('TRUST_PROXY', serverEnv);
  if (trustProxy === undefined) {
    errors.push(
      '[Server Env] TRUST_PROXY must be configured explicitly for the hosting proxy (e.g. "1" on Render).',
    );
  }

  return errors;
}

export function runLaunchCheck(scope: LaunchScope): {
  ok: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  if (scope === 'client' || scope === 'all') {
    errors.push(...checkClientLaunch());
  }
  if (scope === 'server' || scope === 'all') {
    errors.push(...checkServerLaunch());
  }
  return { ok: errors.length === 0, errors };
}

function parseScopeArg(argv: string[]): LaunchScope {
  const arg = argv.find((a) => a.startsWith('--scope='));
  const value = arg?.split('=')[1];
  if (value === 'client' || value === 'server' || value === 'all') {
    return value;
  }
  return 'all';
}

const isMain =
  process.argv[1] &&
  resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const scope = parseScopeArg(process.argv.slice(2));
  const result = runLaunchCheck(scope);
  if (!result.ok) {
    console.error(`\nLAUNCH CHECK FAILED (scope: ${scope}) — ${result.errors.length} issue(s) remaining:\n`);
    result.errors.forEach((err, index) => {
      console.error(`  ${index + 1}. ${err}`);
    });
    console.error('\nResolve the items above (and get written client sign-off in CLIENT_CHECKLIST.md) before going live.\n');
    process.exit(1);
  }
  console.log(`\nLAUNCH CHECK PASSED (scope: ${scope}). All required config and owner confirmations are complete.\n`);
}
