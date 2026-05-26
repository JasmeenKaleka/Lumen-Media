/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.ytimg.com" }
    ]
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/blog.html", destination: "/blog", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/cookies.html", destination: "/cookies", permanent: true },
      { source: "/disclaimer.html", destination: "/disclaimer", permanent: true },
      { source: "/portfolio.html", destination: "/portfolio", permanent: true },
      { source: "/pricing.html", destination: "/services", permanent: true },
      { source: "/privacy-policy.html", destination: "/privacy-policy", permanent: true },
      { source: "/results.html", destination: "/portfolio", permanent: true },
      { source: "/services.html", destination: "/services", permanent: true },
      { source: "/terms-and-conditions.html", destination: "/terms-and-conditions", permanent: true },
      { source: "/testimonials.html", destination: "/testimonials", permanent: true },
      { source: "/instagram-growth-guide.html", destination: "/blog/instagram-growth-guide", permanent: true },
      { source: "/youtube-growth-guide.html", destination: "/blog/youtube-growth-guide", permanent: true },
      { source: "/reels-strategy.html", destination: "/blog/reels-strategy", permanent: true },
      { source: "/instagram-growth-services.html", destination: "/services/social-media-management", permanent: true },
      { source: "/video-editing-services.html", destination: "/services/video-editing", permanent: true },
      { source: "/content-creator-marketing.html", destination: "/services/content-strategy", permanent: true },
      { source: "/documentary-marketing.html", destination: "/services/video-editing", permanent: true },
      { source: "/educational-content-marketing.html", destination: "/services/content-strategy", permanent: true },
      { source: "/fitness-trainer-marketing.html", destination: "/services/social-media-management", permanent: true },
      { source: "/healthcare-marketing.html", destination: "/services/social-media-management", permanent: true },
      { source: "/immigration-marketing.html", destination: "/services/social-media-management", permanent: true },
      { source: "/podcast-marketing.html", destination: "/services/video-editing", permanent: true },
      { source: "/real-estate-marketing.html", destination: "/services/social-media-management", permanent: true }
    ];
  }
};
export default nextConfig;
