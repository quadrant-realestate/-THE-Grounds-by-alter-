import { NextResponse } from "next/server";
import { WHATSAPP_NUMBER } from "../../lib/site";

// Lead capture endpoint for the "Register your interest" form.
//
// Lead delivery (in order):
//  1. WhatsApp notification to the sales number via CallMeBot — set
//     CALLMEBOT_APIKEY (get it free: WhatsApp "I allow callmebot to send me
//     messages to chat" to +34 644 84 72 15; it replies with your API key).
//     Optionally override the recipient with WHATSAPP_NOTIFY_NUMBER.
//  2. Generic JSON webhook — set ENQUIRY_WEBHOOK_URL (CRM / Zapier / Make).
//  3. Always logged to Vercel runtime logs as a fallback so nothing is lost.

async function notifyWhatsApp(text: string) {
  const apikey = process.env.CALLMEBOT_APIKEY;
  if (!apikey) return;
  const phone = process.env.WHATSAPP_NOTIFY_NUMBER || WHATSAPP_NUMBER;
  const url =
    `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}` +
    `&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(apikey)}`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) console.error("[enquiry] callmebot status", res.status, await res.text());
  } catch (err) {
    console.error("[enquiry] whatsapp notify failed", err);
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
  const lead = {
    name,
    phone,
    email,
    from,
    source: "thegroundsbyaldar.ae",
    receivedAt: new Date().toISOString(),
  };

  // Always log so leads are visible in Vercel runtime logs even if delivery fails.
  console.log("[enquiry] new lead", lead);

  const message =
    `New Grounds lead\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    (email ? `Email: ${email}\n` : "") +
    (from ? `Form: ${from}\n` : "") +
    `Source: thegroundsbyaldar.ae`;

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  await Promise.allSettled([
    notifyWhatsApp(message),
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
