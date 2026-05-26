import Image from "next/image";
import { ArrowRight, BarChart3, PlayCircle, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function Hero() {
  return (
    <section className="overflow-hidden border-b border-line bg-white pt-16">
      <div className="container grid min-h-[calc(100vh-4rem)] items-center gap-12 pb-16 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <p className="mb-5 inline-flex rounded-full border border-azure-200 bg-azure-50 px-4 py-2 text-sm font-semibold text-azure-700">Social growth, content strategy, and premium video systems</p>
          <h1 className="max-w-4xl text-5xl font-semibold tracking-normal text-ink sm:text-7xl">Grow your brand with high-performing video content.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">The Lumen Media builds social media systems for brands, creators, and expert-led businesses that need reach, authority, and conversion-ready content.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><ButtonLink href="/contact?intent=audit">Get free audit <ArrowRight className="ml-2" size={16} /></ButtonLink><ButtonLink href="/portfolio" variant="secondary">View proof</ButtonLink></div>
          <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">{[["16M+", "views in 30 days", "bg-azure-50 text-azure-700"], ["100K", "Instagram growth path", "bg-emerald-50 text-emerald-700"], ["2-3 mo", "YouTube monetization sprint", "bg-amber-50 text-amber-700"]].map(([n,l,c]) => <div key={l} className={`rounded-2xl border border-line p-4 ${c}`}><p className="text-2xl font-semibold">{n}</p><p className="text-sm">{l}</p></div>)}</div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-lg overflow-hidden rounded-[2rem] bg-ink shadow-glow">
            <Image src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop" alt="Premium content strategy workspace" fill priority className="object-cover opacity-80" />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/20 bg-white/90 p-5 shadow-soft backdrop-blur">
              <div className="flex items-center gap-3"><PlayCircle className="text-azure-600" /><p className="font-semibold text-ink">Retention-first content engine</p></div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600"><span className="flex items-center gap-2"><BarChart3 size={16}/> Weekly analytics</span><span className="flex items-center gap-2"><ShieldCheck size={16}/> Brand-safe edits</span></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
