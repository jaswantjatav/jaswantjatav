import { githubStatsFallback } from "@/content/site-content";
import type { GitHubStats } from "@/types/content";

/**
 * GitHub statistics data source
 * ----------------------------------------------------------------------------
 * Currently returns static fallback values for static export.
 * Later: replace with GitHub REST/GraphQL fetch at build time, e.g.
 *
 *   const res = await fetch(`https://api.github.com/users/${username}`);
 *
 * Keep this module as the single entry point so UI components stay unchanged.
 */
export async function getGitHubStats(): Promise<GitHubStats> {
  // Optional future hook: process.env.GITHUB_TOKEN + live API
  return githubStatsFallback;
}
