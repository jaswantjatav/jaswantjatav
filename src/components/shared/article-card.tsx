import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Article } from "@/types/content";
import { assetPath } from "@/lib/seo";
import { cn } from "@/lib/utils";

type ArticleCardProps = {
  article: Article;
  className?: string;
};

export function ArticleCard({ article, className }: ArticleCardProps) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/40",
        className
      )}
    >
      <a
        href={article.href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full flex-col focus-visible:outline-none"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-muted/40">
          <Image
            src={assetPath(article.coverImage)}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{article.category}</Badge>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3.5" aria-hidden />
              {article.readingTime}
            </span>
          </div>
          <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-balance group-hover:text-brand">
            {article.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground text-pretty">
            {article.summary}
          </p>
          <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground">
            Read on {article.source}
            <ArrowUpRight className="size-3.5 opacity-70" />
          </p>
        </div>
      </a>
    </article>
  );
}
