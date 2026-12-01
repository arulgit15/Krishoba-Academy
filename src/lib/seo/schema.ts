import type { BreadcrumbItem } from "@/components/layout/Breadcrumbs";
import type {
  CourseItem,
  FacultyItem,
  JobUpdateItem,
  SiteSettings,
} from "@/lib/content/schemas";

export function getBaseDomain(site: SiteSettings): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const base = envUrl && /^https?:\/\//.test(envUrl) ? envUrl : site.domain;
  return base.replace(/\/$/, "");
}

export function buildEducationalOrganizationJsonLd(site: SiteSettings) {
  const baseUrl = getBaseDomain(site);
  const sameAs = [
    site.socials.youtubeUrl,
    site.socials.instagramUrl,
    ...(site.socials.telegramUrl ? [site.socials.telegramUrl] : []),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.academyName,
    alternateName: site.academyNameTamil,
    description: site.tagline,
    url: baseUrl,
    logo: `${baseUrl}/images/brand/krishoba-logo.jpg`,
    email: site.email,
    telephone: site.phoneDisplay,
    sameAs,
    ...(site.contactVerified
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: site.addressLine,
            addressRegion: site.districtState,
            addressCountry: "IN",
          },
        }
      : {}),
  };
}

export function buildWebSiteJsonLd(site: SiteSettings) {
  const baseUrl = getBaseDomain(site);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.academyName,
    url: baseUrl,
    inLanguage: ["en-IN", "ta-IN"],
  };
}

export function buildBreadcrumbJsonLd(
  site: SiteSettings,
  items: readonly BreadcrumbItem[],
  currentPath: string
) {
  const baseUrl = getBaseDomain(site);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: item.href
        ? `${baseUrl}${item.href}`
        : `${baseUrl}${currentPath}`,
    })),
  };
}

export function buildFaqJsonLd(
  faqs: ReadonlyArray<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildJobArticleJsonLd(site: SiteSettings, job: JobUpdateItem) {
  const baseUrl = getBaseDomain(site);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: job.title,
    description: job.academySummary,
    datePublished: job.publishedDate,
    dateModified: job.lastVerifiedDate,
    mainEntityOfPage: `${baseUrl}/jobs/${job.slug}/`,
    author: {
      "@type": "Organization",
      name: site.academyName,
    },
    publisher: {
      "@type": "Organization",
      name: site.academyName,
    },
  };
}

export function buildCourseJsonLd(site: SiteSettings, course: CourseItem) {
  const baseUrl = getBaseDomain(site);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.shortSummary,
    url: `${baseUrl}/courses/${course.slug}/`,
    provider: {
      "@type": "EducationalOrganization",
      name: site.academyName,
      sameAs: baseUrl,
    },
  };
}

export function buildFacultyPersonJsonLd(
  site: SiteSettings,
  member: FacultyItem
) {
  if (!member.verified) return null;
  const baseUrl = getBaseDomain(site);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.role,
    description: member.bio,
    url: `${baseUrl}/faculty/${member.slug}/`,
    worksFor: {
      "@type": "EducationalOrganization",
      name: site.academyName,
    },
  };
}
