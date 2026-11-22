import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/ui/Wordmark";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center bg-paper">
      <Container className="text-center">
        <Link href="/" className="inline-block">
          <Wordmark />
        </Link>
        <p className="eyebrow mt-12">Error 404</p>
        <h1 className="mt-6 font-display text-[clamp(3rem,10vw,7rem)] leading-none text-ink">
          Page not found
        </h1>
        <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-muted">
          The page you&apos;re looking for has moved or never existed. Let&apos;s
          get you back to something beautiful.
        </p>
        <div className="mt-10 flex justify-center">
          <Button href="/" variant="solid">
            Back to home
          </Button>
        </div>
      </Container>
    </main>
  );
}
