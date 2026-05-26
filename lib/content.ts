import type { BlogPost, CaseStudy, Service, Testimonial } from "@/types/content";

export const company = {
  name: "The Lumen Media",
  shortName: "Lumen Media",
  tagline:
    "Video-led social media growth for brands that need reach, trust, and qualified demand.",

  email: "hello@thelumenmedia.com",

  socials: ["Instagram", "YouTube", "TikTok", "LinkedIn"],

  links: {
    instagram: "https://www.instagram.com/lumenmediain",
    youtube: "https://youtube.com/@lumenmediain",
    tiktok: "https://www.tiktok.com/@lumenmediaedits",
  },

  founder: {
    name: "Amritpal Singh",

    story:
      "Amritpal began exploring video, YouTube, and digital storytelling at 15, took his first professional short-form editing and thumbnail design role in November 2020, and grew Lumen Media to help brands avoid years of trial-and-error.",

    belief:
      "Social media should not be a guessing game. The right strategy, polish, and consistency can turn talent into trust and trust into clients.",
  },
};

export const services: Service[] = [
  {
    slug: "social-media-management",
    title: "Social Media Management",
    eyebrow: "Operate",
    summary: "End-to-end publishing, optimization, and channel management for consistent growth.",
    description: "A complete operating system for brands that want social to run with discipline: content calendars, posting, engagement loops, reporting, and weekly optimization.",
    benefits: ["Consistent platform presence", "Stronger content-market fit", "Cleaner reporting rhythm", "More qualified inbound conversations"],
    deliverables: ["Monthly content calendar", "Instagram, TikTok, YouTube, Facebook, and Pinterest planning", "Posting and scheduling", "Comments, DMs, and community guidance", "Performance dashboard", "Monthly optimization notes"],
    process: ["Audit the current channel and audience", "Build the monthly content operating plan", "Publish and monitor platform response", "Refine hooks, formats, and posting cadence"],
    faqs: [{ q: "Can you manage multiple platforms?", a: "Yes. Instagram, YouTube, LinkedIn, and short-form distribution can be bundled by scope." }],
    cta: { label: "Plan my management system", href: "/contact" },
    priceNote: "Custom monthly retainers after audit.",
    mediaImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop"
  },
  {
    slug: "video-editing",
    title: "Video Editing Services",
    eyebrow: "Retain",
    summary: "Retention-focused reels, shorts, podcasts, and YouTube edits built for watch time.",
    description: "A premium editing pipeline for social-first video: sharper hooks, cleaner pacing, captions, effects, storytelling structure, and platform-ready exports.",
    benefits: ["Higher average watch time", "More polished brand perception", "Faster publishing velocity", "Thumbnail direction that earns clicks", "Repurposable content assets"],
    deliverables: ["Short-form edits for TikTok, Reels, and Shorts", "YouTube edits", "Captions and motion graphics", "Color grading and sound design", "Thumbnail direction", "Revision workflow"],
    process: ["Define reference style and audience", "Edit the first sample for direction", "Batch production with review cycles", "Track performance patterns for future edits"],
    faqs: [{ q: "Do you offer paid sample edits?", a: "Yes. Paid sample edits help validate style, pacing, and workflow before a retainer." }],
    cta: { label: "Book a paid sample edit", href: "/contact?intent=sample-edit" },
    priceNote: "Sample edits and monthly editing packs available.",
    mediaImage: "https://images.unsplash.com/photo-1574717025058-2f8737d2e2b7?q=80&w=1200&auto=format&fit=crop"
  },
  {
    slug: "content-strategy",
    title: "Content Strategy",
    eyebrow: "Position",
    summary: "Platform-specific content systems that turn expertise into repeatable growth.",
    description: "We map your offer, audience, authority topics, hooks, formats, and posting rhythm into a practical growth system your team can execute.",
    benefits: ["Clearer positioning", "Better content ideas", "Fewer random posts", "A repeatable roadmap for growth"],
    deliverables: ["Content pillars", "Hook library", "30-day roadmap", "Channel-specific format strategy", "Measurement plan"],
    process: ["Clarify offer and audience", "Analyze competitors and current assets", "Design the content system", "Review metrics and update the roadmap"],
    faqs: [{ q: "Is this useful before hiring for management?", a: "Yes. Strategy is often the best first step before production or management." }],
    cta: { label: "Book a strategy call", href: "/contact?intent=consultation" },
    priceNote: "One-time strategy intensives or ongoing advisory.",
    mediaImage: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=1200&auto=format&fit=crop"
  },
  {
    slug: "video-posting",
    title: "Video Posting",
    eyebrow: "Publish",
    summary: "Platform-ready publishing support so edited videos go live with the right timing, captions, tags, and format.",
    description: "A posting workflow for teams that have content assets but need disciplined execution across Instagram, TikTok, YouTube, Facebook, and Pinterest.",
    benefits: ["Cleaner publishing rhythm", "Less manual upload work", "Consistent captions and metadata", "Better timing and platform hygiene"],
    deliverables: ["Publishing calendar", "Caption and hashtag setup", "Platform-specific formatting", "Upload quality checks", "Posting status reports"],
    process: ["Collect approved content assets", "Prepare platform-specific copy", "Schedule or publish videos", "Monitor early performance signals"],
    faqs: [{ q: "Can you post content we already edited?", a: "Yes. Posting can be scoped separately from production when your team already has approved assets." }],
    cta: { label: "Build my posting workflow", href: "/contact?intent=posting" },
    priceNote: "Monthly posting support based on platform count and volume.",
    mediaImage: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=1200&auto=format&fit=crop"
  },
  {
    slug: "brand-growth-strategy",
    title: "Brand Growth Strategy",
    eyebrow: "Scale",
    summary: "A higher-level growth roadmap connecting positioning, social content, offers, proof, and conversion paths.",
    description: "For brands that need more than content ideas, this service aligns audience clarity, authority building, channel strategy, and lead-generation architecture.",
    benefits: ["Sharper market positioning", "Clear authority pillars", "Better offer-to-content alignment", "A roadmap your team can execute"],
    deliverables: ["Growth audit", "Positioning recommendations", "Authority content map", "Channel priorities", "90-day execution roadmap"],
    process: ["Review brand, offer, and current channels", "Identify growth bottlenecks", "Define authority and conversion themes", "Prioritize the 90-day plan"],
    faqs: [{ q: "Is this for established businesses?", a: "It works best for creators, founders, and service brands with an offer or audience already in motion." }],
    cta: { label: "Map my brand growth", href: "/contact?intent=brand-growth" },
    priceNote: "Strategy project pricing depends on depth, channels, and implementation support.",
    mediaImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
  },
  {
    slug: "content-consultation",
    title: "Content Consultation",
    eyebrow: "Advise",
    summary: "Focused advisory sessions for creators and teams that need clarity without a full management retainer.",
    description: "A practical consulting format for content audits, channel diagnosis, ideation, workflow planning, and creator mentorship.",
    benefits: ["Fast expert feedback", "Less wasted production effort", "Better content decisions", "Clear next actions after each session"],
    deliverables: ["Channel review", "Live diagnosis session", "Priority action list", "Content ideas and format recommendations"],
    process: ["Submit current content and goals", "Review channel and performance patterns", "Meet for focused consultation", "Leave with an action plan"],
    faqs: [{ q: "Can this be recurring?", a: "Yes. Consultation can be one-time or recurring depending on how much guidance your team needs." }],
    cta: { label: "Book content consultation", href: "/contact?intent=consultation" },
    priceNote: "Paid sessions available after inquiry and scope confirmation.",
    mediaImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop"
  },
  {
    slug: "paid-sample-edits",
    title: "Paid Sample Edits",
    eyebrow: "Validate",
    summary: "A low-risk paid sample edit to validate style, pacing, communication, and workflow before committing to a larger package.",
    description: "Send a raw clip and get a professional sample edit that demonstrates hooks, pacing, captions, sound, motion, and brand fit.",
    benefits: ["Validate creative direction", "Preview edit quality", "Test workflow before retainer", "Get a usable content asset"],
    deliverables: ["One sample edit", "Captions and pacing treatment", "Style direction notes", "Revision guidance"],
    process: ["Submit raw footage and references", "Confirm goal and platform", "Receive the sample edit", "Decide next package based on fit"],
    faqs: [{ q: "Is a sample edit free?", a: "No. Paid sample edits protect production time while giving you a professional preview before a larger commitment." }],
    cta: { label: "Pay for sample edit", href: "/contact?intent=sample-edit" },
    priceNote: "One-time sample edit pricing is confirmed after reviewing the footage and style reference.",
    mediaImage: "https://images.unsplash.com/photo-1616469829941-c7200edec809?q=80&w=1200&auto=format&fit=crop"
  },
  {
    slug: "founder-strategy-call",
    title: "Founder Strategy Call",
    eyebrow: "Decide",
    summary: "A paid senior consultation to diagnose growth blockers and identify next moves.",
    description: "A focused call for founders, creators, and service businesses who want a direct content diagnosis before committing to production or management.",
    benefits: ["Know what to fix first", "Get expert perspective quickly", "Avoid wasting content budget", "Leave with clear next steps"],
    deliverables: ["Pre-call intake review", "60-minute strategy session", "Priority action list", "Recommended service path"],
    process: ["Submit the intake form", "Share current channels and goals", "Meet with the founder strategist", "Receive next-step recommendations"],
    faqs: [{ q: "Is the call credited toward a project?", a: "It can be credited toward eligible retainers when booked within the stated window." }],
    cta: { label: "Reserve founder call", href: "/contact?intent=founder-call" },
    priceNote: "Paid consultation details are confirmed after the intake request.",
    mediaImage: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200&auto=format&fit=crop"
  }
];

