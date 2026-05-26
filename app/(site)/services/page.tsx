import { ServicesGrid, CtaBand } from "@/components/sections/marketing";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Services",
  description: "Explore social media management, video editing, content strategy, paid sample edits, and founder consultation services.",
  path: "/services"
});

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-line bg-cloud pt-14 pb-8 sm:pt-16 sm:pb-10">
        <div className="container max-w-4xl text-center">
          <div className="mx-auto mb-5 flex w-fit overflow-hidden rounded-full border border-line bg-white shadow-sm">
            <span className="h-2 w-12 bg-azure-500" />
            <span className="h-2 w-12 bg-emerald-400" />
            <span className="h-2 w-12 bg-amber-400" />
            <span className="h-2 w-12 bg-rose-400" />
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">Services</p>
          <h1 className="mt-4 text-4xl font-semibold text-ink sm:text-6xl">Social media growth services built for execution and outcomes.</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 sm:text-xl">
            Modular services for brands that need editing, strategy, management, posting systems, or senior paid consultation before scaling.
          </p>
        </div>
      </section>
      <ServicesGrid compact showHeader={false} />
      <CtaBand />
    </>
  );
}
