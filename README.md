# The Lumen Media Website

Premium Next.js App Router website for The Lumen Media: social media management, video editing, content strategy, case studies, blogging, Sanity CMS, and Stripe-paid bookings.

## Stack

- Next.js App Router, React, strict TypeScript
- Tailwind CSS with reusable component primitives
- Framer Motion for subtle scroll reveals
- Sanity CMS for editable services, blogs, testimonials, case studies, FAQs, team, homepage, and contact details
- Stripe Checkout for paid consultations, sample edits, and founder strategy calls
- Vercel-ready sitemap, robots, canonical metadata, Open Graph metadata, and structured data

## Project Structure

```txt
app/
  (site)/                 Public website routes
  api/checkout/           Stripe Checkout session route
  studio/[[...tool]]/     Embedded Sanity Studio
  sitemap.ts              Dynamic sitemap
  robots.ts               Robots config
components/
  layout/                 Header and footer
  sections/               Page and marketing sections
  ui/                     Reusable UI primitives
lib/                      Content fallbacks, SEO helpers, utilities
sanity/
  lib/                    Sanity client, queries, image builder
  schemas/                CMS document schemas
types/                    Shared TypeScript types
```

## Install

```bash
npm install
npm run dev
```

Useful commands:

```bash
npm run typecheck
npm run lint
npm run build
npm run studio
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill values:

```bash
NEXT_PUBLIC_SITE_URL=https://www.thelumenmedia.com
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-05-12
SANITY_API_READ_TOKEN=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_CONSULTATION_PRICE_ID=
STRIPE_SAMPLE_EDIT_PRICE_ID=
STRIPE_FOUNDER_CALL_PRICE_ID=
NEXT_PUBLIC_CALENDLY_URL=
```

## Sanity Setup

1. Create a Sanity project at `sanity.io/manage`.
2. Add the project ID and dataset to `.env.local`.
3. Run `npm run studio`.
4. Open `/studio` in the Next.js app.
5. Add content for services, case studies, testimonials, blog posts, team members, FAQs, homepage, and contact details.
6. Deploy the studio with `npm run deploy:studio` if you want a separate hosted Studio.

The app currently uses high-quality fallback content from `lib/content.ts`. When final content is ready, connect page data to the GROQ queries in `sanity/lib/queries.ts`.

## Stripe Setup

1. Create products in Stripe for consultation, paid sample edit, and founder strategy call.
2. Create one price for each product.
3. Add the price IDs to `.env.local`.
4. Add `STRIPE_SECRET_KEY`.
5. The checkout buttons on `/contact` call `app/api/checkout/route.ts`.
6. Add webhook handling later if you need fulfillment automation, email notifications, or CRM sync.

## Vercel Deployment

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Add all environment variables in Vercel Project Settings.
4. Set the framework preset to Next.js.
5. Deploy.
6. Confirm `/sitemap.xml`, `/robots.txt`, `/studio`, `/contact`, and Stripe checkout all work in production.

## Custom Domain

1. In Vercel, open Project Settings > Domains.
2. Add the custom domain, for example `thelumenmedia.com`.
3. Update DNS records at your domain registrar using Vercel's instructions.
4. Set `NEXT_PUBLIC_SITE_URL` to the final `https://` domain in Vercel.
5. Redeploy so canonical URLs, sitemap, Open Graph, and Stripe redirect URLs use the live domain.

## Content Notes

The placeholder copy is intentionally CMS-ready. Replace it with final brand assets, videos, testimonials, pricing, founder images, legal copy, and analytics screenshots before launch.

## Where To Add Photos

Use real photos in these priority areas:

1. Homepage hero: founder/team/content strategy workspace photo.
2. Homepage visual system strip: strategy room, editing desk, analytics/proof screenshots.
3. Service cards: one image per service showing the workflow or outcome.
4. About page: Amritpal Singh founder photo, team photo, or behind-the-scenes production photo.
5. Portfolio cards: actual thumbnails from client work, YouTube videos, reels, or analytics screenshots.
6. Case study pages: before/after screenshots, video embeds, client dashboards, and proof images.
7. Testimonials: client headshots or short video testimonial thumbnails.

For CMS-managed images, upload them in Sanity under `Homepage`, `Service`, `Case Study`, `Testimonial`, and `Team Member`. The current Unsplash images are placeholders only.
