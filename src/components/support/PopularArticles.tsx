import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Star, Sparkles } from "lucide-react";
import { SUPPORT_ARTICLES, SupportArticle } from "@/data/supportArticles";

interface PopularArticlesProps {
  articles?: SupportArticle[];
  title?: string;
}

export function PopularArticles({
  articles = SUPPORT_ARTICLES.filter(a => a.isPopular),
  title = "Popular Support Articles"
}: PopularArticlesProps) {
  return (
    <div className="space-y-6 font-sans">
      <div className="text-center space-y-1">
        <h2 className="text-2xl sm:text-3xl font-medium text-[var(--ink)]">
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {articles.map(article => (
          <Link
            key={article.id}
            href={`/support/${article.categorySlug}/${article.slug}`}
            className="group p-5 rounded-3xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm hover:border-[var(--accent-green)] hover:shadow-md transition-colors duration-300 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-green)] text-[var(--toggle-active)] font-bold">
                  {article.categoryName}
                </span>
                <span className="text-[var(--text-muted)] flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {article.readTime}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-[var(--ink)] group-hover:text-[var(--accent-green)] transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] line-clamp-2 mt-1 leading-relaxed">
                  {article.description}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--ink)]/10 flex items-center justify-between text-xs font-mono text-[var(--ink)]">
              <span className="text-[11px] text-[var(--text-muted)]">Updated: {article.lastUpdated}</span>
              <span className="font-bold text-[var(--accent-green)] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Read Guide <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
