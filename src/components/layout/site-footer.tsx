import { Globe, Mail } from "lucide-react";
import {
  GitHubIcon,
  LinkedInIcon,
} from "@/components/shared/brand-icons";
import { navItems, siteConfig, socialLinks } from "@/config/site";

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: Mail,
  globe: Globe,
} as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/70 bg-surface/40">
      <div className="container-wide px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-lg font-semibold tracking-tight">
              {siteConfig.shortName}
            </p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground text-pretty">
              Engineering leadership, open source, and premium software from{" "}
              {siteConfig.company.name}.
            </p>
          </div>

          <div>
            <p className="text-sm font-medium">Navigate</p>
            <ul className="mt-4 space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium">Resources</p>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={siteConfig.company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  CyberInfoware
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="#open-source"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Open Source
                </a>
              </li>
              <li>
                <a
                  href="/privacy/"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Privacy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium">Connect</p>
            <ul className="mt-4 flex flex-wrap gap-2">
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
                      className="inline-flex size-10 items-center justify-center rounded-lg border border-border/80 text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
                      aria-label={link.label}
                    >
                      <Icon className="size-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border/60 pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Built with Next.js · Hosted on{" "}
            <a
              href="https://pages.github.com"
              className="underline-offset-4 hover:text-foreground hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Pages
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
