# Krishoba Academy — Analytics & Monitoring Plan

## 1. Privacy-Safe Analytics (GA4 + Cloudflare Web Analytics)
- **GA4 Integration:** Activated only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` (`G-XXXXXXXXXX`) is configured in Cloudflare Pages environment variables.
- **Script Loading:** Loaded via `next/script` with `strategy="afterInteractive"` so initial render (LCP/FCP) is unaffected.
- **Zero PII Policy:** `anonymize_ip: true`, Google Signals & Ad Personalization disabled. Custom events (`whatsapp_cta_click`, `phone_click`, `course_view`, `job_view`, `job_official_apply_click`, `testimonial_video_play`, `external_link_click`) record only non-identifying context slugs/categories.
- **Zero-Cookie Alternative:** Enable **Cloudflare Web Analytics** (free tier) in the Cloudflare dashboard for lightweight edge traffic metrics.

## 2. Core Web Vitals & Performance Monitoring (Free Tier)
- **Cloudflare Web Analytics / RUM:** Real-user LCP, INP, and CLS metrics at zero cost.
- **Google PageSpeed Insights & Lighthouse:** Run post-deploy checks on `/`, `/courses/`, and `/jobs/` (mobile & desktop presets).

## 3. Search Indexing & Broken Link Monitoring (Free Tier)
- **Google Search Console:** Submit `https://<domain>/sitemap.xml`; inspect Index Coverage, Core Web Vitals, and Mobile Usability weekly.
- **Bing Webmaster Tools:** Verify via `NEXT_PUBLIC_BING_SITE_VERIFICATION` and submit sitemap.
- **Broken Links:** Run link check during pre-launch QA and periodically verify official TNPSC/TNUSRB portal URLs when updating `/jobs/`.

## 4. Uptime & Deployment Alerts (Free Tier)
- **Uptime:** Configure UptimeRobot or Better Stack free tier monitor on `https://<domain>/` and `https://<domain>/jobs/` (5-minute interval, email alert).
- **Build & Deploy Failures:** Cloudflare Pages sends instant build failure notifications via email/GitHub commit checks; `prebuild` (`npm run validate:content`) halts broken JSON edits before publishing.
