import Image from "next/image";
import { processSteps } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  return (
    <section id="process" data-nav-theme="dark" className="bg-dark py-24 text-paper sm:py-32 lg:py-40">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow bracket tone="accent">
            How we work
          </Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2.25rem,5vw,3.6rem)] leading-[1.05] text-paper">
            Three considered stages, from first conversation to final styling.
          </h2>
        </div>

        <div className="mt-20 flex flex-col gap-20 lg:gap-28">
          {processSteps.map((step, i) => {
            const flip = i % 2 === 1;
            return (
              <div
                key={step.no}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                <Reveal
                  className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}
                >
                  <figure className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-dark-soft">
                    <Image
                      src={step.image}
                      alt={`${step.phase} — ${step.description.slice(0, 60)}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <span className="absolute left-5 top-5 font-display text-5xl text-paper/90 mix-blend-difference">
                      {step.no}
                    </span>
                  </figure>
                </Reveal>

                <Reveal
                  delay={0.08}
                  className={`lg:col-span-6 ${flip ? "lg:order-1 lg:pr-10" : "lg:pl-10"}`}
                >
                  <span className="text-[12px] font-semibold uppercase tracking-label text-accent">
                    {step.timeframe}
                  </span>
                  <h3 className="mt-4 font-display text-[clamp(1.8rem,3.5vw,2.75rem)] leading-tight text-paper">
                    {step.phase}
                  </h3>
                  <p className="mt-5 max-w-md text-[15px] leading-relaxed text-paper/60">
                    {step.description}
                  </p>
                </Reveal>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
