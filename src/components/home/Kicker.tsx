import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/** Tiny uppercase, letter-spaced Montserrat label. */
export function Kicker({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("eyebrow text-[10.5px] text-teal-600", className)}>{children}</p>;
}

/** Small section heading row: kicker + short title, optional link on the right. */
export function SectionHead({
  kicker,
  title,
  id,
  link,
}: {
  kicker: string;
  title: string;
  id?: string;
  link?: { href: string; label: string };
}) {
  return (
    <Reveal className="mb-10 flex items-end justify-between gap-6 sm:mb-12">
      <div>
        <Kicker>{kicker}</Kicker>
        <h2 id={id} className="mt-3 text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.02em]">{title}</h2>
      </div>
      {link && (
        <Button href={link.href} className="hidden shrink-0 sm:inline-flex">
          {link.label}
        </Button>
      )}
    </Reveal>
  );
}
