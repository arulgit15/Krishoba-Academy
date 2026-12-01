import fs from "node:fs";
import path from "node:path";
import type { z } from "zod";
import siteRaw from "@/content/site.json";
import {
  AchievementSchema,
  CourseSchema,
  FacultySchema,
  JobUpdateSchema,
  SiteSettingsSchema,
  TestimonialSchema,
  type AchievementItem,
  type CourseItem,
  type FacultyItem,
  type JobUpdateItem,
  type SiteSettings,
  type TestimonialItem,
} from "@/lib/content/schemas";

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");

function loadCollection<T>(folder: string, schema: z.ZodType<T>): T[] {
  const dirPath = path.join(CONTENT_ROOT, folder);
  if (!fs.existsSync(dirPath)) return [];

  const files = fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith(".json"))
    .sort();

  return files.map((file) => {
    const filePath = path.join(dirPath, file);
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as unknown;
    return schema.parse(raw);
  });
}

/**
 * Typed Content Repository (Phase 4 & Phase 13 abstraction).
 * Reads version-controlled per-item JSON files validated via Zod.
 * Swapping to D1 / headless CMS in future phases only requires updating this module.
 */
export function getSiteSettings(): SiteSettings {
  return SiteSettingsSchema.parse(siteRaw);
}

export function getAllCourses(): CourseItem[] {
  return loadCollection("courses", CourseSchema);
}

export function getFeaturedCourses(): CourseItem[] {
  return getAllCourses().filter((c) => c.featured);
}

export function getCourseBySlug(slug: string): CourseItem | undefined {
  return getAllCourses().find((c) => c.slug === slug);
}

export function getAllFaculty(): FacultyItem[] {
  return loadCollection("faculty", FacultySchema).sort(
    (a, b) => a.order - b.order
  );
}

export function getFeaturedFaculty(): FacultyItem[] {
  return getAllFaculty().filter((f) => f.featured);
}

export function getAllAchievements(): AchievementItem[] {
  return loadCollection("achievements", AchievementSchema);
}

export function getFeaturedAchievements(): AchievementItem[] {
  return getAllAchievements().filter((a) => a.featured);
}

export function getAllTestimonials(): TestimonialItem[] {
  return loadCollection("testimonials", TestimonialSchema);
}

export function getFeaturedTestimonials(): TestimonialItem[] {
  return getAllTestimonials().filter((t) => t.featured);
}

export function getAllJobUpdates(): JobUpdateItem[] {
  const items = loadCollection("jobs", JobUpdateSchema);
  return [...items].sort((a, b) =>
    b.publishedDate.localeCompare(a.publishedDate)
  );
}

export function getJobUpdateBySlug(slug: string): JobUpdateItem | undefined {
  return getAllJobUpdates().find((job) => job.slug === slug);
}

export function getRelatedJobUpdates(
  currentSlug: string,
  limit = 3
): JobUpdateItem[] {
  return getAllJobUpdates()
    .filter((job) => job.slug !== currentSlug)
    .slice(0, limit);
}
