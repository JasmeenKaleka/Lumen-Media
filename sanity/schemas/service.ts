import { defineField, defineType } from "sanity";

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "eyebrow", type: "string" }),
    defineField({ name: "summary", type: "text", rows: 3 }),
    defineField({ name: "description", type: "text", rows: 5 }),
    defineField({ name: "mediaImage", title: "Service card image", type: "image", options: { hotspot: true } }),
    defineField({ name: "benefits", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "deliverables", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "process", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "priceNote", title: "Pricing note", type: "string" }),
    defineField({
      name: "faqs",
      type: "array",
      of: [{ type: "object", fields: [{ name: "q", type: "string" }, { name: "a", type: "text" }] }]
    }),
    defineField({ name: "relatedTestimonials", type: "array", of: [{ type: "reference", to: [{ type: "testimonial" }] }] }),
    defineField({ name: "seo", type: "seo" })
  ]
});
