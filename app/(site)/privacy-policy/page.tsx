import { createMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for The Lumen Media website, forms, analytics, bookings, and CMS-powered content.",
  path: "/privacy-policy"
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="This placeholder policy should be reviewed by legal counsel before launch."
      sections={[
        ["Information we collect", "We may collect contact details, company information, project requirements, booking information, and payment status when you submit forms or purchase paid services."],
        ["How we use information", "We use information to respond to inquiries, deliver services, improve website performance, process bookings, and maintain client communication."],
        ["Third-party services", "The site may use Sanity, Stripe, Vercel, analytics tools, embedded media providers, and scheduling platforms."],
        ["Your choices", "You can request updates or deletion of personal information where applicable by contacting the business email listed on this site."]
      ]}
    />
  );
}
