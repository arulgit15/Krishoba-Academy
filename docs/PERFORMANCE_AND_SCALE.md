# Krishoba Academy — Performance & Scale Architecture

## 1. Core Web Vitals Strategy
- **LCP (Largest Contentful Paint):**
  - All 24 routes are pre-rendered to static HTML (`output: "export"`) and served from Cloudflare's edge CDN.
  - Above-the-fold Hero uses typography, SVG icons, and CSS editorial grid/grain textures (zero blocking hero image downloads or JS hydration traps).
  - Fonts (`Source Serif 4`, `Plus Jakarta Sans`, `Noto Sans Tamil`) are self-hosted by `next/font/google` with `display: "swap"`.
- **INP (Interaction to Next Paint):**
  - 90%+ of components are React Server Components (`0 KB` component JS shipped).
  - Client interactivity (`'use client'`) is strictly scoped to mobile drawer, accordions, job/achievement/testimonial filters, click-to-load YouTube facade, and WhatsApp enquiry builder.
  - GA4 loads asynchronously (`strategy="afterInteractive"`) and only when configured.
- **CLS (Cumulative Layout Shift):**
  - Explicit `width` / `height` attributes and `aspect-*` wrappers on all image & video slots.
  - Progressive-enhancement `Reveal` never shifts layout or hides above-the-fold content before hydration.
- **Video Performance:**
  - `LiteYouTubeEmbed` renders only a lightweight poster + button initially; the `youtube-nocookie.com` iframe loads strictly on user click.
  - Instagram testimonials render native preview cards linking externally (zero third-party Instagram embed JS).

## 2. Platform Limits & Honest Scalability Boundaries
Deployed on **Cloudflare Pages** (Free Tier):
- **Static CDN Bandwidth:** Unlimited for static HTML, CSS, JS, and local images—absorbs traffic spikes on TNPSC notification release days without origin compute bottlenecks.
- **Build Quota:** 500 builds/month (1 concurrent build) on Free plan. Since builds only run on admin CMS saves or code pushes, typical weekly/daily TNPSC job updates stay well within quota.
- **File Limit:** Up to 20,000 files per deployment (currently <100 static output files).
- **OAuth Functions (`/api/auth`, `/api/callback`):** Only invoked when an admin signs into `/admin/`, consuming negligible Workers/Pages Functions requests against Cloudflare's 100,000 requests/day Free quota.
- **External Dependencies:** YouTube thumbnail CDN (`i.ytimg.com`) and unpkg (`@sveltia/cms` for `/admin/` only); public visitors never wait on `/admin/` scripts.
