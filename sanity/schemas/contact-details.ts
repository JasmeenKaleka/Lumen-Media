import { defineField, defineType } from "sanity";

export const contactDetails = defineType({
  name: "contactDetails",
  title: "Contact Details",
  type: "document",
  fields: [
    defineField({ name: "email", type: "string" }),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "location", type: "string" }),
    defineField({ name: "calendlyUrl", type: "url" }),
    defineField({ name: "instagram", type: "url" }),
    defineField({ name: "youtube", type: "url" }),
    defineField({ name: "tiktok", type: "url" }),
    defineField({ name: "linkedin", type: "url" })
  ]
});
