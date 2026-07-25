"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { siteConfig } from "@/lib/constants";

type FormState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

const initial: FormState = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!values.name.trim() || !values.phone.trim() || !values.message.trim()) {
      setError("Please fill in your name, phone, and message.");
      return;
    }

    const subject = encodeURIComponent(
      `Consultation request from ${values.name}`,
    );
    const body = encodeURIComponent(
      `Name: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\n\n${values.message}`,
    );

    // Formspree-ready stub: replace with fetch to your endpoint when ready.
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setValues(initial);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="text-muted">Name</span>
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            className="mt-2 w-full border border-border bg-white px-4 py-3 text-charcoal outline-none transition focus:border-charcoal"
            required
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted">Phone</span>
          <input
            type="tel"
            name="phone"
            value={values.phone}
            onChange={(e) =>
              setValues((v) => ({ ...v, phone: e.target.value }))
            }
            placeholder="+880 …"
            className="mt-2 w-full border border-border bg-white px-4 py-3 text-charcoal outline-none transition focus:border-charcoal"
            required
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="text-muted">Email</span>
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          className="mt-2 w-full border border-border bg-white px-4 py-3 text-charcoal outline-none transition focus:border-charcoal"
        />
      </label>
      <label className="block text-sm">
        <span className="text-muted">Message</span>
        <textarea
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) =>
            setValues((v) => ({ ...v, message: e.target.value }))
          }
          className="mt-2 w-full resize-y border border-border bg-white px-4 py-3 text-charcoal outline-none transition focus:border-charcoal"
          required
        />
      </label>

      {error ? <p className="text-sm text-accent">{error}</p> : null}
      {sent ? (
        <p className="text-sm text-muted">
          Your mail client should open shortly. You can also WhatsApp us
          anytime.
        </p>
      ) : null}

      <button
        type="submit"
        className="bg-accent px-7 py-3.5 text-sm font-medium tracking-wide text-white transition hover:bg-accent-hover"
      >
        Send message
      </button>
    </form>
  );
}
