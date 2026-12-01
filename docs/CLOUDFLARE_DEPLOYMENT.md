# Krishoba Academy — Cloudflare Pages Deployment Guide

## 1. Architecture Choice & Compatibility
- **Selected Target:** **Cloudflare Pages** serving Next.js static export (`out/`) + **Cloudflare Pages Functions** (`functions/api/auth.ts`, `functions/api/callback.ts`) for `/admin/` GitHub OAuth.
- **Why Not `@cloudflare/next-on-pages`?** Superseded by Cloudflare; avoided intentionally.
- **Why Not `@opennextjs/cloudflare` (Workers) Yet?** The public site requires zero dynamic SSR or server database right now. Static HTML on Cloudflare Pages eliminates the Workers Free tier's 10 ms CPU time cap, provides unlimited CDN bandwidth, and offers 1-click rollbacks. If future Student Portal / LMS features require SSR + D1, migrate cleanly via `@opennextjs/cloudflare`.

## 2. Git-Based Deployment Setup (Cloudflare Dashboard)
1. Push this repository to GitHub.
2. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and configure:
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Node.js version:** Add `NODE_VERSION = 22` (or `24`) in Environment Variables.

## 3. Environment Variables
Set separately for **Production** and **Preview** environments in Cloudflare Pages:

| Variable | Scope | Visibility | Purpose |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Build-time | Public | Canonical URLs, `sitemap.xml`, `robots.txt` (e.g. `https://krishobaacademy.in`) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Build-time | Public | Optional GA4 Measurement ID (`G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Build-time | Public | Google Search Console verification token |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Build-time | Public | Bing Webmaster Tools verification token |
| `GITHUB_CLIENT_ID` | Runtime (Functions) | Secret/Env | GitHub OAuth App Client ID for `/admin/` |
| `GITHUB_CLIENT_SECRET` | Runtime (Functions) | **Secret** | GitHub OAuth App Client Secret (never prefix with `NEXT_PUBLIC_`) |

## 4. Custom Domain, DNS & HTTPS
1. In Cloudflare Pages → **Custom domains**, add your apex domain (`krishobaacademy.in`) and `www` (`www.krishobaacademy.in`).
2. Ensure Cloudflare DNS manages the zone with **Proxied (Orange Cloud)** enabled.
3. Under **SSL/TLS → Overview**, select **Full (strict)** and enable **Always Use HTTPS**.
4. Configure a Bulk Redirect or Redirect Rule (`www` → apex or apex → `www`) matching `NEXT_PUBLIC_SITE_URL` so search engines see one canonical host.

## 5. Preview Deployments & Rollback Strategy
- **Preview Deployments:** Every Pull Request or non-`main` branch automatically receives an isolated `*.pages.dev` preview URL.
- **Instant Rollback:** In Cloudflare Pages → **Deployments**, click `...` on any previous healthy build and choose **Rollback to this deployment** (takes effect globally within seconds).
- **Git Rollback:** `git revert <commit>` on `main` triggers a clean audited rebuild.
