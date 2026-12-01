# Krishoba Academy — Operations, Publishing & Maintenance Guide

## 1. Content & Admin Management Workflow (`/admin/`)

### Setting Up GitHub OAuth for Cloudflare Pages Admin
1. In GitHub → **Settings → Developer settings → OAuth Apps → New OAuth App**:
   - **Application name:** `Krishoba Academy CMS`
   - **Homepage URL:** `https://<your-domain>`
   - **Authorization callback URL:** `https://<your-domain>/api/callback`
2. Copy the **Client ID** and generate a **Client Secret**.
3. In **Cloudflare Pages → Settings → Environment Variables**, add `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` (encrypted secret) for Production (and Preview if desired).
4. Update `repo:` in `public/admin/config.yml` to `<your-github-username>/<repo-name>` and deploy.
5. Editors sign in at `https://<your-domain>/admin/` using a GitHub account added as a collaborator on the repository.
6. *Local editing shortcut:* Run `npm run dev`, open `http://localhost:3000/admin/` in Chrome/Edge, and use Sveltia CMS's **Work with Local Repository** option to edit `src/content/` files directly on disk.

---

## 2. How to Publish a TNPSC Job Update

1. Open `/admin/` → **TNPSC & Govt Job Updates** → **New Job Notification** (or create `src/content/jobs/<slug>.json`).
2. Fill in **Academy Summary** (concise student takeaway) separately from **Official Circular Parameters** (`organization`, `vacancies`, `educationalQualification`, `ageCriteria`, `applicationFee`, `importantDates`).
3. Always paste the exact **`officialNotificationUrl`** (PDF/circular page), **`officialApplyUrl`**, **`sourceName`** (e.g., `tnpsc.gov.in`), and **`lastVerifiedDate`** (`YYYY-MM-DD`).
4. Set `isSamplePlaceholder` to `false`.
5. Click **Publish**. Cloudflare Pages validates via `npm run validate:content` and rebuilds `/jobs/`, `/jobs/<slug>/`, `/`, and `/sitemap.xml` within ~60–90 seconds.
6. **Expired Notifications:** No manual deletion needed—once `applicationDeadline` passes, cards and detail pages automatically switch to **Application Closed** with an archive notice directing visitors to the official portal.

---

## 3. SEO Launch Checklist
- [ ] Set `NEXT_PUBLIC_SITE_URL` to your canonical HTTPS domain (e.g., `https://krishobaacademy.in`) in Cloudflare Pages and `site.json`.
- [ ] Verify `/robots.txt` allows `/` and disallows `/admin/` and `/api/`.
- [ ] Verify `/sitemap.xml` lists all public pages, courses, faculty, and job updates.
- [ ] Confirm no `[VERIFY]` or `verified: false` placeholder records remain visible on launch.
- [ ] Confirm `contactVerified: true` in `src/content/site.json` so `EducationalOrganization` schema includes verified address & phone.

---

## 4. Google Analytics 4 (GA4) Setup
1. Create a GA4 Property at `analytics.google.com` and create a **Web Data Stream** for your production domain.
2. Copy the Measurement ID (`G-XXXXXXXXXX`).
3. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX` in **Cloudflare Pages → Settings → Environment Variables** (Production only so preview traffic isn't mixed).
4. Trigger a fresh production deploy. Events (`whatsapp_cta_click`, `phone_click`, `course_view`, `job_view`, `job_official_apply_click`, `testimonial_video_play`) will appear in **GA4 → Reports → Realtime**.

---

## 5. Google Search Console & Bing Webmaster Setup
1. Open **Google Search Console → Add property** (Domain or URL prefix).
2. Choose **HTML tag** verification, copy the `content` token, and set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Cloudflare Pages (or verify via Cloudflare DNS TXT record—recommended).
3. Redeploy and click **Verify**.
4. Open **Sitemaps** in Search Console and submit `sitemap.xml`.
5. Repeat with **Bing Webmaster Tools** (`NEXT_PUBLIC_BING_SITE_VERIFICATION`) and submit `sitemap.xml`.

---

## 6. Backup Strategy
- **Source & Content:** Git (GitHub) serves as the primary versioned history for all code and `src/content/` JSON records.
- **Media Assets:** Uploaded images in `public/images/uploads/` are committed into Git. Keep original high-resolution photographs backed up in an academy cloud drive (e.g., Google Drive).
- **Quarterly Export:** Tag production releases (`git tag v1.x`) and export a zipped repository snapshot periodically.

---

## 7. Maintenance Guide
- **Weekly:** Review `/jobs/` deadlines; archive or update expired notices and post new TNPSC/TNUSRB/TRB circulars.
- **Monthly:** Run `npm outdated` and `npm audit`; apply security patch updates on a test branch first (verified via Cloudflare Preview URL + GitHub Actions CI).
- **Quarterly:** Check Google Search Console for crawl errors, verify Core Web Vitals in PageSpeed Insights, and test WhatsApp/social links on mobile.

---

## 8. Future Feature Roadmap (Zero-Rewrite Expansion)
Because UI components depend solely on `src/lib/content/repository.ts`, future phases can be layered cleanly without rewriting the public website:
1. **Student Portal & Mock Test Engine:** Add `@opennextjs/cloudflare` + Cloudflare D1 (SQLite) + Cloudflare Access / Auth under `/portal/*` while keeping public pages static/cached.
2. **Batch Enrollment & Online Payments:** Add Razorpay / Cashfree Worker endpoints under `/api/payments/*` for test-series registration.
3. **Bilingual Full-Site Toggle (`EN` / `தமிழ்`):** Extend content schemas with parallel Tamil copy fields and Next.js `/ta/*` static routes.
4. **R2 Media Library:** Offload large study PDFs or photo galleries to Cloudflare R2 (zero egress fees).
