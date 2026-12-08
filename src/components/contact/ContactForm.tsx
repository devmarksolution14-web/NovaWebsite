"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { linkCta, WhatsAppIcon } from "@/components/ui/Button";
import { site, whatsappLink } from "@/lib/content";
import { cn } from "@/lib/cn";

const SUBJECTS = [
  "Product enquiry",
  "Prices and delivery",
  "Interior design consultation",
  "Project or bulk order",
  "After-sales support",
  "Something else",
];

type Fields = { name: string; email: string; phone: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "sent" | "handed-off" | "error";

const EMPTY: Fields = { name: "", email: "", phone: "", subject: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!f.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.phone.trim() && !/^\+?[\d\s()-]{7,20}$/.test(f.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (!f.subject) e.subject = "Please choose what your enquiry is about.";
  if (f.message.trim().length < 10) e.message = "Please write a short message (at least 10 characters).";
  return e;
}

/**
 * Contact form. If `site.contactFormAction` is set, it posts there and shows
 * success only on a confirmed response. Without a backend it never pretends
 * to send: it hands the message to WhatsApp, prefilled, and says so.
 */
export function ContactForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setF((prev) => ({ ...prev, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(f);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }

    if (!site.contactFormAction) {
      // No form backend yet: hand the message to WhatsApp (opened in the same
      // click, so it isn't blocked as a pop-up).
      const text = [
        `Hi Nova Decor, ${f.subject.toLowerCase()}.`,
        "",
        f.message.trim(),
        "",
        `Name: ${f.name.trim()}`,
        `Email: ${f.email.trim()}`,
        f.phone.trim() ? `Phone: ${f.phone.trim()}` : "",
      ]
        .filter((l, i, a) => l || a[i - 1])
        .join("\n")
        .trim();
      window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
      setStatus("handed-off");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(site.contactFormAction, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...f, name: f.name.trim(), email: f.email.trim(), message: f.message.trim() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setF(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  const field = (k: keyof Fields) => ({
    id: `cf-${k}`,
    name: k,
    value: f[k],
    onChange: set(k),
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `cf-${k}-error` : undefined,
    className: cn(
      "w-full border-b bg-transparent py-3 text-[15.5px] text-ink placeholder:text-muted/70 transition-colors focus:outline-none",
      errors[k] ? "border-coral" : "border-stone focus:border-ink",
    ),
  });

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby="cf-status" className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2">
      <Field label="Full name" k="name" required error={errors.name}>
        <input type="text" autoComplete="name" {...field("name")} />
      </Field>
      <Field label="Email address" k="email" required error={errors.email}>
        <input type="email" inputMode="email" autoComplete="email" {...field("email")} />
      </Field>
      <Field label="Phone number" k="phone" hint="Optional" error={errors.phone}>
        <input type="tel" inputMode="tel" autoComplete="tel" placeholder="+977" {...field("phone")} />
      </Field>
      <Field label="Enquiry type" k="subject" required error={errors.subject}>
        <select {...field("subject")} className={cn(field("subject").className, "cursor-pointer appearance-none rounded-none", !f.subject && "text-muted/70")}>
          <option value="" disabled>
            Choose one
          </option>
          {SUBJECTS.map((s) => (
            <option key={s} value={s} className="text-ink">
              {s}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Message" k="message" required error={errors.message} className="sm:col-span-2">
        <textarea rows={5} placeholder="Tell us about your space or the piece you’re looking for." {...field("message")} className={cn(field("message").className, "resize-y")} />
      </Field>

      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className={cn(linkCta(), "disabled:cursor-wait disabled:opacity-60")}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="text-[12.5px] text-muted">
          {site.contactFormAction ? "We reply as soon as we can." : "Your message opens in WhatsApp, ready to send."}
        </p>
      </div>

      <div id="cf-status" aria-live="polite" className="sm:col-span-2">
        {status === "sent" && (
          <p className="flex items-start gap-3 rounded-box border-l-2 border-teal-600 bg-teal-50 px-5 py-4 text-[14.5px] text-teal-900">
            <Check size={17} aria-hidden className="mt-0.5 shrink-0" />
            Thank you. Your message has been sent and our team will be in touch soon.
          </p>
        )}
        {status === "handed-off" && (
          <p className="flex items-start gap-3 rounded-box border-l-2 border-teal-600 bg-teal-50 px-5 py-4 text-[14.5px] text-teal-900">
            <WhatsAppIcon size={17} className="mt-0.5" />
            We’ve opened WhatsApp with your message. Press send there to reach our team.
          </p>
        )}
        {status === "error" && (
          <p className="flex items-start gap-3 rounded-box border-l-2 border-coral bg-white px-5 py-4 text-[14.5px] text-ink">
            Sorry, your message couldn’t be sent. Please try again, or message us on WhatsApp.
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  k,
  required,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  k: keyof Fields;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={`cf-${k}`} className="flex items-baseline justify-between font-mono text-[11.5px] uppercase tracking-[0.06em] text-teal-900">
        <span>
          {label}
          {required && (
            <span aria-hidden className="text-muted">
              {" "}*
            </span>
          )}
          {required && <span className="sr-only"> (required)</span>}
        </span>
        {hint && <span className="normal-case tracking-normal text-muted">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`cf-${k}-error`} className="mt-2 flex items-center gap-2 text-[13px] text-ink">
          <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
          {error}
        </p>
      )}
    </div>
  );
}
