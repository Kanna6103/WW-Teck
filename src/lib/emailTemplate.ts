function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface ContactEmailData {
  name: string;
  email: string;
  mobile: string;
  service: string;
  message: string;
}

export function buildContactEmailHtml(data: ContactEmailData): string {
  const name = escapeHtml(data.name);
  const email = escapeHtml(data.email);
  const mobile = escapeHtml(data.mobile);
  const service = escapeHtml(data.service);
  const message = escapeHtml(data.message).replace(/\n/g, '<br />');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Project Inquiry — WW-Teck</title>
</head>
<body style="margin:0; padding:0; background-color:#09090b; font-family:Arial, Helvetica, sans-serif; color:#f4f4f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#09090b; padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; background-color:#111310; border:1px solid #27272a; border-radius:16px; overflow:hidden;">
          <tr>
            <td style="padding:24px 28px; border-bottom:1px solid #27272a; background-color:#060805;">
              <span style="display:inline-block; font-size:12px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; color:#90FF00;">
                WW-Teck Studio
              </span>
              <h1 style="margin:8px 0 0; font-size:22px; font-weight:800; color:#ffffff;">
                New Project Inquiry
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                <tr>
                  <td style="padding:8px 0; font-size:12px; color:#a1a1aa; text-transform:uppercase; width:120px;">Name</td>
                  <td style="padding:8px 0; font-size:14px; font-weight:700; color:#ffffff;">${name}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0; font-size:12px; color:#a1a1aa; text-transform:uppercase;">Email</td>
                  <td style="padding:8px 0; font-size:14px; color:#90FF00;">
                    <a href="mailto:${email}" style="color:#90FF00; text-decoration:none;">${email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 0; font-size:12px; color:#a1a1aa; text-transform:uppercase;">Mobile</td>
                  <td style="padding:8px 0; font-size:14px; color:#ffffff;">${mobile}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0; font-size:12px; color:#a1a1aa; text-transform:uppercase;">Service</td>
                  <td style="padding:8px 0;">
                    <span style="display:inline-block; padding:4px 10px; border-radius:999px; background-color:#90FF00; color:#000; font-size:12px; font-weight:700;">
                      ${service}
                    </span>
                  </td>
                </tr>
              </table>

              <div style="margin-top:20px; padding:16px; background-color:#060805; border:1px solid #27272a; border-radius:12px;">
                <div style="font-size:11px; text-transform:uppercase; letter-spacing:1px; color:#a1a1aa; margin-bottom:8px;">
                  Project Details
                </div>
                <div style="font-size:14px; line-height:1.6; color:#e4e4e7;">
                  ${message}
                </div>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px; border-top:1px solid #27272a; font-size:11px; color:#71717a; text-align:center;">
              Sent from WW-Teck Portfolio Contact Form
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildAutoReplyEmailHtml(data: ContactEmailData): string {
  const name = escapeHtml(data.name);
  const service = escapeHtml(data.service);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thanks for contacting WW-Teck</title>
</head>
<body style="margin:0; padding:0; background-color:#09090b; font-family:Arial, Helvetica, sans-serif; color:#f4f4f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#09090b; padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; background-color:#111310; border:1px solid #27272a; border-radius:16px; overflow:hidden;">
          <tr>
            <td style="padding:24px 28px; border-bottom:1px solid #27272a; background-color:#060805;">
              <span style="display:inline-block; font-size:12px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; color:#90FF00;">
                WW-Teck Studio
              </span>
              <h1 style="margin:8px 0 0; font-size:22px; font-weight:800; color:#ffffff;">
                We Received Your Inquiry
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px; font-size:14px; line-height:1.7; color:#d4d4d8;">
              <p style="margin:0 0 12px;">Hi <strong style="color:#ffffff;">${name}</strong>,</p>
              <p style="margin:0 0 12px;">
                Thank you for reaching out to <strong style="color:#90FF00;">WW-Teck</strong> regarding your <strong style="color:#ffffff;">${service}</strong> project.
              </p>
              <p style="margin:0;">
                Our team is reviewing your details and will get back to you shortly. If you&apos;d like to share anything else in the meantime, simply reply to this email or message us on WhatsApp at <strong style="color:#ffffff;">+91 6382164382</strong>.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px; border-top:1px solid #27272a; font-size:11px; color:#71717a; text-align:center;">
              © ${new Date().getFullYear()} WW-Teck · w.w.teckofficial@gmail.com
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
