import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SwipeFocusRow } from "@/components/ui/SwipeFocusRow";
import { Button } from "@/components/ui/Button";
import { values } from "@/lib/content";
import type { MediaKey } from "@/lib/media";

const slots: MediaKey[] = ["approachQuality", "approachSimple", "approachMove", "approachHonest"];

/** Opaque background shared by the section and its rows, so stacked rows fully cover each other. */
const BG = "bg-white";

/**
 * Sticky offsets on large screens: the first row pins below the navbar, each next row a strip lower.
 * Rows share one height (square photos) so the stack scrolls away as one.
 */
const TOP = 104;
const STEP = 72;

/**
 * Our approach: a stack of rows. On large screens each row pins a strip
 * below the one before, so as you scroll the rows pile up and leave their
 * number and title visible, like a stack of index cards.
 */
export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className={`${BG} pb-24 pt-24 sm:pt-28 lg:pb-40 lg:pt-36`}>
      <Container>
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="label-dot font-mono text-[12.5px] uppercase tracking-[0.06em] text-ink">Our approach</p>
            <h2
              id="approach-heading"
              className="mt-6 font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-tight tracking-[-0.02em] text-ink"
            >
              What goes into
              <span className="block font-serif text-[1.15em] font-normal italic leading-[1.05] tracking-[-0.01em]">
                every Nova piece.
              </span>
            </h2>
          </div>
          <Button href="/about" className="shrink-0 lg:mb-2">
            About Nova Decor
          </Button>
        </Reveal>

        {/* Below lg: compact cards in a swipe row. lg and up: the sticky stack. */}
        <SwipeFocusRow
          as="ol"
          aria-label="Our approach"
          className="no-scrollbar -mx-[var(--gutter)] mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 [scroll-padding-inline:var(--gutter)] sm:gap-6 lg:mx-0 lg:mt-20 lg:block lg:snap-none lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {values.map((v, i) => (
            <li
              key={v.title}
              style={{
                ["--top" as string]: `${TOP + i * STEP}px`,
                // Space after each row shrinks by one step per row (as on Novaform), so when the
                // stack scrolls away every row keeps its strip instead of being swallowed by the last.
                ["--gap" as string]: `${(values.length - 1 - i) * STEP}px`,
              }}
              className={`${BG} w-[80%] shrink-0 snap-center border-t border-ink/10 sm:w-[78%] lg:sticky lg:top-[var(--top)] lg:mb-[var(--gap)] lg:w-auto`}
            >
              <article className="grid grid-cols-1 gap-4 pt-5 lg:grid-cols-12 lg:gap-6 lg:py-8">
                {/* Square crop so every row is the same height and the stack moves as one */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-box lg:col-span-3 lg:aspect-square">
                  <Media slot={slots[i]} cover sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 22vw" />
                </div>

                <div className="lg:col-span-9 lg:grid lg:grid-cols-9 lg:gap-x-6">
                  <p className="font-mono text-[12.5px] tracking-[0.06em] text-ink lg:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </p>

                  <div className="mt-2 lg:col-span-4 lg:mt-0">
                    <h3 className="font-display text-[clamp(1.1rem,1.4vw,1.35rem)] font-semibold leading-tight tracking-[-0.02em] text-ink">
                      {v.title}
                    </h3>
                    <p className="mt-2.5 max-w-[40ch] text-[14px] leading-[1.6] text-muted lg:mt-4 lg:text-[15.5px] lg:leading-[1.7]">{v.detail}</p>
                  </div>

                  {/* Compact: includes as small pills */}
                  <ul className="mt-4 flex flex-wrap gap-1.5 lg:hidden">
                    {v.includes.map((item) => (
                      <li key={item} className="rounded-full border border-ink/10 px-2.5 py-1 text-[12px] text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="hidden lg:col-span-4 lg:mt-0 lg:block">
                    <p className="font-display text-[14.5px] font-semibold text-ink">Includes</p>
                    <ul className="mt-5">
                      {v.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 border-b border-ink/10 py-3 text-[15px] text-muted"
                        >
                          <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-ink/60" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </SwipeFocusRow>
      </Container>
    </section>
  );
}
