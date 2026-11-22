import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function StudioIntro() {
  return (
    <section id="studio" className="bg-paper py-24 sm:py-32 lg:py-40">
      <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="order-2 lg:order-1">
          <Reveal>
            <Eyebrow bracket>The studio</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-7 max-w-xl font-display text-[clamp(2.25rem,5vw,3.6rem)] leading-[1.05] text-ink">
              A Kathmandu studio shaping warm, architectural interiors
              that are made to be lived in.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-[15.5px] leading-relaxed text-muted text-pretty">
              Nova Decor was founded on a simple belief: a well-designed space should
              feel as good as it looks. We work across residential and
              commercial interiors, furniture and spatial planning — pairing
              honest materials with considered proportion to create rooms with
              a sense of calm and permanence.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
              <Button href="#work" variant="outline">
                View selected work
              </Button>
              <div className="flex items-center gap-3">
                <span className="font-display text-4xl text-ink">12</span>
                <span className="text-[12px] uppercase leading-tight tracking-label text-muted">
                  Years of
                  <br /> practice
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal variants={undefined} className="order-1 lg:order-2">
          <figure className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] bg-cream sm:aspect-[5/6]">
              <Image
                src="/images/lounge-chair.jpeg"
                alt="Grey bouclé lounge chair beside a timber side table in a bright, nature-facing room"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden max-w-[220px] rounded-2xl border border-stone bg-paper p-5 shadow-[0_24px_60px_-40px_rgba(36,35,31,0.6)] sm:block">
              <p className="font-display text-lg leading-snug text-ink">
                “Luxury is a room you never want to leave.”
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-label text-muted">
                — Nova Decor Studio
              </p>
            </div>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
