import Link from "next/link";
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

/** The WhatsApp mark (single colour, follows the text colour). */
export function WhatsAppIcon({ className, size = 14 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.5 9.5 0 0 1-4.84-1.33l-.35-.21-3.6.94.96-3.51-.23-.36a9.47 9.47 0 0 1-1.45-5.05C2.53 6.73 6.8 2.47 12.06 2.47c2.55 0 4.94.99 6.74 2.79a9.46 9.46 0 0 1 2.79 6.74c0 5.25-4.28 9.5-9.54 9.5m8.1-17.6A11.4 11.4 0 0 0 12.05.5C5.73.5.6 5.63.6 11.94c0 2.02.53 3.99 1.53 5.72L.5 23.5l5.97-1.57a11.4 11.4 0 0 0 5.58 1.42h.01c6.31 0 11.44-5.13 11.45-11.44 0-3.06-1.19-5.93-3.36-8.1" />
    </svg>
  );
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
      {whatsapp && <WhatsAppIcon size={solid ? 17 : 14} />}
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
