import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") || "";

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${basePath}${normalized === "/" ? "" : normalized}`;
}

export function assetPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}

type PageSeoInput = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image = siteConfig.ogImage,
  noIndex = false,
}: PageSeoInput = {}): Metadata {
  const pageTitle = title
    ? `${title} | ${siteConfig.shortName}`
    : siteConfig.title;
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image);

  return {
    title: pageTitle,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      title: pageTitle,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [ogImage],
    },
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    keywords: [
      "Jaswant Jatav",
      "Solution Architect",
      "Engineering Leader",
      "NestJS",
      "Microservices",
      "SaaS",
      "Multi-Tenant",
      "Keycloak",
      "Azure AI",
      "CyberInfoware",
      "Open Source",
      "Cloud Native",
    ],
  };
}

export function personJsonLd() {
  return {
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    jobTitle: "Engineering Leader & Solution Architect",
    worksFor: {
      "@type": "Organization",
      name: siteConfig.company.name,
      url: siteConfig.company.url,
    },
    sameAs: [siteConfig.github, siteConfig.linkedin, siteConfig.company.url],
    knowsAbout: [
      "Microservices",
      "Microfrontends",
      "SaaS Platforms",
      "Multi-Tenant Architecture",
      "NestJS",
      "Keycloak",
      "AWS",
      "Azure",
      "Agentic AI",
      "Solution Architecture",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      "@type": "Person",
      name: siteConfig.name,
    },
  };
}

/** Single JSON-LD document — avoid top-level arrays (break some parsers). */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [personJsonLd(), websiteJsonLd()],
  };
}
