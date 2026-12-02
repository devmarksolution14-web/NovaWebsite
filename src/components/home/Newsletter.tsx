"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { linkCta } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/content";

type Status = "idle" | "sending" | "done" | "error";

/**
 * Compact signup. Posts to `site.newsletterAction` when one is configured;
 * otherwise opens a prefilled email to the brand inbox, so no signup is lost.
 */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    if (!site.newsletterAction) {
      const subject = encodeURIComponent("Newsletter signup");
      const body = encodeURIComponent(`Please add ${email.trim()} to the Nova Decor mailing list.`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("done");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(site.newsletterAction, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new URLSearchParams({ email: email.trim() }),
      });
      setStatus(res.ok ? "done" : "error");
      if (res.ok) setEmail("");
    } catch {
      setStatus("error");
    }
  };

  const message =
    status === "error"
      ? "Please check the email address and try again."
      : status === "done"
        ? "Thank you. You’re on the list."
        : "New pieces and styling ideas, now and then.";

  return (
    <section aria-labelledby="newsletter-heading" className="border-t border-stone bg-white">
      <Container className="flex flex-col gap-6 py-14 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="newsletter-heading" className="text-[17px] tracking-[-0.01em]">
            Stay in touch
          </h2>
          <p id="newsletter-msg" aria-live="polite" className="mt-1 flex items-center gap-2 text-[14px] text-muted">
            {/* Warm Coral as a small alert mark only; coral text would fail contrast */}
            {status === "error" && <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-coral" />}
            <span className={status === "error" ? "text-ink" : undefined}>{message}</span>
          </p>
        </div>
        <form onSubmit={onSubmit} noValidate className="flex w-full max-w-md items-end gap-6">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            aria-invalid={status === "error"}
            aria-describedby="newsletter-msg"
            className="h-10 min-w-0 flex-1 border-b border-stone bg-transparent text-[14.5px] text-ink placeholder:text-muted/80 focus:border-ink focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className={cn(linkCta(), "mb-2 shrink-0 disabled:opacity-60")}
          >
            {status === "done" && <Check size={14} aria-hidden />}
            {status === "done" ? "Subscribed" : "Subscribe"}
          </button>
        </form>
      </Container>
    </section>
  );
}
