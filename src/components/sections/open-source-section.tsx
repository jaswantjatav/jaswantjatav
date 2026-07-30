import { Section, SectionHeader } from "@/components/shared/section";
import { Stagger, StaggerItem } from "@/components/shared/motion";
import { OpenSourceCard } from "@/components/shared/open-source-card";
import { openSourceProjects } from "@/content/site-content";

export function OpenSourceSection() {
  return (
    <Section id="open-source" ariaLabelledBy="open-source-heading">
      <SectionHeader
        id="open-source-heading"
        eyebrow="Community"
        title="Featured Open Source"
        description="Production-minded foundations shared with the community — with commercial editions available through CyberInfoware."
      />
      <Stagger className="grid gap-5 md:grid-cols-2">
        {openSourceProjects.map((project) => (
          <StaggerItem key={project.id}>
            <OpenSourceCard project={project} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
