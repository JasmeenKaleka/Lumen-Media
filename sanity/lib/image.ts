import imageUrlBuilder from "@sanity/image-url";
import { sanityConfig } from "@/sanity/lib/client";

const builder = imageUrlBuilder(sanityConfig);

export function urlForImage(source: Parameters<typeof builder.image>[0]) {
  return builder.image(source).auto("format").fit("max");
}
