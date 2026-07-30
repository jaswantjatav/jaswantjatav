import { Quote } from "lucide-react";
import { Section, SectionHeader } from "@/components/shared/section";
import { Stagger, StaggerItem } from "@/components/shared/motion";
import { testimonials } from "@/content/site-content";

export function TestimonialsSection() {
  return (
    <Section id="testimonials" ariaLabelledBy="testimonials-heading">
      <SectionHeader
        id="testimonials-heading"
        eyebrow="Feedback"
        title="Testimonials"
        description="Placeholder quotes — replace with client and colleague testimonials when ready."
      />
      <Stagger className="grid gap-5 md:grid-cols-3">
        {testimonials.map((item) => (
          <StaggerItem key={item.id}>
            <figure className="flex h-full flex-col rounded-2xl border border-border/70 bg-card/40 p-6">
              <Quote
                className="size-5 text-brand/70"
                aria-hidden
              />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90 text-pretty">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-border/60 pt-4">
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.role}, {item.company}
                </p>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
