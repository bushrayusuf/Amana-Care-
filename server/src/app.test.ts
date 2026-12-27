import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createApp } from './app.js';
import {
  isEmailConfigValid,
  loadServerConfig,
  type ServerConfig,
} from './config/env.js';
import { ConsoleEmailProvider } from './email/consoleProvider.js';
import type {
  EmailMessage,
  EmailProvider,
  EmailSendOutcome,
} from './email/provider.js';
import {
  classifyResendError,
  ResendEmailProvider,
} from './email/resendProvider.js';

function makeConfig(overrides: Partial<ServerConfig> = {}): ServerConfig {
  return {
    nodeEnv: 'test',
    deployEnv: 'preview',
    port: 3001,
    allowedOrigins: ['https://allowed.example'],
    emailProvider: 'resend',
    resendApiKey: 're_test_12345',
    emailFrom: 'Amana Care <noreply@mail.example.com>',
    orgNotifyEmail: 'care@example.com',
    ackReplyTo: 'support@example.com',
    siteUrl: 'https://allowed.example',
    trustProxy: false,
    rateLimitMax: 20,
    rateLimitWindowMs: 15 * 60 * 1000,
    ...overrides,
  };
}

function makePayload(overrides: Record<string, unknown> = {}) {
  return {
    fullName: 'अनीता शर्मा',
    email: 'Visitor@Example.com',
    phone: '+971 50 123 4567',
    message: 'My parents live in Aligarh and need regular weekly visits.',
    submissionId: randomUUID(),
    submittedAt: new Date().toISOString(),
    ...overrides,
  };
}

class MockEmailProvider implements EmailProvider {
  readonly name = 'mock';
  sent: EmailMessage[] = [];
  handler: (msg: EmailMessage, index: number) => Promise<EmailSendOutcome> | EmailSendOutcome;

  constructor(
    handler?: (msg: EmailMessage, index: number) => Promise<EmailSendOutcome> | EmailSendOutcome,
  ) {
    this.handler =
      handler ??
      ((_msg, idx) => ({
        status: 'accepted',
        messageId: `msg_${idx + 1}`,
      }));
  }

  async send(message: EmailMessage): Promise<EmailSendOutcome> {
    const idx = this.sent.length;
    this.sent.push(message);
    return this.handler(message, idx);
  }
}

