import { groq } from "next-sanity";

export const serviceSlugsQuery = groq`*[_type == "service" && defined(slug.current)][]{ "slug": slug.current }`;

export const servicesQuery = groq`*[_type == "service"] | order(title asc) {
  title,
  "slug": slug.current,
  eyebrow,
  summary,
  description,
  benefits,
  deliverables,
  process,
  priceNote,
  faqs,
  seo
}`;

export const caseStudiesQuery = groq`*[_type == "caseStudy"] | order(_updatedAt desc) {
  title,
  "slug": slug.current,
  category,
  summary,
  thumbnail,
  videoUrl,
  metrics,
  seo
}`;

export const blogPostsQuery = groq`*[_type == "blogPost"] | order(publishedAt desc) {
  title,
  "slug": slug.current,
  excerpt,
  category,
  tags,
  publishedAt,
  "author": author->name,
  coverImage,
  seo
}`;

export const testimonialsQuery = groq`*[_type == "testimonial"] | order(_createdAt desc) {
  name,
  role,
  quote,
  result,
  videoUrl,
  headshot
}`;
