import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Lead capture endpoint for the "Register your interest" form.
//
// Lead delivery (all that are configured run; order does not matter):
//  1. Email via SMTP — set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and
//     LEAD_EMAIL_TO (comma-separated for several recipients). LEAD_EMAIL_FROM
//     is optional and defaults to SMTP_USER. Port 465 uses TLS; 587 STARTTLS.
//  2. Generic JSON webhook — set ENQUIRY_WEBHOOK_URL (CRM / n8n / Zapier).
//  3. Always logged to the server runtime logs as a fallback so nothing is lost.
//
// Runs on the default Node.js runtime (required by nodemailer).

type Lead = {
  name: string;
  phone: string;
  email: string;
  from: string;
  source: string;
  receivedAt: string;
};

async function emailLead(lead: Lead): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEAD_EMAIL_TO, LEAD_EMAIL_FROM } =
    process.env;

  // Skip silently if email delivery isn't configured yet.
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !LEAD_EMAIL_TO) {
    console.warn("[enquiry] SMTP not configured — email not sent");
    return false;
  }

  const port = Number(SMTP_PORT) || 587;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // true for 465, false for 587/25 (STARTTLS)
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const when = new Date(lead.receivedAt).toLocaleString("en-GB", {
    timeZone: "Asia/Dubai",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  const phoneDigits = lead.phone.replace(/[^0-9]/g, "");

  const subject = `New enquiry · The Grounds — ${lead.name}`;

  const text =
    `New enquiry from The Grounds website\n\n` +
    `Name:  ${lead.name}\n` +
    `Phone: ${lead.phone}\n` +
    (lead.email ? `Email: ${lead.email}\n` : "") +
    (lead.from ? `Form:  ${lead.from}\n` : "") +
    `Time:  ${when} (Dubai)\n\n` +
    `Call back as soon as possible for the best chance of conversion.`;

  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #ece7db;color:#7c8a80;font-size:13px;width:92px;vertical-align:top;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #ece7db;color:#1f2a24;font-size:15px;font-weight:600;">${value}</td>
    </tr>`;

  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#f4f1ea;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1ea;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px -18px rgba(20,36,27,.5);font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
        <tr><td style="background:#14241b;padding:26px 28px;">
          <div style="color:#c7a86a;font-size:11px;letter-spacing:3px;text-transform:uppercase;">New enquiry</div>
          <div style="color:#f6f2e8;font-size:24px;font-weight:700;margin-top:6px;">The Grounds</div>
          <div style="color:#9fb7a3;font-size:13px;margin-top:2px;">Website registration — act fast</div>
        </td></tr>
        <tr><td style="padding:24px 28px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${row("Name", esc(lead.name))}
            ${row("Phone", esc(lead.phone))}
            ${lead.email ? row("Email", esc(lead.email)) : ""}
            ${lead.from ? row("Form", esc(lead.from)) : ""}
            ${row("Received", esc(when) + " · Dubai")}
          </table>
        </td></tr>
        <tr><td style="padding:12px 28px 28px;">
          <table role="presentation" cellpadding="0" cellspacing="0"><tr>
            <td style="padding-right:8px;"><a href="tel:${esc(phoneDigits)}" style="display:inline-block;background:#b89353;color:#fff;text-decoration:none;font-size:14px;font-weight:600;padding:11px 20px;border-radius:999px;">Call now</a></td>
            <td style="padding-right:8px;"><a href="https://wa.me/${esc(phoneDigits)}" style="display:inline-block;background:#1f2a24;color:#fff;text-decoration:none;font-size:14px;font-weight:600;padding:11px 20px;border-radius:999px;">WhatsApp</a></td>
            ${lead.email ? `<td><a href="mailto:${esc(lead.email)}" style="display:inline-block;background:#eee9dd;color:#1f2a24;text-decoration:none;font-size:14px;font-weight:600;padding:11px 20px;border-radius:999px;">Email</a></td>` : ""}
          </tr></table>
        </td></tr>
        <tr><td style="padding:16px 28px;background:#faf8f2;border-top:1px solid #ece7db;color:#9aa69c;font-size:12px;">
          Sent automatically from the The Grounds website. Reply to this email to reach the enquirer directly.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

  try {
    const info = await transporter.sendMail({
      from: `The Grounds Website <${LEAD_EMAIL_FROM || SMTP_USER}>`,
      to: LEAD_EMAIL_TO,
      replyTo: lead.email || undefined,
      subject,
      text,
      html,
    });
    console.log("[enquiry] email sent", {
      accepted: info.accepted,
      rejected: info.rejected,
      messageId: info.messageId,
      response: info.response,
    });
    return info.accepted.length > 0;
  } catch (err) {
    console.error("[enquiry] email delivery failed", err);
    return false;
  }
}

async function postWebhook(lead: Lead): Promise<boolean> {
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return false;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    if (!res.ok) console.error("[enquiry] webhook failed", res.status);
    return res.ok;
  } catch (err) {
    console.error("[enquiry] webhook failed", err);
    return false;
  }
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  const name = String(data.name ?? "").trim();
  const phone = String(data.phone ?? "").trim();

  if (!name || !phone) {
    return NextResponse.json(
      { ok: false, error: "Name and phone are required" },
      { status: 422 },
    );
  }

  const email = String(data.email ?? "").trim();
  const from = String(data.submitLabel ?? data.interest ?? "").trim();
  const lead: Lead = {
    name,
    phone,
    email,
    from,
    source: "The Grounds website",
    receivedAt: new Date().toISOString(),
  };

  // Always log so leads are visible in runtime logs even if delivery fails.
  console.log("[enquiry] new lead", lead);

  const results = await Promise.all([emailLead(lead), postWebhook(lead)]);

  // Only tell the visitor "thank you" if at least one channel got the lead,
  // so a delivery outage shows an error (and they can call) instead of losing it silently.
  if (!results.some(Boolean)) {
    console.error("[enquiry] LEAD NOT DELIVERED", lead);
    return NextResponse.json({ ok: false, error: "Delivery failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
