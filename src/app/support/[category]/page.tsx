import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Clock, FileText, ChevronRight } from "lucide-react";
import { SUPPORT_CATEGORIES, getArticlesByCategory } from "@/data/supportArticles";
import { SupportSearch } from "@/components/support/SupportSearch";
import { SupportCTA } from "@/components/support/SupportCTA";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = SUPPORT_CATEGORIES.find(c => c.slug === categorySlug);
  if (!category) {
    return {
      title: "Category Not Found | WebRajya Support"
    };
  }

  return {
    title: `${category.name} Documentation | WebRajya Support`,
    description: category.description
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const category = SUPPORT_CATEGORIES.find(c => c.slug === categorySlug);

  if (!category) {
    notFound();
  }

  const articles = getArticlesByCategory(category.slug);

  return (
    <div className="w-full bg-[var(--bg-cream)] text-[var(--ink)] min-h-screen pt-28 pb-20 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
          <Link href="/support" className="hover:text-[var(--ink)] transition-colors">
            Support
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[var(--ink)] font-semibold">{category.name}</span>
        </div>

        {/* Category Header */}
        <div className="space-y-4">
          <Link
            href="/support"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent-green)] hover:text-[var(--ink)] transition-colors font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Support Categories
          </Link>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-medium text-[var(--ink)]">
              {category.name} Documentation &amp; Guides
            </h1>
            <p className="text-base text-[var(--text-muted)] max-w-2xl">
              {category.description}
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <SupportSearch />

        {/* Articles List */}
        <div className="space-y-6 pt-4">
          <h2 className="text-xl font-bold text-[var(--ink)] border-b border-[var(--ink)]/10 pb-3">
            Articles in {category.name} ({articles.length})
          </h2>

          {articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {articles.map(article => (
                <Link
                  key={article.id}
                  href={`/support/${category.slug}/${article.slug}`}
                  className="group p-6 rounded-3xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm hover:border-[var(--accent-green)] hover:shadow-md transition-colors space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
                      <span className="text-[var(--accent-green)] font-bold">Guide</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {article.readTime}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[var(--ink)] group-hover:text-[var(--accent-green)] transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2">
                      {article.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--ink)]/10 flex items-center justify-between text-xs font-mono text-[var(--ink)]">
                    <span className="text-[11px] text-[var(--text-muted)]">Updated: {article.lastUpdated}</span>
                    <span className="font-bold text-[var(--accent-green)] group-hover:translate-x-1 transition-transform">
                      Read Article →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center rounded-3xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 text-xs text-[var(--text-muted)]">
              No articles currently listed in this category.
            </div>
          )}
        </div>

        {/* Support CTA */}
        <SupportCTA />

      </div>
    </div>
  );
}
