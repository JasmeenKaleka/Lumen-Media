import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "@/sanity/schemas";

const singletonActions = new Set(["homepage", "contactDetails"]);

export default defineConfig({
  name: "the-lumen-media",
  title: "The Lumen Media CMS",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "replace-me",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  basePath: "/studio",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.documentTypeListItem("homepage").title("Homepage"),
            S.documentTypeListItem("service").title("Services"),
            S.documentTypeListItem("caseStudy").title("Portfolio / Case Studies"),
            S.documentTypeListItem("blogPost").title("Blog Posts"),
            S.documentTypeListItem("testimonial").title("Testimonials"),
            S.documentTypeListItem("teamMember").title("Team Members"),
            S.documentTypeListItem("faq").title("FAQs"),
            S.documentTypeListItem("contactDetails").title("Contact Details"),
            S.divider(),
            S.documentTypeListItem("author").title("Authors")
          ])
    }),
    visionTool()
  ],
  schema: {
    types: schemaTypes
  },
  document: {
    actions: (previous, context) =>
      singletonActions.has(context.schemaType)
        ? previous.filter((action) => action.action !== "duplicate")
        : previous
  }
});
