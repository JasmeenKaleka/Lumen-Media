import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "quote", type: "text", rows: 5 }),
    defineField({ name: "result", type: "string" }),
    defineField({ name: "videoUrl", title: "Video testimonial URL", type: "url" }),
    defineField({ name: "headshot", type: "image", options: { hotspot: true } }),
    defineField({ name: "relatedService", type: "reference", to: [{ type: "service" }] })
  ]
});
