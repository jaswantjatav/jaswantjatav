import { Section, SectionHeader } from "@/components/shared/section";
import { FadeIn } from "@/components/shared/motion";
import { experience } from "@/content/site-content";

export function ExperienceSection() {
  return (
    <Section id="experience" ariaLabelledBy="experience-heading">
      <SectionHeader
        id="experience-heading"
        eyebrow="Career"
        title="Experience"
        description="Leadership and architecture milestones — concise by design, not a full CV."
      />
      <ol className="relative space-y-0 border-l border-border/80 ml-3 sm:ml-4">
        {experience.map((item, index) => (
          <li key={item.id} className="relative pb-12 last:pb-0 pl-8 sm:pl-10">
            <span
              aria-hidden
              className="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-brand ring-4 ring-background"
            />
            <FadeIn delay={index * 0.05}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
                  {item.role}
                </h3>
                <p className="text-sm text-muted-foreground">{item.period}</p>
              </div>
              <p className="mt-1 text-sm font-medium text-brand">
                {item.company}
              </p>
              <p className="mt-3 max-w-2xl text-sm text-muted-foreground text-pretty sm:text-base">
                {item.summary}
              </p>
              <ul className="mt-4 space-y-2">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-2 text-sm text-foreground/85"
                  >
                    <span
                      aria-hidden
                      className="mt-2 size-1 shrink-0 rounded-full bg-brand/80"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </li>
        ))}
      </ol>
    </Section>
  );
}
