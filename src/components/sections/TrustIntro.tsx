import { clients } from "@/lib/content";

export function TrustIntro() {
  const row = [...clients, ...clients];
  return (
    <section
      aria-label="Clients and partners"
      className="border-y border-stone/70 bg-cream py-10"
    >
      <div className="container-nova flex flex-col items-center gap-6 text-center">
        <p className="eyebrow">
          Trusted by homeowners, founders &amp; hospitality brands
        </p>
      </div>
      <div className="relative mt-8 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-cream to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-cream to-transparent" />
        <div className="flex w-max animate-marquee gap-14 pr-14">
          {row.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap font-display text-2xl text-muted/80"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
