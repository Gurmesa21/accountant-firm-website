"use client";
import React, { useState } from "react";
import { ExternalLink } from "lucide-react";
import type { InsightItem } from "@/lib/site";

export function InsightsBrowser({ insights }: { insights: InsightItem[] }) {
  const categories = ["All", ...Array.from(new Set(insights.map((item) => item.category)))];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered =
    selectedCategory === "All"
      ? insights
      : insights.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Insight categories">
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                active
                  ? "bg-[#0B132B] text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:border-[#0F5247] hover:text-[#0F5247]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((article) => (
          <article
            key={article.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0F5247]">
                  {article.category}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-medium">
                  {article.dateLabel}
                </span>
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#0B132B] leading-snug">
                {article.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-500">Reference source:</span>
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#0F5247] hover:underline"
              >
                {article.sourceName}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
