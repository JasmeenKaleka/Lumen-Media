import { defineField, defineType } from "sanity";

export const homepage = defineType({
  name: "homepage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", initialValue: "Homepage" }),
    defineField({ name: "heroHeadline", type: "string" }),
    defineField({ name: "heroSubheadline", type: "text", rows: 3 }),
    defineField({ name: "primaryCtaLabel", type: "string" }),
    defineField({ name: "primaryCtaHref", type: "string" }),
    defineField({ name: "secondaryCtaLabel", type: "string" }),
    defineField({ name: "secondaryCtaHref", type: "string" }),
    defineField({ name: "heroImage", title: "Hero image", type: "image", options: { hotspot: true } }),
    defineField({
      name: "photoShowcase",
      title: "Homepage photo showcase",
      type: "array",
      of: [{ type: "object", fields: [
        { name: "title", type: "string" },
        { name: "description", type: "text", rows: 2 },
        { name: "image", type: "image", options: { hotspot: true } }
      ] }]
    }),
    defineField({ name: "featuredServices", type: "array", of: [{ type: "reference", to: [{ type: "service" }] }] }),
    defineField({ name: "featuredCaseStudies", type: "array", of: [{ type: "reference", to: [{ type: "caseStudy" }] }] }),
    defineField({ name: "featuredTestimonials", type: "array", of: [{ type: "reference", to: [{ type: "testimonial" }] }] }),
    defineField({ name: "seo", type: "seo" })
  ]
});