describe('Amana Care API server', () => {
  it('returns 200 on GET /api/health without sending emails even if email is unconfigured', async () => {
    const app = createApp({
      config: makeConfig({ emailProvider: 'unconfigured', resendApiKey: '' }),
    });
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });

    const postRes = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(makePayload());
    expect(postRes.status).toBe(503);
    expect(postRes.body.code).toBe('EMAIL_NOT_CONFIGURED');
  });

  it('refuses ConsoleEmailProvider in production', async () => {
    expect(() => new ConsoleEmailProvider(true)).toThrow();
    const app = createApp({
      config: makeConfig({
        nodeEnv: 'production',
        deployEnv: 'production',
        emailProvider: 'console',
      }),
    });
    const res = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(makePayload());
    expect(res.status).toBe(503);
    expect(res.body.code).toBe('EMAIL_NOT_CONFIGURED');
  });

  it('rejects disallowed Origin, non-JSON content-type, oversized body, and honeypot', async () => {
    const provider = new MockEmailProvider();
    const app = createApp({ config: makeConfig(), emailProvider: provider });

    // Disallowed origin
    const badOrigin = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://evil.example')
      .send(makePayload());
    expect(badOrigin.status).toBe(403);
    expect(badOrigin.body.code).toBe('INVALID_ORIGIN');

    // Non-JSON body
    const nonJson = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .set('Content-Type', 'text/plain')
      .send('hello');
    expect(nonJson.status).toBe(415);
    expect(nonJson.body.code).toBe('UNSUPPORTED_MEDIA_TYPE');

    // Oversized body (> 10 KB)
    const oversized = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(makePayload({ message: 'x'.repeat(12_000) }));
    expect(oversized.status).toBe(413);
    expect(oversized.body.code).toBe('PAYLOAD_TOO_LARGE');

    // Honeypot filled -> 400 and nothing sent
    const honeypot = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(makePayload({ contactFaxExt: 'bot-filled' }));
    expect(honeypot.status).toBe(400);
    expect(honeypot.body.ok).toBe(false);
    expect(provider.sent).toHaveLength(0);
  });

  it('enforces IP rate limit and isolates different visitors when trust proxy is set', async () => {
    const provider = new MockEmailProvider();
    const app = createApp({
      config: makeConfig({ rateLimitMax: 2, trustProxy: 1 }),
      emailProvider: provider,
    });

    await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .set('X-Forwarded-For', '203.0.113.10')
      .send(makePayload({ email: 'one@example.com' }));
    await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .set('X-Forwarded-For', '203.0.113.10')
      .send(makePayload({ email: 'two@example.com' }));
    const thirdSameIp = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .set('X-Forwarded-For', '203.0.113.10')
      .send(makePayload({ email: 'three@example.com' }));

    expect(thirdSameIp.status).toBe(429);
    expect(thirdSameIp.body.code).toBe('IP_RATE_LIMIT');

    // A different visitor IP behind the proxy must NOT share the first visitor's limit
    const otherVisitor = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .set('X-Forwarded-For', '198.51.100.42')
      .send(makePayload({ email: 'four@example.com' }));

    expect(otherVisitor.status).toBe(200);
  });

  it('validates fields, escapes HTML, sets Reply-To headers, and never echoes message/phone in ack', async () => {
    const provider = new MockEmailProvider();
    const app = createApp({ config: makeConfig(), emailProvider: provider });

    const payload = makePayload({
      fullName: 'Anita <script>alert(1)</script> Sharma',
      email: 'visitor@example.com',
      phone: '+44 (20) 7946-0958',
      message: 'Line1 & <img src=x onerror=alert(1)>\nVisit https://evil.test',
    });

    // Reject script tag in name (< and > are disallowed in fullName)
    const badName = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(payload);
    expect(badName.status).toBe(400);
    expect(badName.body.code).toBe('VALIDATION_ERROR');
    expect(badName.body.fieldErrors.fullName).toBeDefined();

    // Valid name with apostrophe + HTML characters in message
    const goodRes = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(
        makePayload({
          fullName: "Anita O'Connor",
          email: 'visitor@example.com',
          phone: '+44 (20) 7946-0958',
          message: 'Line1 & <script>bad()</script>\nVisit https://evil.test',
        }),
      );

    expect(goodRes.status).toBe(200);
    expect(goodRes.body.ok).toBe(true);
    expect(goodRes.body.ackSent).toBe(true);
    expect(goodRes.body.referenceId).toMatch(/^AC-[A-F0-9]{8}$/);
    expect(provider.sent).toHaveLength(2);

    const [orgEmail, ackEmail] = provider.sent;
    // Org email assertions
    expect(orgEmail?.to).toBe('care@example.com');
    expect(orgEmail?.from).toBe('Amana Care <noreply@mail.example.com>');
    expect(orgEmail?.replyTo).toBe('visitor@example.com');
    expect(orgEmail?.html).toContain('Anita O&#39;Connor');
    expect(orgEmail?.html).toContain('&lt;script&gt;bad()&lt;/script&gt;');
    expect(orgEmail?.html).not.toContain('<script>bad()</script>');
    expect(orgEmail?.html).toContain('<br />');

    // Ack email assertions: no message, no phone, no evil URL
    expect(ackEmail?.to).toBe('visitor@example.com');
    expect(ackEmail?.from).toBe('Amana Care <noreply@mail.example.com>');
    expect(ackEmail?.replyTo).toBe('support@example.com');
    expect(ackEmail?.html).not.toContain('evil.test');
    expect(ackEmail?.html).not.toContain('7946');
    expect(ackEmail?.text).not.toContain('evil.test');
    expect(ackEmail?.text).not.toContain('7946');
  });

  it('enforces per-email 3-per-24h limit with case matching, fake clock expiry, parallel safety, and slot rules', async () => {
    let fakeNow = Date.UTC(2026, 10, 29, 8, 0, 0);
    let mode: 'ok' | 'ack_fail' | 'org_reject' | 'org_unknown' = 'ok';

    const provider = new MockEmailProvider(async (msg) => {
      if (mode === 'org_reject' && msg.idempotencyKey.endsWith(':org')) {
        return { status: 'rejected', reasonCode: 'validation_error' };
      }
      if (mode === 'org_unknown' && msg.idempotencyKey.endsWith(':org')) {
        return { status: 'unknown', reasonCode: 'send_timeout' };
      }
      if (mode === 'ack_fail' && msg.idempotencyKey.endsWith(':ack')) {
        return { status: 'rejected', reasonCode: 'invalid_to_address' };
      }
      return { status: 'accepted', messageId: `id_${provider.sent.length}` };
    });

    const app = createApp({
      config: makeConfig({ rateLimitMax: 100 }),
      emailProvider: provider,
      now: () => fakeNow,
    });

    // 1. Rejected org send releases slot
    mode = 'org_reject';
    const rejectedRes = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(makePayload({ email: 'family@example.com', submittedAt: new Date(fakeNow).toISOString() }));
    expect(rejectedRes.status).toBe(502);
    expect(rejectedRes.body.code).toBe('SEND_FAILED');
    expect(provider.sent).toHaveLength(1); // Ack not attempted when org fails

    // 2. Unknown org send holds 1 slot, retry reuses same slot without consuming extra
    mode = 'org_unknown';
    const unknownPayload = makePayload({
      email: 'family@example.com',
      submittedAt: new Date(fakeNow).toISOString(),
    });
    const unk1 = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(unknownPayload);
    expect(unk1.status).toBe(502);
    expect(unk1.body.code).toBe('SEND_UNCONFIRMED');

    // Retry same submission now succeeds -> uses that same 1 slot
    mode = 'ok';
    const unkRetry = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(unknownPayload);
    expect(unkRetry.status).toBe(200);
    expect(unkRetry.body.ok).toBe(true);

    // 3. Second enquiry with ack failure STILL counts as slot 2
    mode = 'ack_fail';
    const ackFailRes = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(makePayload({ email: 'FAMILY@example.com', submittedAt: new Date(fakeNow).toISOString() }));
    expect(ackFailRes.status).toBe(200);
    expect(ackFailRes.body.ackSent).toBe(false);

    // 4. Third enquiry succeeds (slot 3, mixed case)
    mode = 'ok';
    const thirdRes = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(makePayload({ email: 'Family@Example.COM', submittedAt: new Date(fakeNow).toISOString() }));
    expect(thirdRes.status).toBe(200);

    // 5. Fourth enquiry within 24h gets 429 EMAIL_DAILY_LIMIT and sends nothing!
    const sentBeforeFourth = provider.sent.length;
    const fourthRes = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(makePayload({ email: 'family@example.com', submittedAt: new Date(fakeNow).toISOString() }));
    expect(fourthRes.status).toBe(429);
    expect(fourthRes.body.code).toBe('EMAIL_DAILY_LIMIT');
    expect(fourthRes.headers['retry-after']).toBeDefined();
    expect(provider.sent).toHaveLength(sentBeforeFourth);

    // Dots/plus tags are NOT collapsed
    const plusTagRes = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(makePayload({ email: 'family+parents@example.com', submittedAt: new Date(fakeNow).toISOString() }));
    expect(plusTagRes.status).toBe(200);

    // 6. Advance fake clock past 24h -> slots expire -> works again!
    fakeNow += 24 * 60 * 60 * 1000 + 1000;
    const afterExpiry = await request(app)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(makePayload({ email: 'family@example.com', submittedAt: new Date(fakeNow).toISOString() }));
    expect(afterExpiry.status).toBe(200);

    // 7. Parallel requests for a new address: at most 3 accepted, rest 429
    const parallelResults = await Promise.all(
      Array.from({ length: 5 }, () =>
        request(app)
          .post('/api/contact')
          .set('Origin', 'https://allowed.example')
          .send(makePayload({ email: 'burst@example.com', submittedAt: new Date(fakeNow).toISOString() })),
      ),
    );
    const okCount = parallelResults.filter((r) => r.status === 200).length;
    const limitCount = parallelResults.filter((r) => r.status === 429).length;
    expect(okCount).toBe(3);
    expect(limitCount).toBe(2);
  });

  it('deduplicates concurrent and sequential retries and preserves identical payload/key across simulated restart', async () => {
    let nowMs = Date.UTC(2026, 10, 29, 9, 0, 0);
    const provider1 = new MockEmailProvider(async (msg) => {
      await new Promise((r) => setTimeout(r, 25));
      return { status: 'accepted', messageId: `p1_${msg.idempotencyKey.slice(-3)}` };
    });
    const app1 = createApp({
      config: makeConfig({ rateLimitMax: 50 }),
      emailProvider: provider1,
      now: () => nowMs,
    });

    const fixedPayload = makePayload({
      submittedAt: new Date(nowMs).toISOString(),
    });

    // Concurrent duplicates share in-flight send
    const [r1, r2] = await Promise.all([
      request(app1)
        .post('/api/contact')
        .set('Origin', 'https://allowed.example')
        .send(fixedPayload),
      request(app1)
        .post('/api/contact')
        .set('Origin', 'https://allowed.example')
        .send(fixedPayload),
    ]);
    expect(r1.status).toBe(200);
    expect(r2.status).toBe(200);
    expect(r1.body.referenceId).toBe(r2.body.referenceId);
    expect(provider1.sent).toHaveLength(2); // 1 org + 1 ack only

    // Sequential duplicate returns cached without sending
    const r3 = await request(app1)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(fixedPayload);
    expect(r3.status).toBe(200);
    expect(provider1.sent).toHaveLength(2);

    // Simulated server restart (new app instance) 2 minutes later with identical payload
    nowMs += 120_000;
    const provider2 = new MockEmailProvider();
    const app2 = createApp({
      config: makeConfig({ rateLimitMax: 50 }),
      emailProvider: provider2,
      now: () => nowMs,
    });
    const rAfterRestart = await request(app2)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(fixedPayload);
    expect(rAfterRestart.status).toBe(200);
    expect(provider2.sent[0]?.idempotencyKey).toBe(provider1.sent[0]?.idempotencyKey);
    expect(provider2.sent[0]?.html).toBe(provider1.sent[0]?.html);
    expect(provider2.sent[0]?.text).toBe(provider1.sent[0]?.text);

    // Changed content with same submissionId produces a DIFFERENT idempotencyKey
    const changedPayload = {
      ...fixedPayload,
      message: 'Updated message details for my parents in Aligarh.',
    };
    await request(app2)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(changedPayload);
    expect(provider2.sent[2]?.idempotencyKey).not.toBe(
      provider2.sent[0]?.idempotencyKey,
    );
  });

  it('classifies Resend errors, missing IDs, timeouts, and 409 idempotency conflicts safely', async () => {
    // Direct error classification checks
    expect(classifyResendError({ name: 'validation_error', statusCode: 422 }).status).toBe(
      'rejected',
    );
    expect(
      classifyResendError({ name: 'invalid_idempotent_request', statusCode: 409 }).status,
    ).toBe('unknown');
    expect(
      classifyResendError({ name: 'concurrent_idempotent_requests', statusCode: 409 }).status,
    ).toBe('unknown');
    expect(
      classifyResendError({ name: 'internal_server_error', statusCode: 500 }).status,
    ).toBe('unknown');

    // Mock Resend client inside ResendEmailProvider
    const resendProvider = new ResendEmailProvider('re_test', 40);
    const fakeSend = vi.fn();
    // Override internal client.emails.send for unit testing SDK edge cases
    (
      resendProvider as unknown as {
        client: { emails: { send: typeof fakeSend } };
      }
    ).client.emails.send = fakeSend;

    const sampleMsg: EmailMessage = {
      from: 'a@example.com',
      to: 'b@example.com',
      replyTo: 'c@example.com',
      subject: 'Subj',
      html: '<p>Hi</p>',
      text: 'Hi',
      idempotencyKey: 'k1',
    };

    // 1. Resend returns { data: null, error } without throwing
    fakeSend.mockResolvedValueOnce({
      data: null,
      error: { name: 'invalid_api_key', statusCode: 401, message: 'Bad key' },
    });
    expect(await resendProvider.send(sampleMsg)).toEqual({
      status: 'rejected',
      reasonCode: 'invalid_api_key',
      httpStatus: 401,
      failedField: 'unspecified',
    });

    // 2. Resend returns success object WITHOUT message ID
    fakeSend.mockResolvedValueOnce({
      data: {},
      error: null,
    });
    expect(await resendProvider.send(sampleMsg)).toEqual({
      status: 'unknown',
      reasonCode: 'missing_message_id',
    });

    // 3. Resend returns 409 conflicts -> never treated as accepted
    fakeSend.mockResolvedValueOnce({
      data: null,
      error: { name: 'invalid_idempotent_request', statusCode: 409, message: 'Conflict' },
    });
    expect((await resendProvider.send(sampleMsg)).status).toBe('unknown');

    fakeSend.mockResolvedValueOnce({
      data: null,
      error: { name: 'concurrent_idempotent_requests', statusCode: 409, message: 'Busy' },
    });
    expect((await resendProvider.send(sampleMsg)).status).toBe('unknown');

    // 4. Timeout returns unknown (SEND_UNCONFIRMED)
    fakeSend.mockImplementationOnce(
      () => new Promise((resolve) => setTimeout(() => resolve({ data: { id: 'late' }, error: null }), 150)),
    );
    expect(await resendProvider.send(sampleMsg)).toEqual({
      status: 'unknown',
      reasonCode: 'send_timeout',
    });

    // Verify 409 through full API endpoint returns 502 SEND_UNCONFIRMED
    const conflictApp = createApp({
      config: makeConfig(),
      emailProvider: {
        name: 'conflict-mock',
        async send() {
          return { status: 'unknown', reasonCode: 'invalid_idempotent_request' };
        },
      },
    });
    const res409 = await request(conflictApp)
      .post('/api/contact')
      .set('Origin', 'https://allowed.example')
      .send(makePayload());
    expect(res409.status).toBe(502);
    expect(res409.body.code).toBe('SEND_UNCONFIRMED');
  });

  it('strips wrapping quotes in env config, rejects @resend.dev in production, and logs safe diagnostic fields', async () => {
    const loaded = loadServerConfig({
      NODE_ENV: 'production',
      DEPLOY_ENV: 'production',
      EMAIL_PROVIDER: '"resend"',
      RESEND_API_KEY: '"re_live_example"',
      EMAIL_FROM: '"Amana Care <noreply@amanacare.in>"',
      ORG_NOTIFY_EMAIL: '"amanacareofficial@gmail.com"',
      ACK_REPLY_TO: '"amanacareofficial@gmail.com"',
      ALLOWED_ORIGINS: '"https://www.amanacare.in,https://amanacare.in"',
      SITE_URL: '"https://www.amanacare.in"',
      TRUST_PROXY: '"1"',
    });

    expect(loaded.emailFrom).toBe('Amana Care <noreply@amanacare.in>');
    expect(loaded.orgNotifyEmail).toBe('amanacareofficial@gmail.com');
    expect(loaded.ackReplyTo).toBe('amanacareofficial@gmail.com');
    expect(loaded.allowedOrigins).toEqual([
      'https://www.amanacare.in',
      'https://amanacare.in',
    ]);
    expect(isEmailConfigValid(loaded)).toBe(true);

    // Must reject Resend test sender in production
    expect(
      isEmailConfigValid({
        ...loaded,
        emailFrom: 'Amana Care <onboarding@resend.dev>',
      }),
    ).toBe(false);

    // Safe diagnostic classification without leaking email addresses/raw messages
    expect(
      classifyResendError({
        name: 'validation_error',
        statusCode: 403,
        message: 'The amanacare.in domain is not verified.',
      }),
    ).toEqual({
      status: 'rejected',
      reasonCode: 'validation_error',
      httpStatus: 403,
      failedField: 'from_unverified_domain',
    });

    expect(
      classifyResendError({
        name: 'validation_error',
        statusCode: 403,
        message:
          'You can only send testing emails to your own email address (owner@example.com).',
      }),
    ).toEqual({
      status: 'rejected',
      reasonCode: 'validation_error',
      httpStatus: 403,
      failedField: 'from_testing_restriction',
    });

    expect(
      classifyResendError({
        name: 'validation_error',
        statusCode: 422,
        message: 'Invalid `from` field. The email address needs to follow the format.',
      }),
    ).toEqual({
      status: 'rejected',
      reasonCode: 'validation_error',
      httpStatus: 422,
      failedField: 'from',
    });

    const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
    try {
      const diagApp = createApp({
        config: makeConfig(),
        emailProvider: {
          name: 'diag-mock',
          async send() {
            return {
              status: 'rejected',
              reasonCode: 'validation_error',
              httpStatus: 403,
              failedField: 'from_unverified_domain',
            };
          },
        },
      });

      const res = await request(diagApp)
        .post('/api/contact')
        .set('Origin', 'https://allowed.example')
        .send(makePayload());

      expect(res.status).toBe(502);
      expect(res.body.code).toBe('SEND_FAILED');
      const logged = infoSpy.mock.calls.map((c) => String(c[0])).join('\n');
      expect(logged).toContain('outcome=org_rejected reason=validation_error httpStatus=403 field=from_unverified_domain');
      expect(logged).not.toContain('Visitor@Example.com');
      expect(logged).not.toContain('+971');
    } finally {
      infoSpy.mockRestore();
    }
  });
});
