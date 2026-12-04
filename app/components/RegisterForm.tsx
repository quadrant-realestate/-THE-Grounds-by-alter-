"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "done" | "error";

export default function RegisterForm({
  submitLabel = "Register my interest",
}: {
  submitLabel?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, submitLabel }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("done");
      form.reset();
      // Fire marketing conversion events (no-ops if the pixels aren't loaded).
      const w = window as unknown as {
        fbq?: (...a: unknown[]) => void;
        gtag?: (...a: unknown[]) => void;
      };
      w.fbq?.("track", "Lead");
      w.gtag?.("event", "generate_lead", { form: submitLabel });
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-gold/40 bg-cream p-7 text-center">
        <h3 className="font-display text-2xl text-ink">Thank you.</h3>
        <p className="mt-2 text-sm text-ink-soft">
          Our advisor will be in touch shortly with the masterplan and launch
          details for The Grounds.
        </p>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-lg border border-line-light bg-white px-4 py-3 text-ink placeholder:text-ink-soft/60 outline-none transition-colors focus:border-gold";

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <input name="name" required placeholder="Full name" className={inputCls} autoComplete="name" />
      <input
        name="phone"
        required
        type="tel"
        placeholder="Mobile number"
        className={inputCls}
        autoComplete="tel"
      />
      <input
        name="email"
        required
        type="email"
        placeholder="Email address"
        className={inputCls}
        autoComplete="email"
      />
      <label className="flex items-start gap-2.5 py-1 text-xs leading-relaxed text-ink-soft">
        <input type="checkbox" name="consent" required className="mt-0.5 accent-gold" />
        <span>
          I agree to be contacted about this project by phone and email, as set out in the{" "}
          <a href="/privacy" className="underline">privacy policy</a>.
        </span>
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-green transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {status === "sending" ? "Submitting…" : submitLabel}
      </button>
      {status === "error" && (
        <p className="text-sm text-gold-deep">
          Something went wrong — please try again, or call us on +971 50 919 5194.
        </p>
      )}
    </form>
  );
}
