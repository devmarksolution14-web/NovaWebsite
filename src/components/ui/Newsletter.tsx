"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

type Status = "idle" | "error" | "success";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-sm">
      <label
        htmlFor="newsletter-email"
        className="text-[12px] font-medium text-paper/70"
      >
        Email address
      </label>
      <div className="mt-2 flex items-center gap-2 border-b border-paper/25 pb-2 focus-within:border-paper">
        <input
          id="newsletter-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby="newsletter-msg"
          className="w-full bg-transparent text-[15px] text-paper placeholder:text-paper/35 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-300 hover:translate-x-0.5"
        >
          {status === "success" ? (
            <Check size={16} strokeWidth={2} />
          ) : (
            <ArrowRight size={16} strokeWidth={1.75} />
          )}
        </button>
      </div>
      <p
        id="newsletter-msg"
        aria-live="polite"
        className={`mt-2 text-[12px] ${
          status === "error"
            ? "text-accent"
            : status === "success"
              ? "text-paper/70"
              : "text-paper/45"
        }`}
      >
        {status === "error"
          ? "Please enter a valid email address."
          : status === "success"
            ? "Thanks — you're on the list."
            : "Design notes, a few times a year. No noise."}
      </p>
    </form>
  );
}
