import { Section, SectionHeader } from "@/components/shared/section";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/motion";
import { aboutContent } from "@/content/site-content";

export function AboutSection() {
  return (
    <Section id="about" ariaLabelledBy="about-heading">
      <SectionHeader
        id="about-heading"
        eyebrow={aboutContent.eyebrow}
        title={aboutContent.title}
        description={aboutContent.lead}
      />
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <FadeIn>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
            {aboutContent.story.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-pretty">
                {paragraph}
              </p>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.08}>
          <div className="surface-panel p-6 sm:p-7">
            <p className="text-sm font-medium text-foreground">
              Areas of focus
            </p>
            <Stagger className="mt-5 flex flex-wrap gap-2">
              {aboutContent.focusAreas.map((area) => (
                <StaggerItem key={area}>
                  <span className="inline-flex rounded-full border border-border/80 bg-background/50 px-3 py-1.5 text-xs font-medium text-foreground/90">
                    {area}
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
