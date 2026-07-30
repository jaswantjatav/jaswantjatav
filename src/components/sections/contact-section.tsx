import { Globe, Mail } from "lucide-react";
import {
  GitHubIcon,
  LinkedInIcon,
} from "@/components/shared/brand-icons";
import { CtaLink } from "@/components/shared/cta-link";
import { Section, SectionHeader } from "@/components/shared/section";
import { FadeIn } from "@/components/shared/motion";
import { siteConfig, socialLinks } from "@/config/site";

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: Mail,
  globe: Globe,
} as const;

export function ContactSection() {
  return (
    <Section id="contact" ariaLabelledBy="contact-heading">
      <div className="surface-panel overflow-hidden p-8 sm:p-10 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <FadeIn>
            <SectionHeader
              id="contact-heading"
              eyebrow="Collaborate"
              title="Let's build something durable"
              description="Whether you need architecture guidance, a production SaaS foundation, or open-source collaboration — start a conversation through CyberInfoware or reach out directly."
            />
            <CtaLink href={siteConfig.company.url} external>
              Work With Me on CyberInfoware
            </CtaLink>
          </FadeIn>
          <FadeIn delay={0.08}>
            <ul className="space-y-3">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon];
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={
                        link.href.startsWith("mailto:") ? undefined : "_blank"
                      }
                      rel={
                        link.href.startsWith("mailto:")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/40 px-4 py-3 text-sm transition-colors hover:border-brand/40 hover:bg-background/70"
                    >
                      <Icon className="size-4 text-brand" aria-hidden />
                      <span className="font-medium">{link.label}</span>
                      <span className="ml-auto truncate text-xs text-muted-foreground">
                        {link.href.replace(/^mailto:/, "")}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
