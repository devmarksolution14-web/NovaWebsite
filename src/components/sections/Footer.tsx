import Link from "next/link";
import { site, projects } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/ui/Wordmark";
import { Newsletter } from "@/components/ui/Newsletter";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-nav-theme="dark" className="relative overflow-hidden bg-dark pt-20 text-paper">
      <Container>
        {/* Top: brand + columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-b border-paper/12 pb-16 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <Wordmark onDark height={34} />
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-paper/55">
              A Kathmandu interior design and furniture studio crafting warm,
              architectural spaces made to be lived in.
            </p>
            <address className="mt-6 not-italic text-[13.5px] leading-relaxed text-paper/55">
              {site.address}
              <br />
              <a href={`mailto:${site.email}`} className="link-underline text-paper/80">
                {site.email}
              </a>
              <br />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-paper/80">
                {site.phone}
              </a>
            </address>
          </div>

          <FooterCol title="Studio" className="md:col-span-2">
            {site.nav.map((n) => (
              <FooterLink key={n.href} href={n.href}>
                {n.label}
              </FooterLink>
            ))}
            <FooterLink href="#contact">Contact</FooterLink>
          </FooterCol>

          <FooterCol title="Projects" className="md:col-span-2">
            {projects.map((p) => (
              <FooterLink key={p.title} href="#work">
                {p.title}
              </FooterLink>
            ))}
          </FooterCol>

          <div className="col-span-2 md:col-span-4">
            <p className="text-[12px] font-semibold uppercase tracking-label text-paper/50">
              Newsletter
            </p>
            <p className="mb-5 mt-3 font-display text-2xl leading-snug text-paper">
              Join the studio list.
            </p>
            <Newsletter />
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="link-underline text-[13px] text-paper/70 hover:text-paper"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col items-center justify-between gap-4 py-8 text-[12.5px] text-paper/45 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-paper/80">
              Privacy
            </Link>
            <Link href="#" className="hover:text-paper/80">
              Terms
            </Link>
            <Link href="#top" className="hover:text-paper/80">
              Back to top ↑
            </Link>
          </div>
        </div>
      </Container>

      {/* Oversized wordmark */}
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden px-2"
      >
        <p className="-mb-[0.14em] translate-y-[0.06em] text-center font-display font-semibold leading-none text-paper/[0.07] text-[clamp(6rem,28vw,24rem)]">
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
      <p className="text-[12px] font-semibold uppercase tracking-label text-paper/50">
        {title}
      </p>
      <ul className="mt-5 flex flex-col gap-3">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="link-underline text-[13.5px] text-paper/65 hover:text-paper"
      >
        {children}
      </Link>
    </li>
  );
}
