import { createMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata = createMetadata({
  title: "Cookie Policy",
  description: "Cookie policy for The Lumen Media website and analytics-ready tracking.",
  path: "/cookies"
});

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      description="Cookie and tracking placeholder for analytics-ready deployment."
      sections={[
        ["How cookies may be used", "Cookies may support core website functionality, analytics, embedded media, booking tools, and conversion measurement."],
        ["Analytics", "Analytics tools can be added later to understand traffic, content performance, and lead-generation paths."],
        ["Managing cookies", "Visitors can manage cookies using browser settings. A consent banner can be added when required by launch jurisdiction."]
      ]}
    />
  );
}
