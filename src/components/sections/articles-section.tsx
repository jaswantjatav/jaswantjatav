import { ArticleCard } from "@/components/shared/article-card";
import { Section, SectionHeader } from "@/components/shared/section";
import { Stagger, StaggerItem } from "@/components/shared/motion";
import { articles } from "@/content/site-content";

export function ArticlesSection() {
  return (
    <Section id="articles" ariaLabelledBy="articles-heading">
      <SectionHeader
        id="articles-heading"
        eyebrow="Writing"
        title="Technical Articles"
        description="Notes on architecture, SaaS, and backend engineering — published on CyberInfoware and Medium."
      />
      <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <StaggerItem key={article.id}>
            <ArticleCard article={article} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
