import { Section, SectionHeader } from "@/components/shared/section";
import { Stagger, StaggerItem } from "@/components/shared/motion";
import { expertise } from "@/content/site-content";
import { getIcon } from "@/lib/icons";

export function ExpertiseSection() {
  return (
    <Section id="expertise" ariaLabelledBy="expertise-heading" wide>
      <SectionHeader
        id="expertise-heading"
        eyebrow="Capabilities"
        title="Core Expertise"
        description="A practical toolkit spanning backend platforms, cloud systems, and product engineering."
      />
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {expertise.map((item) => {
          const Icon = getIcon(item.icon);
          return (
            <StaggerItem key={item.id}>
              <article className="group h-full rounded-2xl border border-border/70 bg-card/40 p-5 transition-colors hover:border-brand/35 hover:bg-card/70">
                <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-border/70 bg-background/60 text-brand">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="font-display text-base font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {item.description}
                </p>
              </article>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
