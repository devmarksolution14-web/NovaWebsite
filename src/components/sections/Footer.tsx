import Link from "next/link";
import { site, collections, mailLink, nepaliSlogans } from "@/lib/content";
import { PatternBand } from "@/components/ui/Pattern";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/ui/Wordmark";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { shopHref } from "@/lib/products";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-teal-deep pt-20 text-paper">
      {/* Diamond Chain weave as the footer's top trim */}
      <PatternBand pattern="diamond" className="absolute inset-x-0 top-0 h-6 lg:h-8" />
      <Container>
        {/* Top: brand + columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-b border-paper/15 pb-16 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <Wordmark onDark height={34} />
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-paper/75">
              {site.oneLiner}
            </p>
            <address className="mt-6 not-italic text-[13.5px] leading-relaxed text-paper/75">
              {site.showroom.name}
              <br />
              {site.showroom.address}
              <br />
              <a href={mailLink()} className="link-underline text-paper/80">
                {site.email}
              </a>
            </address>
          </div>

          <FooterCol title="Company" className="md:col-span-2">
            <FooterLink href="/shop">Shop</FooterLink>
            {site.nav.map((n) => (
              <FooterLink key={n.href} href={n.href}>
                {n.label}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Collections" className="md:col-span-2">
            {collections.map((c) => (
              <FooterLink key={c.key} href={shopHref(c.shopCategory)}>
                {c.name}
              </FooterLink>
            ))}
          </FooterCol>

          <div className="col-span-2 md:col-span-4">
            <p className="eyebrow text-paper/75">Stay in touch</p>
            <p className="mb-5 mt-3 font-display text-2xl font-semibold leading-snug text-paper">
              {site.signOff}.
            </p>
            <p className="-mt-2 mb-5 text-[14px] text-paper/75">
              <span lang="ne" className="font-nepali text-[16px] text-paper/90">
                {nepaliSlogans.qualityPrice.ne}
              </span>
              <span className="ml-2">{nepaliSlogans.qualityPrice.en}</span>
            </p>
            <p className="max-w-sm text-[13.5px] leading-relaxed text-paper/75">
              Follow the Nova family for new pieces, styling ideas and
              assembly tips.
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a
                    {...(s.href
                      ? { href: s.href, target: "_blank", rel: "noopener noreferrer" }
                      : { "aria-disabled": true })}
                    className="group/social inline-flex items-center gap-2 text-[13px] text-paper/70 transition-colors hover:text-paper"
                  >
                    <SocialIcon name={s.label} size={14} />
                    <span className="link-underline">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col items-center justify-between gap-4 py-8 text-[12.5px] text-paper/75 sm:flex-row">
          <p>
            © {year} {site.legalName} All rights reserved.
          </p>
          <div className="flex gap-6">
            <span>{site.slogan}</span>
            <Link href="#main" className="hover:text-paper/80">
              Back to top ↑
            </Link>
          </div>
        </div>
      </Container>

      {/* Oversized wordmark */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden px-2">
        <p className="-mb-[0.14em] translate-y-[0.06em] text-center font-display font-bold leading-none tracking-[-0.02em] text-paper/[0.07] text-[clamp(6rem,28vw,24rem)]">
          NOVA
        </p>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="eyebrow text-paper/75">{title}</p>
      <ul className="mt-5 flex flex-col gap-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="link-underline text-[13.5px] text-paper/75 hover:text-paper">
        {children}
      </Link>
    </li>
  );
}
