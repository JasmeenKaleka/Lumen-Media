import type { Metadata, Viewport } from "next";
import "./globals.css";
import { organizationSchema } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.thelumenmedia.com"),
  title: {
    default: "The Lumen Media | Social Media Growth and Video Content Strategy",
    template: "%s | The Lumen Media"
  },
  description:
    "Premium social media management, video editing, and content strategy for brands that need reach, trust, and qualified demand."
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050608"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
      </body>
    </html>
  );
}
