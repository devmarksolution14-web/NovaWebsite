import { stats } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

export function Stats() {
  return (
    <section data-nav-theme="dark" className="bg-dark py-20 text-paper sm:py-24">
      <Container>
        <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.06}
              className="border-l border-paper/15 px-6 [&:nth-child(2n+1)]:border-l-0 [&:nth-child(2n+1)]:pl-0 sm:px-10 lg:[&:nth-child(2n+1)]:border-l lg:[&:nth-child(2n+1)]:pl-10 lg:first:border-l-0 lg:first:pl-0"
            >
              <p className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none text-paper">
                <CountUp value={Number(s.value)} />
                <span className="text-cyan">{s.suffix}</span>
              </p>
              <p className="mt-4 text-[12.5px] uppercase leading-snug tracking-label text-paper/55">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
