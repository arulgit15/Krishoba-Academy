import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/content/repository";
import { getBaseDomain } from "@/lib/seo/schema";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const site = getSiteSettings();
  const baseUrl = getBaseDomain(site);

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
