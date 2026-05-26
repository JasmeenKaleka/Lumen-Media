import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { caseStudies, faqs, services, testimonials, blogPosts } from "@/lib/content";
import { Section, SectionHeader } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

const cardAccents = [
  "border-t-4 border-t-azure-500",
  "border-t-4 border-t-cyan-400",
  "border-t-4 border-t-emerald-400",
  "border-t-4 border-t-amber-400",
  "border-t-4 border-t-sky-500",
  "border-t-4 border-t-rose-400",
  "border-t-4 border-t-violet-400",
  "border-t-4 border-t-lime-400"
];

const mediaTags = [
  { title: "Strategy rooms", text: "Founder-led planning, hooks, pillars, and channel direction.", image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1200&auto=format&fit=crop", color: "bg-azure-50 text-azure-700" },
  { title: "Editing systems", text: "Retention-first cuts, captions, sound, thumbnails, and revision flow.", image: "https://images.unsplash.com/photo-1574717025058-2f8737d2e2b7?q=80&w=1200&auto=format&fit=crop", color: "bg-emerald-50 text-emerald-700" },
  { title: "Growth proof", text: "Dashboards, analytics screenshots, before-after metrics, and client wins.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop", color: "bg-amber-50 text-amber-700" }
];

export function PhotoShowcase() {
  return (
    <Section className="bg-white pt-4 pb-16 sm:pt-8 sm:pb-20">
      <div className="container">
        <div className="mb-8 grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">Visual system</p>
            <h2 className="mt-3 text-3xl font-semibold text-ink sm:text-5xl">Add photos where they build trust.</h2>
          </div>
          <p className="text-lg leading-8 text-slate-600">
            Use real founder photos, editing desk shots, client work previews, analytics screenshots, and short video thumbnails. These placeholders mark the best slots.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {mediaTags.map((item) => (
            <div key={item.title} className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
              <div className="relative aspect-[16/11]">
                <Image src={item.image} alt={item.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="p-5">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.color}`}>{item.title}</span>
                <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function ServicesGrid({
  compact = false,
  showHeader = true
}: {
  compact?: boolean;
  showHeader?: boolean;
} = {}) {
  return <Section className={compact ? "bg-cloud pt-6 pb-16 sm:pt-8 sm:pb-20" : "bg-cloud"}><div className="container">{showHeader ? <SectionHeader eyebrow="Services" title="A complete growth system, built in modular parts." text="Start with strategy, production, management, or a paid diagnostic call. The architecture is flexible so the CMS can later power every service page." /> : null}<div className={compact ? "grid gap-4 md:grid-cols-2 xl:grid-cols-4" : "grid gap-5 md:grid-cols-2"}>{services.map((s, i) => <Reveal key={s.slug} delay={i * 0.04}><Link href={`/services/${s.slug}`} className={`${compact ? "group block h-full overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:border-azure-200 hover:shadow-soft" : "group block h-full overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:border-azure-200 hover:shadow-soft"} ${cardAccents[i % cardAccents.length]}`}><div className={compact ? "relative aspect-[16/9]" : "relative aspect-[18/8]"}><Image src={s.mediaImage} alt={`${s.title} visual placeholder`} fill sizes={compact ? "(min-width:1280px) 25vw, (min-width:768px) 50vw, 100vw" : "(min-width:768px) 50vw, 100vw"} className="object-cover transition duration-500 group-hover:scale-105" /></div><div className={compact ? "p-5" : "p-7"}><p className="text-xs font-semibold uppercase tracking-[0.16em] text-azure-600">{s.eyebrow}</p><h3 className={compact ? "mt-3 text-xl font-semibold text-ink" : "mt-4 text-2xl font-semibold text-ink"}>{s.title}</h3><p className={compact ? "mt-3 text-sm leading-6 text-slate-600" : "mt-3 leading-7 text-slate-600"}>{s.summary}</p><span className={compact ? "mt-5 inline-flex items-center text-sm font-semibold text-azure-700" : "mt-6 inline-flex items-center text-sm font-semibold text-azure-700"}>Explore service <ArrowRight className="ml-2 transition group-hover:translate-x-1" size={16}/></span></div></Link></Reveal>)}</div></div></Section>;
}

export function ProofSection() {
  return <Section><div className="container"><SectionHeader eyebrow="Proof" title="Built around outcomes, not vanity posting." text="Use real screenshots, channel links, and client metrics later through Sanity case studies." /><div className="grid gap-5 lg:grid-cols-3">{caseStudies.map((c) => <Link href={`/portfolio/${c.slug}`} key={c.slug} className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft"><div className="relative aspect-[16/10]"><Image src={c.thumbnail} alt={c.title} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" /></div><div className="p-6"><p className="text-sm font-semibold text-azure-700">{c.category}</p><h3 className="mt-2 text-xl font-semibold text-ink">{c.title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{c.summary}</p><div className="mt-5 flex flex-wrap gap-2">{c.metrics.map((m) => <span key={m} className="rounded-full bg-cloud px-3 py-1 text-xs font-medium text-slate-700">{m}</span>)}</div></div></Link>)}</div></div></Section>;
}

export function TestimonialsStrip() {
  return <Section className="bg-ink text-white"><div className="container"><SectionHeader eyebrow="Trust" title="Social proof that can grow with the CMS." text="Replace these placeholders with client reviews, video testimonials, and niche-specific outcomes." inverse /><div className="grid gap-5 md:grid-cols-3">{testimonials.map((t) => <div key={t.name} className="rounded-2xl border border-white/10 bg-white/[0.06] p-6"><p className="text-lg leading-8 text-white">&ldquo;{t.quote}&rdquo;</p><p className="mt-6 font-semibold">{t.name}</p><p className="text-sm text-slate-300">{t.role}</p><p className="mt-4 inline-flex rounded-full bg-azure-500/15 px-3 py-1 text-xs font-semibold text-azure-100">{t.result}</p></div>)}</div></div></Section>;
}

export function CtaBand() {
  return <Section className="bg-white"><div className="container"><div className="overflow-hidden rounded-[2rem] bg-ink text-white shadow-glow lg:grid lg:grid-cols-[1.1fr_0.9fr]"><div className="p-8 sm:p-12"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-300">Book the next step</p><h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-5xl">Choose a consultation, paid sample edit, or founder strategy call.</h2><div className="mt-8 flex flex-col gap-3 sm:flex-row"><ButtonLink href="/contact?intent=consultation" className="bg-white text-ink hover:bg-azure-50">Consultation</ButtonLink><ButtonLink href="/contact?intent=sample-edit" variant="secondary" className="border-white/20 bg-transparent text-white hover:bg-white hover:text-ink">Sample edit</ButtonLink></div></div><div className="relative min-h-72"><Image src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop" alt="Strategy call workspace" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover opacity-80" /></div></div></div></Section>;
}

export function BlogHighlights() {
  return <Section className="bg-cloud"><div className="container"><SectionHeader eyebrow="Authority" title="SEO-ready editorial engine." text="Categories, tags, authors, recommended articles, and pagination are ready for Sanity-backed publishing." /><div className="grid gap-5 md:grid-cols-3">{blogPosts.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft"><p className="text-sm font-semibold text-azure-700">{p.category}</p><h3 className="mt-3 text-xl font-semibold text-ink">{p.title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{p.excerpt}</p><p className="mt-6 text-xs font-medium text-slate-500">{p.readTime} by {p.author}</p></Link>)}</div></div></Section>;
}

export function FaqPreview() {
  return <Section><div className="container max-w-4xl"><SectionHeader eyebrow="FAQ" title="Clear answers before the sales call." /> <div className="grid gap-4">{faqs.map((f) => <details key={f.q} className="rounded-2xl border border-line bg-white p-5"><summary className="cursor-pointer font-semibold text-ink">{f.q}</summary><p className="mt-3 leading-7 text-slate-600">{f.a}</p></details>)}</div></div></Section>;
}

export function ServiceDetail({ service }: { service: (typeof services)[number] }) {
  return <><section className="bg-cloud py-20"><div className="container max-w-4xl"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">{service.eyebrow}</p><h1 className="mt-4 text-5xl font-semibold text-ink sm:text-6xl">{service.title}</h1><p className="mt-6 text-xl leading-9 text-slate-600">{service.description}</p><div className="mt-8 flex gap-3"><ButtonLink href={service.cta.href}>{service.cta.label}</ButtonLink><ButtonLink href="/portfolio" variant="secondary">View results</ButtonLink></div></div></section><Section><div className="container grid gap-8 lg:grid-cols-3"><Info title="Benefits" items={service.benefits}/><Info title="Deliverables" items={service.deliverables}/><Info title="Process" items={service.process}/></div></Section><Section className="bg-cloud"><div className="container max-w-4xl"><SectionHeader title="Pricing and FAQs" text={service.priceNote}/><div className="grid gap-4">{service.faqs.map((f) => <details key={f.q} className="rounded-2xl border border-line bg-white p-5"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-3 text-slate-600">{f.a}</p></details>)}</div></div></Section><TestimonialsStrip/><CtaBand/></>;
}
function Info({ title, items }: { title: string; items: string[] }) { return <div className="rounded-2xl border border-line bg-white p-6 shadow-sm"><h2 className="text-xl font-semibold text-ink">{title}</h2><ul className="mt-5 grid gap-3">{items.map((item) => <li className="flex gap-3 text-slate-600" key={item}><CheckCircle2 className="mt-0.5 shrink-0 text-azure-600" size={18}/>{item}</li>)}</ul></div>; }
