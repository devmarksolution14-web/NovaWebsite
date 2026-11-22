import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "ghost" | "paper";

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full text-[13px] font-semibold tracking-[0.02em] transition-all duration-300 ease-editorial focus-visible:outline-none";

const variants: Record<Variant, string> = {
  solid:
    "bg-ink text-paper px-7 py-3.5 hover:bg-accent-deep",
  paper:
    "bg-paper text-ink px-7 py-3.5 hover:bg-white",
  outline:
    "border border-ink/25 text-ink px-7 py-3.5 hover:border-ink hover:bg-ink hover:text-paper",
  ghost:
    "text-ink px-0 py-1 hover:text-accent-deep",
};

export function Button({
  href = "#",
  children,
  variant = "solid",
  className,
  withArrow = true,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  withArrow?: boolean;
}) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
      {withArrow && (
        <ArrowRight
          size={16}
          strokeWidth={1.75}
          className="transition-transform duration-300 ease-editorial group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}
