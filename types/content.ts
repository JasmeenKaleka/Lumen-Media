export type CTA = { label: string; href: string; variant?: "primary" | "secondary" | "ghost" };
export type Service = {
  slug: string; title: string; eyebrow: string; summary: string; description: string;
  benefits: string[]; deliverables: string[]; process: string[]; faqs: { q: string; a: string }[];
  cta: CTA; priceNote: string; mediaImage: string;
};
export type CaseStudy = { slug: string; title: string; category: string; summary: string; metrics: string[]; videoUrl?: string; thumbnail: string };
export type BlogPost = { slug: string; title: string; excerpt: string; category: string; tags: string[]; date: string; readTime: string; author: string };
export type Testimonial = { name: string; role: string; quote: string; result: string };
