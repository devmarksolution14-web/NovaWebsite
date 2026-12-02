import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * The site's one call-to-action style: plain text with a thin underline
 * (as in "Explore our collection"). `whatsapp` adds a small chat icon.
 * `tone="light"` is for dark or photographic backgrounds.
 */
export const linkCta = (tone: "dark" | "light" = "dark") =>
  cn(
    "group inline-flex w-fit items-center gap-2 border-b pb-0.5 text-[13.5px] leading-snug transition-colors duration-300",
    tone === "light"
      ? "border-white text-white hover:border-white/60 hover:text-white/75"
      : "border-ink text-ink hover:border-teal-600 hover:text-teal-600",
  );

export function WhatsAppIcon({ className }: { className?: string }) {
  return <MessageCircle size={14} strokeWidth={1.9} aria-hidden className={cn("shrink-0", className)} />;
}

export function Button({
  href = "#",
  children,
  tone = "dark",
  whatsapp = false,
  className,
  onClick,
  ariaLabel,
}: {
  href?: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  whatsapp?: boolean;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}) {
  const classes = cn(linkCta(tone), className);
  const inner = (
    <>
      {whatsapp && <WhatsAppIcon />}
      {children}
    </>
  );

  if (/^(https?:|mailto:|tel:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
      {inner}
    </Link>
  );
}
