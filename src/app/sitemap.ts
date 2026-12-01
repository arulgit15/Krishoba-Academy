import type { MetadataRoute } from "next";
import {
  getAllCourses,
  getAllFaculty,
  getAllJobUpdates,
  getSiteSettings,
} from "@/lib/content/repository";
import { getBaseDomain } from "@/lib/seo/schema";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteSettings();
  const baseUrl = getBaseDomain(site);
  const now = new Date().toISOString();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/about/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/courses/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/faculty/`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/achievements/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/testimonials/`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/jobs/`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/contact/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/privacy-policy/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const courseRoutes: MetadataRoute.Sitemap = getAllCourses().map((course) => ({
    url: `${baseUrl}/courses/${course.slug}/`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const facultyRoutes: MetadataRoute.Sitemap = getAllFaculty().map((member) => ({
    url: `${baseUrl}/faculty/${member.slug}/`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const jobRoutes: MetadataRoute.Sitemap = getAllJobUpdates().map((job) => ({
    url: `${baseUrl}/jobs/${job.slug}/`,
    lastModified: job.lastVerifiedDate,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...courseRoutes, ...facultyRoutes, ...jobRoutes];
}
