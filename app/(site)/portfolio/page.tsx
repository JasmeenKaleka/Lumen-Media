import { PortfolioFilter } from "@/components/sections/portfolio-filter";
import { caseStudies } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/section";

export const metadata = createMetadata({
  title: "Portfolio and Case Studies",
  description: "Browse Lumen Media case studies, video showcases, growth metrics, and content results.",
  path: "/portfolio"
});

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-cloud py-20 sm:py-28">
        <div className="container max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">Portfolio</p>
          <h1 className="mt-4 text-5xl font-semibold text-ink sm:text-6xl">Video showcases, case studies, and growth proof.</h1>
          <p className="mt-6 text-xl leading-9 text-slate-600">
            Replace placeholders with uploaded Sanity thumbnails, optimized YouTube embeds, Drive links, before-after metrics, and client-specific category filters.
          </p>
        </div>
      </section>
      <Section>
        <div className="container">
          <PortfolioFilter items={caseStudies} />
        </div>
      </Section>
    </>
  );
}
