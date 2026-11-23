import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/content";

export function Cta() {
  return (
    <section id="contact" className="bg-paper pb-10">
      <Container className="relative">
        <div data-nav-theme="dark" className="relative overflow-hidden rounded-[22px]">
          <Image
            src="/images/bathroom.jpg"
            alt="Serene, sunlit interior with natural stone, timber and soft greenery"
            width={1440}
            height={900}
            className="h-[70vh] min-h-[460px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/55" />
          <div className="absolute inset-0 flex items-center">
            <div className="w-full px-6 text-center sm:px-12">
              <Reveal>
                <Eyebrow tone="paper" bracket>
                  Start a project
                </Eyebrow>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mx-auto mt-6 max-w-3xl font-display text-[clamp(2.4rem,6vw,5rem)] leading-[1.02] text-paper text-balance">
                  Let&apos;s design a space you never want to leave.
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mx-auto mt-6 max-w-lg text-[15.5px] leading-relaxed text-paper/75">
                  Tell us about your space and how you want it to feel. We&apos;ll
                  take it from there — starting with a conversation.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  <Button href={`mailto:${site.email}`} variant="paper">
                    Book a consultation
                  </Button>
                  <Button
                    href={`mailto:${site.email}`}
                    variant="ghost"
                    withArrow={false}
                    className="text-paper underline-offset-4 hover:text-paper hover:underline"
                  >
                    {site.email}
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
