import { Section } from "@/components/ui/section";

export function LegalPage({
  title,
  description,
  sections
}: {
  title: string;
  description: string;
  sections: [string, string][];
}) {
  return (
    <>
      <section className="bg-cloud py-20 sm:py-28">
        <div className="container max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">Legal</p>
          <h1 className="mt-4 text-5xl font-semibold text-ink sm:text-6xl">{title}</h1>
          <p className="mt-6 text-xl leading-9 text-slate-600">{description}</p>
        </div>
      </section>
      <Section>
        <div className="container max-w-3xl space-y-8">
          {sections.map(([heading, text]) => (
            <section key={heading}>
              <h2 className="text-2xl font-semibold text-ink">{heading}</h2>
              <p className="mt-3 leading-8 text-slate-600">{text}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
