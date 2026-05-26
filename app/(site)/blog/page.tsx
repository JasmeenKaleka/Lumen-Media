import { BlogIndex } from "@/components/sections/blog-index";
import { blogPosts } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/section";

export const metadata = createMetadata({
  title: "Blog",
  description: "SEO-focused guides on Instagram growth, YouTube strategy, reels, content systems, and social media management.",
  path: "/blog"
});

export default function BlogPage() {
  return (
    <>
      <section className="bg-cloud py-20 sm:py-28">
        <div className="container max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">Blog</p>
          <h1 className="mt-4 text-5xl font-semibold text-ink sm:text-6xl">Authority content for growth-focused brands.</h1>
          <p className="mt-6 text-xl leading-9 text-slate-600">
            A Sanity-ready editorial system with categories, tags, author support, rich text, recommended articles, search, and pagination foundations.
          </p>
        </div>
      </section>
      <Section>
        <div className="container">
          <BlogIndex posts={blogPosts} />
        </div>
      </Section>
    </>
  );
}
