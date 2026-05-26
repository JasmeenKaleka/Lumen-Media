"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import type { CaseStudy } from "@/types/content";
import { cn } from "@/lib/utils";

export function PortfolioFilter({ items }: { items: CaseStudy[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(items.map((item) => item.category)))], [items]);
  const [activeCategory, setActiveCategory] = useState(categories[0] || "All");

  const visibleItems = useMemo(() => {
    if (activeCategory === "All") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="list" aria-label="Portfolio category filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition",
              activeCategory === category
                ? "border-ink bg-ink text-white shadow-soft"
                : "border-line bg-white text-slate-700 hover:border-azure-300 hover:text-azure-700"
            )}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      {visibleItems.length ? (
        <div className="grid gap-6 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <Link
              key={item.slug}
              href={`/portfolio/${item.slug}`}
              className="group overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  sizes="(min-width:1024px) 33vw, 100vw"
                  className="object-cover transition group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-sm font-semibold text-azure-700">{item.category}</p>
                <h2 className="mt-2 text-2xl font-semibold text-ink">{item.title}</h2>
                <p className="mt-3 leading-7 text-slate-600">{item.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.metrics.map((metric) => (
                    <span key={metric} className="rounded-full bg-cloud px-3 py-1 text-xs font-semibold text-slate-700">
                      {metric}
                    </span>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center text-sm font-semibold text-azure-700">
                  View case study <ArrowRight className="ml-2 transition group-hover:translate-x-1" size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-line bg-white p-8 text-center text-slate-600">
          No case studies are published in this category yet.
        </div>
      )}
    </div>
  );
}
