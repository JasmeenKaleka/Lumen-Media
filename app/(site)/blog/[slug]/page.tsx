import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/section";
import { CtaBand } from "@/components/sections/marketing";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};
  return createMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}` });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  const recommended = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article>
        <section className="bg-cloud py-20 sm:py-28">
          <div className="container max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">{post.category}</p>
            <h1 className="mt-4 text-5xl font-semibold text-ink sm:text-6xl">{post.title}</h1>
            <p className="mt-6 text-xl leading-9 text-slate-600">{post.excerpt}</p>
            <p className="mt-6 text-sm font-medium text-slate-500">{post.date} · {post.readTime} · {post.author}</p>
          </div>
        </section>
        <Section>
          <div className="container max-w-3xl">
            <div className="prose prose-slate max-w-none prose-headings:text-ink prose-a:text-azure-700">
              <p>
                This article page is prepared for Sanity Portable Text. Add the full article body, embedded media, internal links, FAQs, and conversion CTAs from the CMS once content is ready.
              </p>
              <h2>What this guide will cover</h2>
              <ul>
                <li>Audience and offer clarity before content production.</li>
                <li>Platform-specific hooks, formats, and retention patterns.</li>
                <li>How to connect content to leads, not only reach.</li>
              </ul>
              <h2>Next step</h2>
              <p>
                Use this page as the SEO template for long-form guides, service-supporting articles, and future multilingual content.
              </p>
            </div>
          </div>
        </Section>
      </article>
      <Section className="bg-cloud">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-semibold text-ink">Recommended articles</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {recommended.map((item) => (
              <Link key={item.slug} href={`/blog/${item.slug}`} className="rounded-2xl border border-line bg-white p-6">
                <p className="text-sm font-semibold text-azure-700">{item.category}</p>
                <h3 className="mt-3 text-xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