export const caseStudies: CaseStudy[] = [
  { slug: "sixteen-million-views", title: "16M+ Views in 30 Days", category: "Short-form Growth", summary: "Hook-led video system improved reach and retention across short-form content.", metrics: ["16M+ views", "30-day sprint", "Retention-first editing"], thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop" },
  { slug: "youtube-monetization", title: "YouTube Monetization Sprint", category: "YouTube", summary: "Optimized publishing and watch-time strategy helped a channel reach monetization faster.", metrics: ["2-3 month path", "Watch-time strategy", "Long-form plus shorts"], thumbnail: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=1200&auto=format&fit=crop" },
  { slug: "instagram-100k", title: "Instagram Growth Toward 100K", category: "Instagram", summary: "Reels strategy, cadence, and engagement loops created compounding audience growth.", metrics: ["Reels engine", "Audience growth", "Consistent publishing"], thumbnail: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=1200&auto=format&fit=crop" }
];

export const testimonials: Testimonial[] = [
  { name: "Sarbjeet Singh", role: "Horizon Career Consultancy", quote: "After handing our social media to Lumen Media, we saw an 84% increase in consultation requests within 3 months. The strategy and editing turned Instagram and TikTok into lead magnets.", result: "84% increase in consultation requests" },
  { name: "Rohan Mehta", role: "Gaming Content Creator", quote: "Amritpal overhauled my thumbnails, pacing, and hooks. My videos now hit 10K+ views regularly, and the YouTube mentorship saved me years of trial-and-error.", result: "10K+ regular video views" },
  { name: "Dr. Arjun Kapoor", role: "Healthcare Influencer", quote: "The scripts simplified complex medical topics into engaging Reels without dumbing them down. My follower count tripled, and I became more visible in my niche.", result: "Follower count tripled" }
];

export const blogPosts: BlogPost[] = [
  { slug: "instagram-growth-guide", title: "Instagram Growth Guide for Service Brands", excerpt: "How to build a reels system that supports authority, reach, and lead generation.", category: "Instagram", tags: ["reels", "growth", "strategy"], date: "2026-05-01", readTime: "7 min", author: "Lumen Strategy Team" },
  { slug: "youtube-growth-guide", title: "YouTube Growth Guide for Expert-led Brands", excerpt: "A practical structure for combining long-form authority with short-form discovery.", category: "YouTube", tags: ["youtube", "watch time"], date: "2026-05-02", readTime: "8 min", author: "Lumen Strategy Team" },
  { slug: "reels-strategy", title: "A Reels Strategy That Does More Than Chase Views", excerpt: "How to connect hooks, authority content, and conversion intent in short-form video.", category: "Strategy", tags: ["reels", "conversion"], date: "2026-05-03", readTime: "6 min", author: "Lumen Strategy Team" }
];

export const faqs = [
  { q: "Can we edit all website content later?", a: "Yes. Services, blogs, testimonials, case studies, FAQs, contact details, and homepage sections are modeled for Sanity CMS." },
  { q: "Do you support paid consultations?", a: "Yes. Consultations, paid sample edits, and founder strategy sessions can be requested through the contact form." },
  { q: "Can this scale into more industries and landing pages?", a: "Yes. The service and blog architecture is dynamic, so new SEO pages can be added without rebuilding the system." }
];
