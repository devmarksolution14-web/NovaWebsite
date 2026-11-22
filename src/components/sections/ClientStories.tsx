import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Monogram } from "@/components/ui/Monogram";

const stories = [
  {
    quote:
      "Our home finally feels finished — calm, warm and exactly the way we live.",
    name: "The Shrestha Family",
    detail: "Residential · Lazimpat",
  },
  {
    quote:
      "Guests notice the space before the menu. That's the best compliment we could ask for.",
    name: "Field & Flora",
    detail: "Hospitality · Jhamsikhel",
  },
  {
    quote:
      "From first sketch to final styling, every decision felt intentional and unhurried.",
    name: "Araniko Homes",
    detail: "Developer · Bhaktapur",
  },
];

export function ClientStories() {
  return (
    <section className="bg-paper py-24 sm:py-28 lg:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <Eyebrow bracket>Client stories</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2rem,4.5vw,3rem)] leading-[1.08] text-ink">
              The proof is in how a space is lived in.
            </h2>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {stories.map((s, i) => (
            <Reveal
              key={s.name}
              delay={i * 0.07}
              as="figure"
              className="flex flex-col justify-between rounded-[16px] border border-stone bg-cream/50 p-8 transition-colors duration-500 hover:bg-cream"
            >
              <blockquote className="font-display text-[21px] leading-snug text-ink">
                “{s.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-stone pt-6">
                <Monogram name={s.name} size={40} />
                <div>
                  <p className="text-[14px] font-semibold text-ink">{s.name}</p>
                  <p className="text-[11px] uppercase tracking-label text-muted">
                    {s.detail}
                  </p>
                </div>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
