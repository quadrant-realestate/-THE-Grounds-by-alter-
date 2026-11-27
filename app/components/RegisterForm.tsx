"use client";

import { useState } from "react";
import { whatsappLink } from "../lib/site";

type Status = "idle" | "sending" | "done" | "error";

export default function RegisterForm() {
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
        body: JSON.stringify(data),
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
      <div className="rounded-2xl border border-gold/30 bg-forest/30 p-8 text-center">
        <h3 className="font-display text-2xl text-cream">Thank you.</h3>
        <p className="mt-3 text-sage">
          Your interest in The Grounds by Aldar has been registered. Our team
          will be in touch with the masterplan and launch details.
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
        >
          Message us on WhatsApp
        </a>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-lg border border-line bg-canvas/60 px-4 py-3 text-cream placeholder:text-muted/70 outline-none transition-colors focus:border-gold/60";

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Full name" className={inputCls} autoComplete="name" />
        <input
          name="phone"
          required
          type="tel"
          placeholder="Phone (WhatsApp)"
          className={inputCls}
          autoComplete="tel"
        />
      </div>
      <input
        name="email"
        type="email"
        placeholder="Email address"
        className={inputCls}
        autoComplete="email"
      />
      <select name="interest" defaultValue="" required className={inputCls}>
        <option value="" disabled>
          I am a…
        </option>
        <option value="buyer">Buyer — end user</option>
        <option value="investor">Investor</option>
        <option value="broker">Broker / agent</option>
      </select>
      <textarea
        name="message"
        rows={3}
        placeholder="Anything specific you're looking for? (optional)"
        className={inputCls}
      />

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-1 inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-canvas transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {status === "sending" ? "Submitting…" : "Register My Interest"}
      </button>

      {status === "error" && (
        <p className="text-sm text-gold-soft">
          Something went wrong. Please{" "}
          <a href={whatsappLink()} className="underline" target="_blank" rel="noopener noreferrer">
            message us on WhatsApp
          </a>{" "}
          instead.
        </p>
      )}
      <p className="text-xs leading-relaxed text-muted">
        By registering you consent to be contacted about The Grounds by Aldar.
        We never share your details with third parties.
      </p>
    </form>
  );
}
