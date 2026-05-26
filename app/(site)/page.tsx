import { BlogHighlights, CtaBand, FaqPreview, PhotoShowcase, ProofSection, ServicesGrid, TestimonialsStrip } from "@/components/sections/marketing";
import { Hero } from "@/components/sections/hero";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "The Lumen Media | Premium Social Media Growth Agency",
  description:
    "A premium, SEO-ready social media management and video strategy website for The Lumen Media.",
  path: "/"
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <PhotoShowcase />
      <ServicesGrid />
      <ProofSection />
      <TestimonialsStrip />
      <CtaBand />
      <BlogHighlights />
      <FaqPreview />
    </>
  );
}
