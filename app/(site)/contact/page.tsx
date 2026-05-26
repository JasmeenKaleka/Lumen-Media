import { Mail, MapPin, MessageCircle } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { company } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui/section";

export const metadata = createMetadata({
  title: "Contact",
  description: "Contact The Lumen Media for social media management, video editing, content strategy, and founder strategy calls.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-cloud py-20 sm:py-28">
        <div className="container max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">Contact</p>
          <h1 className="mt-4 text-5xl font-semibold text-ink sm:text-6xl">Start with the right next step.</h1>
          <p className="mt-6 text-xl leading-9 text-slate-600">
            Send an inquiry, book a consultation, or reserve a founder call when you want to validate fit before a retainer.
          </p>
        </div>
      </section>
      <Section>
        <div className="container grid gap-8 lg:grid-cols-[1fr_0.85fr]">
          <form action="/thank-you" method="get" className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-ink">Name<input name="name" required className="rounded-xl border-line" /></label>
              <label className="grid gap-2 text-sm font-medium text-ink">Email<input name="email" type="email" required className="rounded-xl border-line" /></label>
              <label className="grid gap-2 text-sm font-medium text-ink sm:col-span-2">Company or channel<input name="company" className="rounded-xl border-line" /></label>
              <label className="grid gap-2 text-sm font-medium text-ink sm:col-span-2">What do you need?<textarea name="message" rows={6} required className="rounded-xl border-line" /></label>
            </div>
            <Button type="submit" className="mt-6">Send inquiry</Button>
          </form>
          <aside className="space-y-5">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-ink">Booking options</h2>
              <div className="mt-5 grid gap-3 text-sm leading-6 text-slate-600">
                <p>Use the inquiry form to request a consultation, sample edit, or founder strategy call.</p>
                <p>We will reply with availability, scope, and the next step that fits your project.</p>
              </div>
              <ButtonLink href={`mailto:${company.email}`} className="mt-5">
                Email the team
              </ButtonLink>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-ink">Contact details</h2>
              <div className="mt-5 grid gap-3 text-sm text-slate-600">
                <p className="flex items-center gap-3"><Mail size={18} className="text-azure-600" />{company.email}</p>
                <p className="flex items-center gap-3"><MapPin size={18} className="text-azure-600" />Remote-first, serving global clients</p>
                <p className="flex items-center gap-3"><MessageCircle size={18} className="text-azure-600" />Instagram, YouTube, TikTok, LinkedIn</p>
              </div>
            </div>
          </aside>
        </div>
      </Section>
      <Section className="bg-cloud">
        <div className="container">
          <SectionHeader eyebrow="Booking" title="Calendly or custom scheduling can live here." text="Add your Calendly URL to NEXT_PUBLIC_CALENDLY_URL or replace this block with a custom booking component." />
        </div>
      </Section>
    </>
  );
}
