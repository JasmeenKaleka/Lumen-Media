import { testimonials } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { CtaBand } from "@/components/sections/marketing";
import { Section, SectionHeader } from "@/components/ui/section";

export const metadata = createMetadata({
  title: "Testimonials",
  description: "Read client testimonials and social proof for Lumen Media's video editing, strategy, and growth services.",
  path: "/testimonials"
});

export default function TestimonialsPage() {
  return (
    <>
      <section className="bg-cloud py-20 sm:py-28">
        <div className="container max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">Testimonials</p>
          <h1 className="mt-4 text-5xl font-semibold text-ink sm:text-6xl">Real feedback from brands and creators.</h1>
          <p className="mt-6 text-xl leading-9 text-slate-600">
            Designed for written testimonials, video testimonials, platform screenshots, and trust indicators managed from Sanity.
          </p>
        </div>
      </section>
      <Section>
        <div className="container">
          <SectionHeader eyebrow="Client words" title="Proof that speaks in plain language." />
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.name} className="rounded-2xl border border-line bg-white p-6 shadow-sm">
                <p className="text-lg leading-8 text-slate-700">&ldquo;{item.quote}&rdquo;</p>
                <p className="mt-6 font-semibold text-ink">{item.name}</p>
                <p className="text-sm text-slate-500">{item.role}</p>
                <p className="mt-4 inline-flex rounded-full bg-azure-50 px-3 py-1 text-xs font-semibold text-azure-700">{item.result}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
