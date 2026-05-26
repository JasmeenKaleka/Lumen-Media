import type { MetadataRoute } from "next";
import { blogPosts, caseStudies, services } from "@/lib/content";
import { siteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/journey",
    "/services",
    "/portfolio",
    "/testimonials",
    "/blog",
    "/contact",
    "/help",
    "/privacy-policy",
    "/terms-and-conditions",
    "/disclaimer",
    "/cookies"
  ];

  const dynamicRoutes = [
    ...services.map((item) => `/services/${item.slug}`),
    ...caseStudies.map((item) => `/portfolio/${item.slug}`),
    ...blogPosts.map((item) => `/blog/${item.slug}`)
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7
  }));
}
