import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/ui/Wordmark";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center bg-paper">
      <Container className="text-center">
        <Link href="/" className="inline-block">
          <Wordmark height={40} />
        </Link>
        <p className="eyebrow mt-12 text-teal-600">Error 404</p>
        <h1 className="mt-5 text-[clamp(2.5rem,7vw,4.5rem)] leading-none">
          Page not found
        </h1>
        <p className="mx-auto mt-6 max-w-md text-[16px] leading-relaxed text-muted">
          The page you’re looking for has moved or no longer exists. Let’s get
          you back home.
        </p>
        <div className="mt-10 flex justify-center">
          <Button href="/">Back to home</Button>
        </div>
      </Container>
    </main>
  );
}
