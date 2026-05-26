import Image from "next/image";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { CtaBand, TestimonialsStrip } from "@/components/sections/marketing";
import { Section, SectionHeader } from "@/components/ui/section";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const item = caseStudies.find((study) => study.slug === slug);
  if (!item) return {};
  return createMetadata({ title: item.title, description: item.summary, path: `/portfolio/${item.slug}` });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const item = caseStudies.find((study) => study.slug === slug);
  if (!item) notFound();

  return (
    <>
      <section className="bg-ink py-20 text-white sm:py-28">
        <div className="container max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-300">{item.category}</p>
          <h1 className="mt-4 text-5xl font-semibold sm:text-6xl">{item.title}</h1>
          <p className="mt-6 text-xl leading-9 text-slate-300">{item.summary}</p>
        </div>
      </section>
      <Section>
        <div className="container grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-line bg-cloud shadow-soft">
            <Image src={item.thumbnail} alt={item.title} fill sizes="(min-width:1024px) 66vw, 100vw" className="object-cover" />
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-ink">Growth snapshot</h2>
            <div className="mt-5 grid gap-3">
              {item.metrics.map((metric) => (
                <div key={metric} className="rounded-xl bg-cloud px-4 py-3 text-sm font-semibold text-slate-700">{metric}</div>
              ))}
            </div>
            <p className="mt-6 leading-7 text-slate-600">
              Add exact analytics screenshots, before-after channel data, embedded video, and client-approved quotes in Sanity.
            </p>
          </div>
        </div>
      </Section>
      <Section className="bg-cloud">
        <div className="container">
          <SectionHeader eyebrow="Method" title="What this case study page is ready to show." />
          <div className="grid gap-5 md:grid-cols-3">
            {["Content problem", "Creative solution", "Measured outcome"].map((title) => (
              <div key={title} className="rounded-2xl border border-line bg-white p-6">
                <h2 className="text-xl font-semibold text-ink">{title}</h2>
                <p className="mt-3 leading-7 text-slate-600">CMS-ready placeholder for project-specific narrative and proof.</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <TestimonialsStrip />
      <CtaBand />
    </>
  );
}
