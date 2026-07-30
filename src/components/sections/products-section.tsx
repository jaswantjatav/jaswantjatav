import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CtaLink } from "@/components/shared/cta-link";
import { Section, SectionHeader } from "@/components/shared/section";
import { Stagger, StaggerItem } from "@/components/shared/motion";
import { products } from "@/content/site-content";

export function ProductsSection() {
  return (
    <Section id="products" ariaLabelledBy="products-heading">
      <SectionHeader
        id="products-heading"
        eyebrow="CyberInfoware"
        title="Premium Products"
        description="Commercial, production-ready platforms for teams that need more than a template."
      />
      <Stagger className="grid gap-5 lg:grid-cols-3">
        {products.map((product) => (
          <StaggerItem key={product.id}>
            <article className="flex h-full flex-col rounded-2xl border border-border/70 bg-card/50 p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium tracking-wide text-brand uppercase">
                  {product.version}
                </p>
                {product.badge ? (
                  <Badge variant="secondary">{product.badge}</Badge>
                ) : null}
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
                {product.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                {product.summary}
              </p>
              <div className="mt-5">
                <p className="text-xs font-medium text-foreground">
                  Key features
                </p>
                <ul className="mt-2 space-y-2">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2 text-sm text-foreground/85"
                    >
                      <span
                        aria-hidden
                        className="mt-2 size-1 shrink-0 rounded-full bg-brand"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-5 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Audience: </span>
                {product.audience}
              </p>
              <div className="mt-auto pt-6">
                <CtaLink
                  href={product.href}
                  external
                  className="h-10 w-full"
                >
                  Explore Product
                  <ArrowUpRight className="size-4" />
                </CtaLink>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
