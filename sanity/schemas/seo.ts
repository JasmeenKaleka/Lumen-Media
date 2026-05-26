import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({ name: "metaTitle", title: "Meta title", type: "string", validation: (Rule) => Rule.max(60) }),
    defineField({ name: "metaDescription", title: "Meta description", type: "text", rows: 3, validation: (Rule) => Rule.max(160) }),
    defineField({ name: "canonicalPath", title: "Canonical path", type: "string" }),
    defineField({ name: "ogImage", title: "Open Graph image", type: "image", options: { hotspot: true } }),
    defineField({ name: "noIndex", title: "No index", type: "boolean", initialValue: false })
  ]
});
