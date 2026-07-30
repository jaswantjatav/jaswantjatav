import { Section, SectionHeader } from "@/components/shared/section";
import { Stagger, StaggerItem } from "@/components/shared/motion";
import { architectures } from "@/content/site-content";
import { cn } from "@/lib/utils";

/**
 * Placeholder diagram — replace SVG contents or swap for real images later.
 * Keep the `diagram` key stable so future assets map cleanly.
 */
function ArchitectureDiagram({
  diagram,
  title,
}: {
  diagram: string;
  title: string;
}) {
  return (
    <div
      className={cn(
        "relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-background/50"
      )}
      role="img"
      aria-label={`${title} architecture diagram placeholder`}
      data-diagram={diagram}
    >
      <div className="absolute inset-0 grid-fade opacity-50" />
      <svg
        viewBox="0 0 320 200"
        className="relative h-[72%] w-[86%] text-brand/70"
        fill="none"
        aria-hidden
      >
        <rect
          x="20"
          y="30"
          width="70"
          height="40"
          rx="6"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="125"
          y="80"
          width="70"
          height="40"
          rx="6"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="230"
          y="30"
          width="70"
          height="40"
          rx="6"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="125"
          y="140"
          width="70"
          height="36"
          rx="6"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M90 50H125M195 100H230M160 120V140"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <circle cx="55" cy="50" r="3" fill="currentColor" />
        <circle cx="160" cy="100" r="3" fill="currentColor" />
        <circle cx="265" cy="50" r="3" fill="currentColor" />
      </svg>
      <span className="absolute bottom-3 left-3 rounded-md bg-background/80 px-2 py-1 text-[10px] font-medium tracking-wide text-muted-foreground uppercase backdrop-blur-sm">
        Placeholder
      </span>
    </div>
  );
}

export function ArchitectureSection() {
  return (
    <Section id="architecture" ariaLabelledBy="architecture-heading">
      <SectionHeader
        id="architecture-heading"
        eyebrow="Systems"
        title="Architecture Showcase"
        description="Representative patterns from API gateways to multi-tenant SaaS — diagrams will be refined over time."
      />
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {architectures.map((item) => (
          <StaggerItem key={item.id}>
            <article className="overflow-hidden rounded-2xl border border-border/70 bg-card/40 p-4">
              <ArchitectureDiagram
                diagram={item.diagram}
                title={item.title}
              />
              <h3 className="mt-4 font-display text-base font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">
                {item.description}
              </p>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
