import { ExternalLink, GitFork, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CtaLink } from "@/components/shared/cta-link";
import type { OpenSourceProject } from "@/types/content";
import { cn } from "@/lib/utils";

type GitHubMetaProps = {
  stars: number;
  forks: number;
  language?: string;
  className?: string;
};

/** Reusable GitHub metadata row — wire to live API later via parent data. */
export function GitHubMeta({
  stars,
  forks,
  language,
  className,
}: GitHubMetaProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3 text-xs text-muted-foreground",
        className
      )}
    >
      {language ? (
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-brand" aria-hidden />
          {language}
        </span>
      ) : null}
      <span className="inline-flex items-center gap-1">
        <Star className="size-3.5" aria-hidden />
        <span>{stars.toLocaleString()}</span>
        <span className="sr-only">stars</span>
      </span>
      <span className="inline-flex items-center gap-1">
        <GitFork className="size-3.5" aria-hidden />
        <span>{forks.toLocaleString()}</span>
        <span className="sr-only">forks</span>
      </span>
    </div>
  );
}

type OpenSourceCardProps = {
  project: OpenSourceProject;
};

export function OpenSourceCard({ project }: OpenSourceCardProps) {
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-2xl border border-border/70 bg-card/40 p-6",
        project.featured && "border-brand/30 bg-card/60 ring-1 ring-brand/15"
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="font-display text-lg font-semibold tracking-tight">
          {project.name}
        </h3>
        <div className="flex flex-wrap gap-2">
          {project.featured ? (
            <Badge variant="secondary">Featured</Badge>
          ) : null}
          {project.comingSoon ? <Badge variant="outline">Coming soon</Badge> : null}
        </div>
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground text-pretty">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.topics.map((topic) => (
          <span
            key={topic}
            className="rounded-md bg-muted/80 px-2 py-0.5 text-[11px] text-muted-foreground"
          >
            {topic}
          </span>
        ))}
      </div>
      <GitHubMeta
        className="mt-5"
        stars={project.stars}
        forks={project.forks}
        language={project.language}
      />
      <div className="mt-6">
        <CtaLink
          href={project.repoUrl}
          external
          variant="outline"
          className="h-10 w-full sm:w-auto"
          aria-disabled={project.comingSoon || undefined}
        >
          View on GitHub
          <ExternalLink className="size-3.5" />
        </CtaLink>
      </div>
    </article>
  );
}
