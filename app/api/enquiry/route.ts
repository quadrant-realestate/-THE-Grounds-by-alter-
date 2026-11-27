import { NextResponse } from "next/server";

// Lead capture endpoint for the "Register your interest" form.
// Currently it validates + logs the lead. To deliver leads somewhere,
// set ENQUIRY_WEBHOOK_URL (e.g. a CRM / Zapier / email webhook) in the
// environment and each submission will be POSTed there as JSON.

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

  const lead = {
    name,
    phone,
    email: String(data.email ?? "").trim(),
    interest: String(data.interest ?? "").trim(),
    message: String(data.message ?? "").trim(),
    source: "thegroundsbyaldar.ae",
    receivedAt: new Date().toISOString(),
  };

  // Always log so leads are visible in Vercel runtime logs even without a webhook.
  console.log("[enquiry] new lead", lead);

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
    } catch (err) {
      console.error("[enquiry] webhook failed", err);
      // Don't fail the user's submission if the webhook is down.
    }
  }

  return NextResponse.json({ ok: true });
}
