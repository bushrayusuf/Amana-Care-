import {
  formatSubmittedAtIST,
  type ContactSubmissionInput,
} from '@amana-care/shared';

export function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function stripHeaderControlChars(input: string): string {
  return input.replace(/[\r\n]+/g, ' ').trim();
}

export function formatMessageHtml(message: string): string {
  return escapeHtml(message).replace(/\r?\n/g, '<br />');
}

export interface EmailTemplatePayload {
  subject: string;
  html: string;
  text: string;
  replyTo: string;
}

/**
 * Builds deterministic organization notification email.
 * All fields come exclusively from the validated request and stable config.
 */
export function buildOrganizationEmail(
  submission: ContactSubmissionInput,
  referenceId: string,
  nowMs: number = Date.now(),
): EmailTemplatePayload {
  const subject = 'New Website Enquiry – Amana Care';
  const safeName = escapeHtml(submission.fullName);
  const safeEmail = escapeHtml(submission.email);
  const safePhone = escapeHtml(submission.phone);
  const safeMessageHtml = formatMessageHtml(submission.message);
  const submittedLine = formatSubmittedAtIST(submission.submittedAt, nowMs).label;
  const safeSubmittedLine = escapeHtml(submittedLine);
  const safeRef = escapeHtml(referenceId);

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background-color:#FBF8F1;font-family:Arial,Helvetica,sans-serif;color:#3D0F2F;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FBF8F1;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border-radius:16px;border:1px solid #E9DCE4;overflow:hidden;">
            <tr>
              <td style="background-color:#3D0F2F;padding:22px 24px;">
                <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:bold;color:#FBF8F1;">Amana Care</p>
                <p style="margin:6px 0 0;font-size:13px;color:#FBD0DE;">New Website Enquiry</p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                  <tr>
                    <td style="padding:8px 0;font-size:12px;font-weight:bold;text-transform:uppercase;color:#5F3A53;width:130px;vertical-align:top;">Full Name</td>
                    <td style="padding:8px 0;font-size:15px;color:#3D0F2F;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;font-size:12px;font-weight:bold;text-transform:uppercase;color:#5F3A53;vertical-align:top;">Email</td>
                    <td style="padding:8px 0;font-size:15px;color:#3D0F2F;">${safeEmail}</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;font-size:12px;font-weight:bold;text-transform:uppercase;color:#5F3A53;vertical-align:top;">Phone</td>
                    <td style="padding:8px 0;font-size:15px;color:#3D0F2F;">${safePhone}</td>
                  </tr>
                </table>

                <div style="margin-top:16px;padding:16px;background-color:#FBE6DA;border-radius:12px;">
                  <p style="margin:0 0 8px;font-size:12px;font-weight:bold;text-transform:uppercase;color:#3D0F2F;">Enquiry / Message</p>
                  <p style="margin:0;font-size:15px;line-height:1.6;color:#3D0F2F;">${safeMessageHtml}</p>
                </div>

                <p style="margin:18px 0 4px;font-size:13px;color:#5F3A53;">${safeSubmittedLine}</p>
                <p style="margin:0;font-size:13px;color:#5F3A53;">Reference ID: <strong>${safeRef}</strong></p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    'New Website Enquiry – Amana Care',
    '',
    `Full Name: ${submission.fullName}`,
    `Email: ${submission.email}`,
    `Phone: ${submission.phone}`,
    '',
    'Enquiry / Message:',
    submission.message,
    '',
    submittedLine,
    `Reference ID: ${referenceId}`,
  ].join('\n');

  return {
    subject: stripHeaderControlChars(subject),
    html,
    text,
    replyTo: stripHeaderControlChars(submission.email),
  };
}

/**
 * Builds deterministic visitor acknowledgement email.
 * Never echoes the visitor's message, phone, or any external links.
 * Makes no response-time promise.
 */
export function buildVisitorAckEmail(
  fullName: string,
  ackReplyTo: string,
  referenceId: string,
): EmailTemplatePayload {
  const subject = 'We Received Your Enquiry – Amana Care';
  const safeName = escapeHtml(fullName);
  const safeRef = escapeHtml(referenceId);

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background-color:#FBF8F1;font-family:Arial,Helvetica,sans-serif;color:#3D0F2F;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FBF8F1;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border-radius:16px;border:1px solid #E9DCE4;overflow:hidden;">
            <tr>
              <td style="background-color:#3D0F2F;padding:22px 24px;">
                <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:bold;color:#FBF8F1;">Amana Care</p>
                <p style="margin:6px 0 0;font-size:13px;color:#F3FA6E;">Your family&apos;s care, on your trust.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;font-size:15px;line-height:1.65;color:#3D0F2F;">
                <p style="margin:0 0 14px;">Dear ${safeName},</p>
                <p style="margin:0 0 14px;">Thank you for contacting Amana Care. We have received your enquiry (Reference ID: <strong>${safeRef}</strong>).</p>
                <p style="margin:0 0 18px;">Our team will review your enquiry and reply to you personally.</p>

                <div style="padding:14px 16px;background-color:#FBE6DA;border-radius:12px;font-size:13px;line-height:1.55;color:#3D0F2F;">
                  Amana Care is a non-medical elder support service and is not an emergency medical service. In a medical emergency, contact local emergency services immediately.
                </div>

                <p style="margin:18px 0 0;font-size:13px;color:#5F3A53;">If you did not send this enquiry, you can ignore this email.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    `Dear ${fullName},`,
    '',
    `Thank you for contacting Amana Care. We have received your enquiry (Reference ID: ${referenceId}).`,
    'Our team will review your enquiry and reply to you personally.',
    '',
    'Amana Care is a non-medical elder support service and is not an emergency medical service. In a medical emergency, contact local emergency services immediately.',
    '',
    'If you did not send this enquiry, you can ignore this email.',
  ].join('\n');

  return {
    subject: stripHeaderControlChars(subject),
    html,
    text,
    replyTo: stripHeaderControlChars(ackReplyTo),
  };
}
