import React from "react";
import Link from "next/link";
import {
  FileText,
  Utensils,
  CreditCard,
  BarChart3,
  Settings,
  Printer,
  ArrowRight
} from "lucide-react";
import { SUPPORT_CATEGORIES, SupportCategory } from "@/data/supportArticles";

export function SupportCategories() {
  const iconMap: Record<string, React.ReactNode> = {
    FileText: <FileText className="w-5 h-5 text-[var(--accent-green)]" />,
    Utensils: <Utensils className="w-5 h-5 text-[var(--accent-green)]" />,
    CreditCard: <CreditCard className="w-5 h-5 text-[var(--accent-green)]" />,
    BarChart3: <BarChart3 className="w-5 h-5 text-[var(--accent-green)]" />,
    Settings: <Settings className="w-5 h-5 text-[var(--accent-green)]" />,
    Printer: <Printer className="w-5 h-5 text-[var(--accent-green)]" />
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="text-center space-y-1">
        <h2 className="text-2xl sm:text-3xl font-medium text-[var(--ink)]">
          Browse Support Categories
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
        {SUPPORT_CATEGORIES.map(cat => (
          <Link
            key={cat.slug}
            href={`/support/${cat.slug}`}
            className="group p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[var(--toggle-active)] border border-[var(--track-beige)] hover:border-[var(--ink)] transition-colors flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 flex items-center justify-center font-bold transition-transform">
                  {iconMap[cat.iconName]}
                </div>
                <span className="text-[10px] font-mono font-bold text-[var(--text-muted)] group-hover:text-[var(--accent-green)] transition-colors">
                  WebRajya Docs
                </span>
              </div>

              <div>
                <h3 className="text-sm sm:text-lg font-medium text-[var(--ink)] group-hover:text-[var(--accent-green)] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[11px] sm:text-xs text-[var(--text-muted)] leading-relaxed mt-1 sm:mt-1.5 line-clamp-2 sm:line-clamp-none">
                  {cat.description}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-[var(--ink)]/10 flex items-center justify-between text-xs font-mono text-[var(--ink)]">
              <span className="font-semibold group-hover:text-[var(--accent-green)] transition-colors">View Articles</span>
              <ArrowRight className="w-4 h-4 text-[var(--accent-green)] group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
