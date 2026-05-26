"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { BlogPost } from "@/types/content";

export function BlogIndex({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");

  const visiblePosts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return posts;
    return posts.filter((post) =>
      [post.title, post.excerpt, post.category, post.author, ...post.tags].join(" ").toLowerCase().includes(normalized)
    );
  }, [posts, query]);

  return (
    <div>
      <label htmlFor="blog-search" className="sr-only">Search articles</label>
      <input
        id="blog-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search strategy, reels, YouTube..."
        className="mb-8 w-full rounded-2xl border-line bg-white px-5 py-4 text-base shadow-sm focus:border-azure-400 focus:ring-azure-400"
      />
      {visiblePosts.length ? (
        <div className="grid gap-5 md:grid-cols-3">
          {visiblePosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
              <p className="text-sm font-semibold text-azure-700">{post.category}</p>
              <h2 className="mt-3 text-2xl font-semibold text-ink">{post.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{post.excerpt}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-cloud px-3 py-1 text-xs font-medium text-slate-600">{tag}</span>
                ))}
              </div>
              <p className="mt-6 text-xs font-medium text-slate-500">{post.date} · {post.readTime}</p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-line bg-white p-8 text-center text-slate-600">
          No articles match that search yet.
        </div>
      )}
    </div>
  );
}
