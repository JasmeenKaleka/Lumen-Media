import type { Metadata } from "next";
import { siteUrl } from "@/lib/utils";

type SeoInput = { title: string; description: string; path?: string; image?: string };

export function createMetadata({ title, description, path = "", image = "/og.png" }: SeoInput): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "The Lumen Media", images: [image], type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] }
  };
}

export function organizationSchema() {
  return { "@context": "https://schema.org", "@type": "Organization", name: "The Lumen Media", url: siteUrl, sameAs: [] };
}
