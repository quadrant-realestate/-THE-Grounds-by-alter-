"use client";

import { useState } from "react";
import { whatsappLink } from "../lib/site";

type Status = "idle" | "sending" | "done" | "error";

export default function RegisterForm({
  submitLabel = "Register my interest",
  variant = "panel",
}: {
  submitLabel?: string;
  variant?: "panel" | "bare";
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
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-gold/30 bg-forest/30 p-7 text-center">
        <h3 className="font-display text-2xl text-cream">Thank you.</h3>
        <p className="mt-2 text-sm text-sage">
          Our advisor will be in touch shortly with the masterplan and launch
          details for The Grounds by Aldar.
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
        >
          Message us on WhatsApp
        </a>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-lg border border-line bg-canvas/70 px-4 py-3 text-cream placeholder:text-muted/70 outline-none transition-colors focus:border-gold/60";

  return (
    <form
      onSubmit={onSubmit}
      className={
        variant === "panel"
          ? "grid gap-3 rounded-2xl border border-line bg-canvas/70 p-6 backdrop-blur-sm sm:p-7"
          : "grid gap-3"
      }
    >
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
      <label className="flex items-start gap-2.5 py-1 text-xs leading-relaxed text-muted">
        <input type="checkbox" name="consent" required className="mt-0.5 accent-gold" />
        <span>
          I agree to be contacted about this project by phone, WhatsApp and
          email.
        </span>
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-canvas transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {status === "sending" ? "Submitting…" : submitLabel}
      </button>
      {status === "error" && (
        <p className="text-sm text-gold-soft">
          Something went wrong —{" "}
          <a href={whatsappLink()} className="underline" target="_blank" rel="noopener noreferrer">
            message us on WhatsApp
          </a>{" "}
          instead.
        </p>
      )}
    </form>
  );
}
