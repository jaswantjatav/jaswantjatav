import { ArrowUpRight } from "lucide-react";
import { CtaLink } from "@/components/shared/cta-link";
import { Section, SectionHeader } from "@/components/shared/section";
import { Stagger, StaggerItem } from "@/components/shared/motion";
import { siteConfig } from "@/config/site";
import { services } from "@/content/site-content";
import { getIcon } from "@/lib/icons";

export function ServicesSection() {
  return (
    <Section id="services" ariaLabelledBy="services-heading">
      <SectionHeader
        id="services-heading"
        eyebrow="Consulting"
        title="Services"
        description="Architecture and delivery support for teams building serious software."
      />
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = getIcon(service.icon);
          return (
            <StaggerItem key={service.id}>
              <article className="h-full rounded-2xl border border-border/70 bg-card/40 p-5">
                <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-border/70 bg-background/50 text-brand">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="font-display text-base font-semibold tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {service.description}
                </p>
              </article>
            </StaggerItem>
          );
        })}
      </Stagger>
      <div className="mt-10 flex justify-start">
        <CtaLink href={siteConfig.company.url} external>
          Work With Me
          <ArrowUpRight className="size-4" />
        </CtaLink>
      </div>
    </Section>
  );
}
