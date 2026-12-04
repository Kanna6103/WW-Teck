import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import {
  buildAutoReplyEmailHtml,
  buildContactEmailHtml,
} from '@/lib/emailTemplate';

export const runtime = 'nodejs';

const STUDIO_EMAIL = 'w.w.teckofficial@gmail.com';
const STUDIO_WHATSAPP = '916382164382';

interface ContactPayload {
  name?: string;
  email?: string;
  mobile?: string;
  service?: string;
  budget?: string;
  message?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;
    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const mobile = (body.mobile ?? '').trim();
    const service = (body.service ?? 'Website').trim();
    const budget = (body.budget ?? '').trim();
    const message = (body.message ?? '').trim();

    if (!name || !email || !mobile || !message) {
      return NextResponse.json(
        { ok: false, error: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    const subject = `New Project Inquiry (${service}) from ${name}`;
    const textBody = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Mobile: ${mobile}`,
      `Service: ${service}`,
      budget ? `Budget: ${budget}` : null,
      '',
      'Project Details:',
      message,
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoUrl = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(textBody)}`;

    const whatsappUrl = `https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent(
      `Hi WW-Teck! New project inquiry:\n\n${textBody}`
    )}`;

    let delivered = false;

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
    const resendKey = process.env.RESEND_API_KEY;

    const html = buildContactEmailHtml({ name, email, mobile, service, message });

    if (smtpUser && smtpPass) {
      const port = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"WW-Teck Website" <${smtpUser}>`,
        to: STUDIO_EMAIL,
        replyTo: email,
        subject,
        text: textBody,
        html,
      });

      // Best-effort confirmation email to the sender
      try {
        await transporter.sendMail({
          from: `"WW-Teck Studio" <${smtpUser}>`,
          to: email,
          subject: 'We received your project inquiry — WW-Teck',
          text: `Hi ${name},\n\nThank you for contacting WW-Teck regarding your ${service} project. Our team is reviewing your brief and will get back to you shortly.\n\nBest,\nWW-Teck Studio`,
          html: buildAutoReplyEmailHtml({ name, email, mobile, service, message }),
        });
      } catch {
        // Ignore auto-reply failures so the main inquiry still succeeds
      }

      delivered = true;
    } else if (web3FormsKey) {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject,
          from_name: name,
          email,
          message: textBody,
        }),
      });
      if (res.ok) delivered = true;
    } else if (resendKey) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'WW-Teck <onboarding@resend.dev>',
          to: [STUDIO_EMAIL],
          reply_to: email,
          subject,
          text: textBody,
          html,
        }),
      });
      if (res.ok) delivered = true;
    }

    return NextResponse.json({
      ok: true,
      delivered,
      mailtoUrl,
      whatsappUrl,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process your inquiry right now.' },
      { status: 500 }
    );
  }
}
