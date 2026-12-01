import fs from "node:fs";
import path from "node:path";
import { z } from "zod";

const CONTENT_DIR = path.resolve("src", "content");

const siteSchema = z.object({
  academyName: z.string().min(2),
  academyNameTamil: z.string().min(2),
  tagline: z.string().min(5),
  domain: z.string().url(),
  whatsappNumber: z.string().min(10),
  whatsappDefaultMessage: z.string().min(5),
  phoneDisplay: z.string().min(5),
  email: z.string().email(),
  addressLine: z.string().min(5),
  districtState: z.string().min(3),
  officeHours: z.string().min(3),
  contactVerified: z.boolean(),
});

const courseSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(3),
  category: z.enum(["TNPSC", "Uniformed Services", "Teaching & TET", "Foundation"]),
  shortSummary: z.string().min(15),
  subjects: z.array(z.string().min(2)).min(1),
});

const facultySchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(2),
  role: z.string().min(2),
  subject: z.string().min(2),
  photoUrl: z.string().min(1),
  photoAlt: z.string().min(5),
});

const achievementSchema = z.object({
  id: z.string().min(2),
  title: z.string().min(3),
  examName: z.string().min(3),
  year: z.string().min(4),
  category: z.enum(["Rank Holder", "Selection Milestone", "Academy Milestone"]),
});

const testimonialSchema = z.object({
  id: z.string().min(2),
  studentName: z.string().min(2),
  platform: z.enum(["youtube", "instagram"]),
  videoUrl: z.string().url(),
});

const jobSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(5),
  organization: z.string().min(2),
  publishedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  applicationDeadline: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  officialNotificationUrl: z.string().url(),
  officialApplyUrl: z.string().url(),
  lastVerifiedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

function validateFolder(folder, schema, uniqueKey) {
  const dir = path.join(CONTENT_DIR, folder);
  if (!fs.existsSync(dir)) {
    throw new Error(`Missing content folder: ${dir}`);
  }
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
  const seenKeys = new Set();

  for (const file of files) {
    const filePath = path.join(dir, file);
    const parsedJson = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const data = schema.parse(parsedJson);
    const keyVal = data[uniqueKey];
    if (seenKeys.has(keyVal)) {
      throw new Error(`Duplicate ${uniqueKey} "${keyVal}" in ${folder}/${file}`);
    }
    seenKeys.add(keyVal);
  }
  return files.length;
}

try {
  const siteRaw = JSON.parse(
    fs.readFileSync(path.join(CONTENT_DIR, "site.json"), "utf8")
  );
  siteSchema.parse(siteRaw);

  const counts = {
    courses: validateFolder("courses", courseSchema, "slug"),
    faculty: validateFolder("faculty", facultySchema, "slug"),
    achievements: validateFolder("achievements", achievementSchema, "id"),
    testimonials: validateFolder("testimonials", testimonialSchema, "id"),
    jobs: validateFolder("jobs", jobSchema, "slug"),
  };

  console.log("Content validation passed:", counts);
} catch (err) {
  console.error("Content validation failed:", err);
  process.exit(1);
}
