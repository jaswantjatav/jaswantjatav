/**
 * Central site configuration
 * ----------------------------------------------------------------------------
 * Update personal links, company URLs, and SEO defaults here.
 * Content for sections lives in src/content/*.ts
 */

export const siteConfig = {
  name: "Jaswant Singh Jatav",
  shortName: "Jaswant Jatav",
  title:
    "Jaswant Singh Jatav — Engineering Leader, Solution Architect & Founder",
  description:
    "Engineering leader and founder of CyberInfoware. 14+ years building scalable SaaS platforms, production-ready microservices, and cloud-native systems.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://jaswantjatav.github.io",
  locale: "en_US",
  /** Update: primary professional email */
  email: "contact@cyberinfoware.com",
  /** Update: GitHub profile */
  github: "https://github.com/jaswantjatav",
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "jaswantjatav",
  /** Update: LinkedIn profile URL */
  linkedin: "https://www.linkedin.com/in/jaswantjatav",
  /** CyberInfoware — commercial products & consulting */
  company: {
    name: "CyberInfoware",
    url: "https://www.cyberinfoware.com",
    tagline: "Premium software products & consulting",
  },
  ogImage: "/og-image.png",
  themeColor: {
    light: "#f8fafc",
    dark: "#070b14",
  },
} as const;

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Open Source", href: "#open-source" },
  { label: "Products", href: "#products" },
  { label: "Articles", href: "#articles" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export const socialLinks = [
  {
    label: "GitHub",
    href: siteConfig.github,
    icon: "github" as const,
  },
  {
    label: "LinkedIn",
    href: siteConfig.linkedin,
    icon: "linkedin" as const,
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    icon: "email" as const,
  },
  {
    label: "CyberInfoware",
    href: siteConfig.company.url,
    icon: "globe" as const,
  },
] as const;
