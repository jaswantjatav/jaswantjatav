import { AboutSection } from "@/components/sections/about-section";
import { ArchitectureSection } from "@/components/sections/architecture-section";
import { ArticlesSection } from "@/components/sections/articles-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { GitHubStatsSection } from "@/components/sections/github-stats-section";
import { HeroSection } from "@/components/sections/hero-section";
import { OpenSourceSection } from "@/components/sections/open-source-section";
import { ProductsSection } from "@/components/sections/products-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ExpertiseSection />
      <OpenSourceSection />
      <ProductsSection />
      <ServicesSection />
      <ArticlesSection />
      <ArchitectureSection />
      <TestimonialsSection />
      <GitHubStatsSection />
      <ContactSection />
    </>
  );
}
