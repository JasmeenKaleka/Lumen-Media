import { createMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata = createMetadata({
  title: "Terms and Conditions",
  description: "Terms and conditions for The Lumen Media services, consultations, bookings, and website use.",
  path: "/terms-and-conditions"
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      description="Professional placeholder terms for review before production launch."
      sections={[
        ["Website use", "The website is provided for informational and service discovery purposes. Content may change as services, pricing, and offers evolve."],
        ["Bookings and payments", "Paid consultations, sample edits, and founder sessions are processed through Stripe. Specific deliverables should be confirmed before purchase."],
        ["Service outcomes", "Growth results depend on niche, offer, consistency, content quality, audience behavior, and platform changes. Past results do not guarantee future results."],
        ["Intellectual property", "Website content, frameworks, and creative materials belong to their respective owners unless otherwise agreed in writing."]
      ]}
    />
  );
}
