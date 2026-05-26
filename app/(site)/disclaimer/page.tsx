import { createMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata = createMetadata({
  title: "Disclaimer",
  description: "Disclaimer for The Lumen Media website, growth results, educational content, and service information.",
  path: "/disclaimer"
});

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      description="Use this page for transparent expectations around results and educational content."
      sections={[
        ["No guaranteed results", "Any views, follower growth, leads, revenue, or monetization examples are illustrative and depend on many external factors."],
        ["Educational content", "Blog posts and guides are for general education and should not be treated as legal, financial, medical, or platform policy advice."],
        ["External links", "The website may link to third-party platforms or embeds. We are not responsible for their content, uptime, or policies."]
      ]}
    />
  );
}
