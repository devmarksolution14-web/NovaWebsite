import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/content";
import type { MediaKey } from "@/lib/media";

const slots: MediaKey[] = ["lifestyleA", "lifestyleB", "lifestyleC"];

/** Three photographs in a row with a single-line caption. */
export function Lifestyle() {
  return (
    <section aria-label="Designed for better living" className="py-24 sm:py-28 lg:py-32">
      <Container>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {slots.map((slot, i) => (
            <Reveal as="li" key={slot} delay={i * 0.08}>
              <Media slot={slot} sizes="(max-width: 640px) 100vw, 33vw" />
            </Reveal>
          ))}
        </ul>
        <p className="mt-5 flex items-baseline justify-between gap-6 text-[13px] text-muted">
          <span>Quality that fits your life, your stairs and your next address.</span>
          <span className="eyebrow hidden shrink-0 text-[10.5px] text-teal-600 sm:inline">{site.signOff}</span>
        </p>
      </Container>
    </section>
  );
}
