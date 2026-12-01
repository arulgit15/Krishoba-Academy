import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/content/repository";
import { getBaseDomain } from "@/lib/seo/schema";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const site = getSiteSettings();
  const baseUrl = getBaseDomain(site);
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/|\/$/g, "")}/`;
  const canonicalUrl = `${baseUrl}${normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: site.academyName,
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
