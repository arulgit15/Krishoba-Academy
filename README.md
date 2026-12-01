# Krishoba Academy — Official Website & Admin Portal

A static-first, light-editorial, SEO-focused educational website for **Krishoba Academy** (Tamil Nadu competitive exam coaching for TNPSC Group I, II, IIA, IV & VAO, TNUSRB SI/Police, and TNTET/TRB), built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **Zod**, and **Sveltia CMS** (`/admin/`), optimized for **Cloudflare Pages**.

---

## Architecture Overview

- **Public Website (`output: "export"`):** Static HTML/CSS/JS deployed globally on Cloudflare Pages CDN (`./out`). Zero runtime server overhead and zero origin bottlenecks during TNPSC notification traffic spikes.
- **Admin Management (`/admin/`):** Lightweight Git-backed **Sveltia CMS** (`public/admin/`) paired with Cloudflare Pages Functions (`functions/api/auth.ts`, `functions/api/callback.ts`) for GitHub OAuth. Every content update commits schema-validated JSON (`src/content/`) and triggers an automatic Cloudflare Pages rebuild.
- **Bilingual Support:** English + Tamil Unicode (`Source Serif 4`, `Plus Jakarta Sans`, `Noto Sans Tamil`).
- **Strict Light Theme:** Warm Ivory (`#FAF8F2`), Soft Paper (`#FFFDF8`), Warm Sand (`#F1E8D7`), Deep Navy (`#183153`), Academic Blue (`#2457A7`), Muted Saffron (`#E7A33E`), Soft Teal (`#6CABA1`).

---

## Local Development

### Prerequisites
- Node.js `>= 22` (verified on `v24.21.0`)
- npm `>= 10`

### Commands
```bash
npm install               # Install dependencies
npm run dev               # Start local Next.js dev server (Turbopack)
npm run validate:content  # Validate all src/content JSON files with Zod
npm run lint              # Run ESLint
npm run typecheck         # Run TypeScript strict type checking
npm run build             # Validate content + generate static export in ./out
npm run qa                # Audit ./out routes, links, SEO metadata, JSON-LD & security
```

Copy `.env.example` to `.env.local` if testing optional GA4 or Search Console variables locally.

---

## Pre-Launch Verification Checklist (`[VERIFY]` Items)

All unverified academy facts are intentionally tagged `[VERIFY]` or `verified: false` so zero information is fabricated. Before going live, update these via `/admin/` or `src/content/`:

1. **`src/content/site.json`:** Real WhatsApp number (`whatsappNumber` digits only, e.g. `919876543210`), `phoneDisplay`, `email`, `addressLine`, `districtState`, `officeHours`, `domain`, social links, and set `contactVerified: true`.
2. **`src/content/faculty/*.json`:** Real faculty names, qualifications, experience, biographies, and portraits (`verified: true`).
3. **`src/content/achievements/*.json`:** Confirmed student results, ranks, and consent photos (`verified: true`).
4. **`src/content/testimonials/*.json`:** Real YouTube video URLs/IDs and Instagram Reel URLs (`verified: true`).
5. **`src/content/jobs/*.json`:** Replace the two sample templates with active verified TNPSC / TNUSRB / TRB notifications (`isSamplePlaceholder: false`).
6. **`public/admin/config.yml`:** Set `backend.repo` to your actual `ORG_OR_USER/REPO_NAME`.

---

## Documentation Index

- **Cloudflare Deployment, DNS & Rollback:** [docs/CLOUDFLARE_DEPLOYMENT.md](docs/CLOUDFLARE_DEPLOYMENT.md)
- **Operations, Admin, SEO, GA4, Backup & Roadmap:** [docs/OPERATIONS_AND_PUBLISHING_GUIDE.md](docs/OPERATIONS_AND_PUBLISHING_GUIDE.md)
- **Analytics & Uptime Monitoring:** [docs/MONITORING_PLAN.md](docs/MONITORING_PLAN.md)
- **Performance & Scale Boundaries:** [docs/PERFORMANCE_AND_SCALE.md](docs/PERFORMANCE_AND_SCALE.md)
- **Persistent Phase Checklist:** [PROJECT_CHECKLIST.md](PROJECT_CHECKLIST.md)
