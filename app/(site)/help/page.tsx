import { faqs, services } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";

export const metadata = createMetadata({
  title: "Help and Support",
  description: "FAQs, onboarding guidance, service explanations, and support paths for Lumen Media clients.",
  path: "/help"
});

export default function HelpPage() {
  return (
    <>
      <section className="bg-cloud py-20 sm:py-28">
        <div className="container max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">Help</p>
          <h1 className="mt-4 text-5xl font-semibold text-ink sm:text-6xl">Clear answers for clients before and after onboarding.</h1>
          <p className="mt-6 text-xl leading-9 text-slate-600">
            A support base for FAQs, onboarding steps, service explanations, troubleshooting, and editor-managed updates.
          </p>
        </div>
      </section>
      <Section>
        <div className="container grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-ink">Client onboarding</h2>
            <ol className="mt-5 grid gap-4 text-slate-600">
              {["Complete intake form", "Share channels and content assets", "Review audit and strategy path", "Approve production calendar", "Track weekly performance"].map((step, index) => (
                <li key={step} className="flex gap-3"><span className="font-semibold text-azure-700">{index + 1}.</span>{step}</li>
              ))}
            </ol>
            <ButtonLink href="/contact" className="mt-6">Ask support</ButtonLink>
          </aside>
          <div>
            <SectionHeader title="Frequently asked questions" />
            <div className="grid gap-4">
              {[...faqs, ...services.map((service) => ({ q: `How does ${service.title.toLowerCase()} work?`, a: service.summary }))].map((faq) => (
                <details key={faq.q} className="rounded-2xl border border-line bg-white p-5">
                  <summary className="cursor-pointer font-semibold text-ink">{faq.q}</summary>
                  <p className="mt-3 leading-7 text-slate-600">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
