import { defineField, defineType } from "sanity";

export const caseStudy = defineType({
  name: "caseStudy",
  title: "Case Study",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "category", type: "string" }),
    defineField({ name: "summary", type: "text", rows: 3 }),
    defineField({ name: "thumbnail", type: "image", options: { hotspot: true } }),
    defineField({ name: "videoUrl", title: "Video or embed URL", type: "url" }),
    defineField({ name: "metrics", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "challenge", type: "text", rows: 4 }),
    defineField({ name: "solution", type: "text", rows: 4 }),
    defineField({ name: "outcome", type: "text", rows: 4 }),
    defineField({ name: "seo", type: "seo" })
  ]
});
