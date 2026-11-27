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

async function emailLead(lead: Lead) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEAD_EMAIL_TO, LEAD_EMAIL_FROM } =
    process.env;

  // Skip silently if email delivery isn't configured yet.
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !LEAD_EMAIL_TO) {
    console.warn("[enquiry] SMTP not configured — email not sent");
    return;
  }

  const port = Number(SMTP_PORT) || 587;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // true for 465, false for 587/25 (STARTTLS)
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const subject = `New lead — The Grounds${lead.from ? ` (${lead.from})` : ""}`;
  const text =
    `New registration from The Grounds website\n\n` +
    `Name:  ${lead.name}\n` +
    `Phone: ${lead.phone}\n` +
    (lead.email ? `Email: ${lead.email}\n` : "") +
    (lead.from ? `Form:  ${lead.from}\n` : "") +
    `Time:  ${lead.receivedAt}`;

  try {
    const info = await transporter.sendMail({
      from: LEAD_EMAIL_FROM || SMTP_USER,
      to: LEAD_EMAIL_TO,
      replyTo: lead.email || undefined,
      subject,
      text,
    });
    console.log("[enquiry] email sent", {
      accepted: info.accepted,
      rejected: info.rejected,
      messageId: info.messageId,
      response: info.response,
    });
  } catch (err) {
    console.error("[enquiry] email delivery failed", err);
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

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  await Promise.allSettled([
    emailLead(lead),
    webhook
      ? fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(lead),
        })
      : Promise.resolve(),
  ]);

  return NextResponse.json({ ok: true });
}
