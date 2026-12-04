"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/content";
import { cn } from "@/lib/cn";

/**
 * Round WhatsApp button fixed to the bottom-right of every page. Hidden on
 * phones on product pages, whose enquiry bar already has a WhatsApp button.
 */
export function FloatingWhatsApp() {
  const pathname = usePathname();
  const wa = whatsappLink("Hi Nova Decor, I'd like to know more about your furniture.");
  if (!wa) return null;
  const onProductPage = /^\/shop\/[^/]+/.test(pathname ?? "");

  return (
    <a
      href={wa}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message us on WhatsApp"
      className={cn(
        "group fixed bottom-4 right-4 z-40 items-center gap-3 sm:bottom-6 sm:right-6",
        // product pages already have a WhatsApp button in their mobile bar
        onProductPage ? "hidden lg:flex" : "flex",
      )}
    >
      <span className="pointer-events-none hidden translate-x-2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-[13px] text-teal-900 opacity-0 shadow-[0_10px_30px_-12px_rgba(11,63,64,0.35)] transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Message us on WhatsApp
      </span>
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-600 text-white shadow-[0_14px_34px_-12px_rgba(11,63,64,0.6)] transition-colors duration-300 group-hover:bg-teal-900">
        <MessageCircle size={24} strokeWidth={1.7} aria-hidden />
      </span>
    </a>
  );
}
