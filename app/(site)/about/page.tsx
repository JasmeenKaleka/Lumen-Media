import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { company } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";

export const metadata = createMetadata({
  title: "About Us",
  description: "Learn about The Lumen Media, our founder story, mission, vision, values, and social media growth philosophy.",
  path: "/about"
});

const values = ["Strategy before volume", "Retention-focused storytelling", "Clear communication", "Brand-safe execution", "Measured growth"];

export default function AboutPage() {
  return (
    <>
      <section className="bg-cloud py-20 sm:py-28">
        <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">About {company.shortName}</p>
            <h1 className="mt-4 text-5xl font-semibold tracking-normal text-ink sm:text-6xl">We turn videos into content, and content into clients.</h1>
            <p className="mt-6 text-xl leading-9 text-slate-600">
              {company.tagline} Our work combines premium editing, channel strategy, consistent publishing, and conversion-aware content systems.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact?intent=audit">Get a free audit</ButtonLink>
              <ButtonLink href="/services" variant="secondary">Explore services</ButtonLink>
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-line bg-white shadow-soft">
            <div className="relative aspect-[4/3]">
              <Image src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop" alt="The Lumen Media team and founder photo placeholder" fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="border-t-4 border-t-azure-500 p-7">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">Photo slot</p>
              <p className="mt-3 text-xl font-semibold leading-8 text-ink">
                Replace this with Amritpal, team, editing workspace, or behind-the-scenes brand production photos.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">Founder Story</p>
            <h2 className="mt-4 text-4xl font-semibold text-ink">{company.founder.name}</h2>
          </div>
          <div className="space-y-5 rounded-2xl border border-line bg-white p-8 text-lg leading-8 text-slate-600 shadow-sm">
            <p>{company.founder.story}</p>
            <p>{company.founder.belief}</p>
            <p>
              Lumen Media exists for brands, creators, and expert-led businesses that do not want to post blindly. The goal is to build an audience that engages, trusts, and buys.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-cloud">
        <div className="container">
          <SectionHeader eyebrow="Values" title="A premium operating standard for social growth." />
          <div className="grid gap-4 md:grid-cols-5">
            {values.map((value) => (
              <div key={value} className="rounded-2xl border border-line bg-white p-5 shadow-sm">
                <CheckCircle2 className="text-azure-600" size={20} />
                <p className="mt-4 font-semibold text-ink">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
