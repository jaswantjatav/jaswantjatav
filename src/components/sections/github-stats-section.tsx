import { FolderGit2, GitCommitHorizontal, Star, Users } from "lucide-react";
import type { ComponentType } from "react";
import { Section, SectionHeader } from "@/components/shared/section";
import { Stagger, StaggerItem } from "@/components/shared/motion";
import { getGitHubStats } from "@/lib/github";
import type { GitHubStats } from "@/types/content";

type StatCardProps = {
  label: string;
  value: number;
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

function StatCard({ label, value, icon: Icon }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/40 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{label}</p>
        <Icon className="size-4 text-brand" aria-hidden />
      </div>
      <p className="mt-3 font-display text-3xl font-semibold tracking-tight tabular-nums">
        {value.toLocaleString()}
      </p>
    </div>
  );
}

type GitHubStatsSectionProps = {
  stats?: GitHubStats;
};

export async function GitHubStatsSection({ stats }: GitHubStatsSectionProps) {
  const data = stats ?? (await getGitHubStats());

  const items = [
    {
      label: "Repositories",
      value: data.repositories,
      icon: FolderGit2,
    },
    {
      label: "Stars",
      value: data.stars,
      icon: Star,
    },
    {
      label: "Followers",
      value: data.followers,
      icon: Users,
    },
    {
      label: "Contributions",
      value: data.contributions,
      icon: GitCommitHorizontal,
    },
  ];

  return (
    <Section id="github-stats" ariaLabelledBy="github-stats-heading">
      <SectionHeader
        id="github-stats-heading"
        eyebrow="GitHub"
        title="Open Source Activity"
        description="Snapshot metrics — data source is abstracted for a future live GitHub API connection."
      />
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <StaggerItem key={item.label}>
            <StatCard {...item} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
