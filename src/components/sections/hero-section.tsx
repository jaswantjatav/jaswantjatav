import { ArrowRight } from "lucide-react";
import { GitHubIcon } from "@/components/shared/brand-icons";
import { NetworkBackground } from "@/components/sections/network-background";
import { CtaLink } from "@/components/shared/cta-link";
import { FadeIn } from "@/components/shared/motion";
import { siteConfig } from "@/config/site";
import { heroContent } from "@/content/site-content";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      <NetworkBackground />
      <div className="container-narrow relative section-padding flex min-h-[min(92vh,52rem)] flex-col justify-center pt-10 sm:pt-14">
        <FadeIn>
          <p className="mb-5 text-sm font-medium tracking-wide text-brand uppercase">
            {siteConfig.name}
          </p>
          <h1
            id="hero-heading"
            className="font-display max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
          >
            {heroContent.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground text-pretty sm:text-lg">
            {heroContent.subheading}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {heroContent.primaryCtas.map((cta) => (
              <CtaLink
                key={cta.label}
                href={cta.href}
                external={cta.external}
                variant={
                  cta.label.includes("GitHub") ? "default" : "secondary"
                }
              >
                {cta.label.includes("GitHub") ? (
                  <GitHubIcon className="size-4" />
                ) : null}
                {cta.label}
              </CtaLink>
            ))}
            <CtaLink
              href={heroContent.secondaryCta.href}
              variant="outline"
              className="border-border/80 bg-background/40"
            >
              {heroContent.secondaryCta.label}
              <ArrowRight className="size-4" data-icon="inline-end" />
            </CtaLink>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
