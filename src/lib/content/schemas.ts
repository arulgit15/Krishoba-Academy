import { z } from "zod";

export const SiteSettingsSchema = z.object({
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
  socials: z.object({
    youtubeUrl: z.string().url(),
    instagramUrl: z.string().url(),
    telegramUrl: z.string().url().optional(),
  }),
  differentiators: z.array(
    z.object({
      title: z.string().min(3),
      description: z.string().min(10),
      icon: z.enum(["book", "target", "users", "award", "clock", "compass"]),
    })
  ),
  faqs: z.array(
    z.object({
      question: z.string().min(5),
      answer: z.string().min(10),
    })
  ),
});

export const CourseSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(3),
  tamilTitle: z.string().optional(),
  category: z.enum(["TNPSC", "Uniformed Services", "Teaching & TET", "Foundation"]),
  shortSummary: z.string().min(15),
  targetAudience: z.string().min(10),
  subjects: z.array(z.string().min(2)).min(1),
  preparationApproach: z.array(z.string().min(5)).min(1),
  examPatternHighlights: z.array(z.string().min(3)).min(1),
  batchModes: z.array(z.string().min(2)).min(1),
  featured: z.boolean().default(false),
  isPlaceholder: z.boolean().default(false),
  faqs: z
    .array(
      z.object({
        question: z.string().min(5),
        answer: z.string().min(10),
      })
    )
    .default([]),
});

export const FacultySchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(2),
  role: z.string().min(2),
  subject: z.string().min(2),
  qualification: z.string().min(2),
  experience: z.string().min(2),
  bio: z.string().min(10),
  specialty: z.string().min(5),
  achievementsNote: z.string().optional(),
  photoUrl: z.string().min(1),
  photoAlt: z.string().min(5),
  order: z.number().int().default(99),
  featured: z.boolean().default(false),
  verified: z.boolean().default(false),
});

export const AchievementSchema = z.object({
  id: z.string().min(2),
  title: z.string().min(3),
  examName: z.string().min(3),
  year: z.string().min(4),
  studentOrMilestoneName: z.string().min(2),
  rankOrOutcome: z.string().min(2),
  story: z.string().min(10),
  category: z.enum(["Rank Holder", "Selection Milestone", "Academy Milestone"]),
  imageUrl: z.string().optional(),
  imageAlt: z.string().optional(),
  featured: z.boolean().default(false),
  verified: z.boolean().default(false),
});

export const TestimonialSchema = z.object({
  id: z.string().min(2),
  studentName: z.string().min(2),
  examOrBatch: z.string().min(2),
  quote: z.string().min(10),
  platform: z.enum(["youtube", "instagram"]),
  videoUrl: z.string().url(),
  youtubeId: z.string().optional(),
  thumbnailUrl: z.string().optional(),
  durationLabel: z.string().optional(),
  featured: z.boolean().default(false),
  verified: z.boolean().default(false),
});

export const JobUpdateSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(5),
  organization: z.string().min(2),
  category: z.enum([
    "TNPSC Group Services",
    "TNPSC Technical & Departmental",
    "TNUSRB Police & SI",
    "TRB / TET Teaching",
    "Other TN Govt",
  ]),
  publishedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  applicationDeadline: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  statusOverride: z.enum(["upcoming"]).optional(),
  vacancies: z.string().min(1),
  academySummary: z.string().min(15),
  eligibilitySummary: z.string().min(10),
  educationalQualification: z.string().min(5),
  ageCriteria: z.string().min(5),
  importantDates: z
    .array(
      z.object({
        label: z.string().min(2),
        date: z.string().min(2),
      })
    )
    .min(1),
  applicationFee: z.string().min(2),
  selectionProcess: z.array(z.string().min(3)).min(1),
  howToApply: z.array(z.string().min(5)).min(1),
  officialNotificationUrl: z.string().url(),
  officialApplyUrl: z.string().url(),
  sourceName: z.string().min(2),
  lastVerifiedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  isSamplePlaceholder: z.boolean().default(false),
});

export type SiteSettings = z.infer<typeof SiteSettingsSchema>;
export type CourseItem = z.infer<typeof CourseSchema>;
export type FacultyItem = z.infer<typeof FacultySchema>;
export type AchievementItem = z.infer<typeof AchievementSchema>;
export type TestimonialItem = z.infer<typeof TestimonialSchema>;
export type JobUpdateItem = z.infer<typeof JobUpdateSchema>;
