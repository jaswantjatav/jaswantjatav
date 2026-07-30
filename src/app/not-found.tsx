import Link from "next/link";
import { CtaLink } from "@/components/shared/cta-link";

export default function NotFound() {
  return (
    <div className="container-narrow section-padding flex flex-col items-start justify-center">
      <p className="text-sm font-medium text-brand">404</p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you requested does not exist. Return home to explore the
        portfolio.
      </p>
      <div className="mt-8">
        <CtaLink href="/">
          Back to home
        </CtaLink>
      </div>
      <Link href="/" className="sr-only">
        Home
      </Link>
    </div>
  );
}
