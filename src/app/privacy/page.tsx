import type { Metadata } from "next";
import { CtaLink } from "@/components/shared/cta-link";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy",
  description: `Privacy information for ${siteConfig.name}'s personal developer website.`,
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <div className="container-narrow section-padding">
      <p className="text-sm font-medium text-brand">Legal</p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        Privacy
      </h1>
      <div className="mt-8 max-w-2xl space-y-5 text-muted-foreground leading-relaxed">
        <p>
          This personal website is a static site. It does not require accounts
          and does not intentionally collect personal information through forms
          on this domain.
        </p>
        <p>
          Optional analytics (Google Analytics, Microsoft Clarity) load only
          when configured via environment variables. Search Console verification
          may be present for indexing.
        </p>
        <p>
          External links to GitHub, LinkedIn, Medium, and{" "}
          <a
            href={siteConfig.company.url}
            className="text-foreground underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            CyberInfoware
          </a>{" "}
          are governed by those sites&apos; own privacy policies.
        </p>
        <p>
          For privacy questions related to CyberInfoware products or consulting,
          contact{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-foreground underline-offset-4 hover:underline"
          >
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
      <div className="mt-10">
        <CtaLink href="/" variant="outline">
          Back to home
        </CtaLink>
      </div>
    </div>
  );
}
