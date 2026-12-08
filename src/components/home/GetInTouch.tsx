import { LineArt } from "@/components/ui/LineArt";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker } from "@/components/home/Kicker";
import { mailLink, site, whatsappLink } from "@/lib/content";

export function GetInTouch() {
  const wa = whatsappLink("Hi Nova Decor, I'd like help planning my space.");
  return (
    <section id="contact" className="py-24 sm:py-28 lg:py-32">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal delay={0.1} className="order-2 lg:order-1 lg:col-span-4">
          <LineArt name="Toplamp" className="mb-8 hidden h-24 lg:block" />
          <Kicker>Get in touch</Kicker>
          <h2 className="mt-3 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight tracking-[-0.02em]">Let’s plan your space.</h2>
          <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-muted">
            Visit us at {site.showroom.address}, or send us a message and we’ll help you choose.
          </p>
          <div className="mt-7 flex flex-col items-start gap-4">
            {wa && (
              <Button href={wa} whatsapp>
                Message us on WhatsApp
              </Button>
            )}
            <Button href={site.showroom.directionsUrl}>Get directions</Button>
          </div>
        </Reveal>
        <Reveal className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6">
          <div className="overflow-hidden rounded-card">
            <Media slot="contact" sizes="(max-width: 1024px) 100vw, 58vw" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
