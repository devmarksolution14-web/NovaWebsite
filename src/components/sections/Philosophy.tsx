import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Monogram } from "@/components/ui/Monogram";

const principles = [
  {
    no: "01",
    title: "Material honesty",
    body: "We let wood, stone, linen and plaster speak for themselves — texture over decoration.",
  },
  {
    no: "02",
    title: "Quiet proportion",
    body: "Balance and restraint do the heavy lifting, so a room feels resolved rather than styled.",
  },
  {
    no: "03",
    title: "Designed for living",
    body: "Beauty that survives everyday use — spaces built around how you really move through them.",
  },
];

export function Philosophy() {
  return (
    <section id="philosophy" className="bg-paper py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow bracket>Our philosophy</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-8 max-w-2xl font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.12] text-ink text-balance">
                We believe luxury isn&apos;t loud. It&apos;s the quiet
                confidence of a space that is warm, functional and
                unmistakably yours — designed to age gracefully and feel
                personal for years, not seasons.
              </p>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-stone bg-stone sm:grid-cols-3">
              {principles.map((p, i) => (
                <Reveal
                  key={p.no}
                  delay={0.05 * i}
                  className="bg-paper p-7"
                >
                  <span className="font-display text-lg text-accent">{p.no}</span>
                  <h3 className="mt-3 font-display text-xl text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                    {p.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Founder note */}
          <div className="lg:col-span-5 lg:pl-8">
            <Reveal>
              <figure className="rounded-[18px] border border-stone bg-cream/70 p-8 sm:p-10">
                <div className="flex items-center gap-4">
                  <Monogram name="Saurav Maharjan" size={56} />
                  <div>
                    <p className="font-display text-xl leading-tight text-ink">
                      Saurav Maharjan
                    </p>
                    <p className="text-[12px] uppercase tracking-label text-muted">
                      Founder &amp; Principal Designer
                    </p>
                  </div>
                </div>
                <blockquote className="mt-8 font-display text-[22px] leading-snug text-ink">
                  “I started Nova Decor to design spaces that hold a life well —
                  rooms you return to, not just admire. Every project is a
                  conversation before it is a drawing.”
                </blockquote>
                <figcaption className="mt-8 flex items-center justify-between border-t border-stone pt-6">
                  <span className="text-[12px] uppercase tracking-label text-muted">
                    Since 2014 · Kathmandu
                  </span>
                  <span className="font-display text-2xl italic text-accent-deep">
                    Saurav
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
