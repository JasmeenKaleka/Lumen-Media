import { createMetadata } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui/section";

export const metadata = createMetadata({
  title: "History and Journey",
  description: "The Lumen Media journey from early video editing experiments to a premium social media management and growth partner.",
  path: "/journey"
});

const milestones = [
  { year: "2017", title: "The learning years", text: "Founder Amritpal Singh began exploring video, YouTube, thumbnails, storytelling, and social platforms at age 15." },
  { year: "2020", title: "Professional editing begins", text: "A first professional short-form editing and thumbnail design role created the foundation for repeatable client work." },
  { year: "2024", title: "Retainer-driven growth", text: "Lumen Media expanded from editing projects into ongoing social media growth, content strategy, and managed publishing." },
  { year: "2026", title: "Scalable agency platform", text: "The brand evolves into a CMS-powered, SEO-first platform for service discovery, blogging, proof, bookings, and paid consultations." }
];

export default function JourneyPage() {
  return (
    <>
      <section className="bg-ink py-20 text-white sm:py-28">
        <div className="container max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-300">History</p>
          <h1 className="mt-4 text-5xl font-semibold sm:text-6xl">Built from hands-on content work, not theory.</h1>
          <p className="mt-6 text-xl leading-9 text-slate-300">
            This page is ready for richer milestones, client growth screenshots, achievements, press mentions, and internal company moments through Sanity.
          </p>
        </div>
      </section>
      <Section>
        <div className="container">
          <SectionHeader eyebrow="Timeline" title="The Lumen Media journey." />
          <div className="mx-auto max-w-4xl">
            {milestones.map((item) => (
              <div key={item.year} className="grid gap-5 border-l border-line pb-10 pl-6 last:pb-0 sm:grid-cols-[120px_1fr] sm:border-l-0 sm:pl-0">
                <p className="text-2xl font-semibold text-azure-600">{item.year}</p>
                <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
                  <h2 className="text-2xl font-semibold text-ink">{item.title}</h2>
                  <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
