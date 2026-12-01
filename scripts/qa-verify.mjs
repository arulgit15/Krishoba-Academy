import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("out");

function walkHtmlFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

function resolveOutRoute(href) {
  const clean = href.split("#")[0].split("?")[0];
  if (!clean || clean === "/") {
    return path.join(OUT_DIR, "index.html");
  }
  const rel = clean.replace(/^\/+/, "");
  const direct = path.join(OUT_DIR, rel);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) {
    return direct;
  }
  const indexHtml = path.join(OUT_DIR, rel, "index.html");
  if (fs.existsSync(indexHtml)) {
    return indexHtml;
  }
  const htmlFile = path.join(OUT_DIR, `${rel.replace(/\/$/, "")}.html`);
  if (fs.existsSync(htmlFile)) {
    return htmlFile;
  }
  return null;
}

const errors = [];

// 1. Verify sitemap.xml URLs resolve to real static HTML files
const sitemapPath = path.join(OUT_DIR, "sitemap.xml");
if (!fs.existsSync(sitemapPath)) {
  errors.push("Missing out/sitemap.xml");
} else {
  const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
  const locs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  if (locs.length === 0) {
    errors.push("sitemap.xml contains 0 URLs");
  }
  for (const loc of locs) {
    const urlPath = new URL(loc).pathname;
    if (!resolveOutRoute(urlPath)) {
      errors.push(`Sitemap URL does not resolve in out/: ${urlPath}`);
    }
  }
  console.log(`Checked ${locs.length} sitemap URLs.`);
}

// 2. Verify robots.txt, _headers, _redirects
for (const requiredFile of ["robots.txt", "_headers", "_redirects", "404.html"]) {
  if (!fs.existsSync(path.join(OUT_DIR, requiredFile))) {
    errors.push(`Missing required export file: out/${requiredFile}`);
  }
}

// 3. Inspect all public HTML pages & admin HTML
const htmlFiles = walkHtmlFiles(OUT_DIR).filter(
  (file) => !file.includes(`${path.sep}_not-found${path.sep}`)
);

const seenTitles = new Map();

for (const file of htmlFiles) {
  const relPath = path.relative(OUT_DIR, file);
  const html = fs.readFileSync(file, "utf8");

  if (relPath === path.join("admin", "index.html")) {
    if (!/name="robots"\s+content="noindex,\s*nofollow"/i.test(html)) {
      errors.push("admin/index.html is missing noindex, nofollow meta tag");
    }
    continue;
  }

  // Title uniqueness & presence
  const titleMatch = html.match(/<title[^>]*>(.*?)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`${relPath}: missing or empty <title>`);
  } else if (relPath !== "404.html" && relPath !== path.join("404", "index.html")) {
    const titleText = titleMatch[1].trim();
    if (seenTitles.has(titleText)) {
      errors.push(
        `Duplicate <title> "${titleText}" in ${relPath} and ${seenTitles.get(titleText)}`
      );
    } else {
      seenTitles.set(titleText, relPath);
    }
  }

  if (relPath === "404.html" || relPath === path.join("404", "index.html")) {
    continue;
  }

  // Meta description & canonical
  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) {
    errors.push(`${relPath}: missing meta description`);
  }
  if (!/<link\s+rel="canonical"\s+href="https?:\/\/[^"]+"/i.test(html)) {
    errors.push(`${relPath}: missing canonical link`);
  }

  // Single H1 hierarchy check
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) {
    errors.push(`${relPath}: expected exactly 1 <h1>, found ${h1Count}`);
  }

  // Validate JSON-LD scripts
  for (const match of html.matchAll(
    /<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi
  )) {
    try {
      JSON.parse(match[1]);
    } catch (e) {
      errors.push(`${relPath}: invalid JSON-LD (${e.message})`);
    }
  }

  // Check zero eager iframes (YouTube must be click-to-load)
  if (/<iframe[\s>]/i.test(html)) {
    errors.push(`${relPath}: found eager <iframe> in initial static HTML`);
  }

  // Internal link resolution
  for (const linkMatch of html.matchAll(/<a\s+[^>]*href="(\/[^"]*)"/gi)) {
    const href = linkMatch[1];
    if (href.startsWith("/_next/") || href.startsWith("/images/")) continue;
    if (!resolveOutRoute(href)) {
      errors.push(`${relPath}: broken internal link "${href}"`);
    }
  }

  // External target="_blank" security check
  for (const blankMatch of html.matchAll(/<a\s+([^>]*target="_blank"[^>]*)>/gi)) {
    const attrs = blankMatch[1];
    if (!/rel="[^"]*noopener[^"]*noreferrer[^"]*"/i.test(attrs)) {
      errors.push(`${relPath}: target="_blank" missing rel="noopener noreferrer"`);
    }
  }
}

if (errors.length > 0) {
  console.error("QA Verification Failed:");
  for (const err of errors) {
    console.error(" -", err);
  }
  process.exit(1);
}

console.log(
  `QA Verification Passed across ${htmlFiles.length} HTML files (routes, links, SEO metadata, JSON-LD, zero eager iframes, and target=_blank security).`
);
