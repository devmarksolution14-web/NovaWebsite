import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * The site's one call-to-action style: plain text with a thin underline
 * (as in "Explore our collection"). `whatsapp` adds a small chat icon.
 * `tone="light"` is for dark or photographic backgrounds. `solid` is the filled,
 * highlighted version for a page's main action.
 */
export const linkCta = (tone: "dark" | "light" = "dark") =>
  cn(
    "group inline-flex w-fit items-center gap-2 border-b pb-0.5 text-[13.5px] leading-snug transition-colors duration-300",
    tone === "light"
      ? "border-white text-white hover:border-white/60 hover:text-white/75"
      : "border-ink text-ink hover:border-teal-600 hover:text-teal-600",
  );

/** Filled pill for the one primary action on a page (e.g. WhatsApp on a product page). */
export const solidCta =
  "group inline-flex w-fit items-center justify-center gap-2.5 rounded-full bg-teal-600 px-6 py-3.5 text-[14px] font-medium leading-none text-white shadow-[0_10px_24px_-12px_rgba(17,117,119,0.8)] transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-teal-900 hover:shadow-[0_14px_28px_-12px_rgba(11,63,64,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2";

export function WhatsAppIcon({ className }: { className?: string }) {
  return <MessageCircle size={14} strokeWidth={1.9} aria-hidden className={cn("shrink-0", className)} />;
}

export function Button({
  href = "#",
  children,
  tone = "dark",
  whatsapp = false,
  solid = false,
  className,
  onClick,
  ariaLabel,
}: {
  href?: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  whatsapp?: boolean;
  solid?: boolean;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}) {
  const classes = cn(solid ? solidCta : linkCta(tone), className);
  const inner = (
    <>
      {whatsapp && <WhatsAppIcon className={solid ? "h-[17px] w-[17px]" : undefined} />}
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
