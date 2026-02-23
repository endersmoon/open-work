import { z } from "zod";

export const FreelancerDataSchema = z.object({
  headline: z.string().max(100).optional(),
  location: z.string().optional(),
  skills: z.array(z.string()).max(15).optional(),
  experienceLevel: z.enum(["entry", "intermediate", "expert"]).optional(),
  hourlyRate: z.number().positive().optional(),
  bio: z.string().max(5000).optional(),
  portfolioUrls: z.array(z.string().url()).max(5).optional(),
  availability: z
    .enum(["lt10", "10-20", "20-30", "30plus"])
    .optional(),
  photoUrl: z.string().optional(),
  complete: z.boolean().optional(),
  currentStep: z.string().optional(),
});

export const JobPosterDataSchema = z.object({
  companyName: z.string().max(100).optional(),
  companySize: z
    .enum(["1-10", "11-50", "51-200", "201-1000", "1000plus"])
    .optional(),
  industry: z.string().optional(),
  jobTitle: z.string().max(100).optional(),
  projectDescription: z.string().max(2000).optional(),
  engagementType: z.enum(["one-time", "ongoing"]).optional(),
  duration: z.string().optional(),
  startDate: z.string().optional(),
  skills: z.array(z.string()).max(15).optional(),
  budgetType: z.enum(["hourly", "fixed"]).optional(),
  budgetMin: z.number().positive().optional(),
  budgetMax: z.number().positive().optional(),
  budgetFixed: z.number().positive().optional(),
  timeline: z.string().optional(),
  complete: z.boolean().optional(),
  currentStep: z.string().optional(),
});

export type FreelancerData = z.infer<typeof FreelancerDataSchema>;
export type JobPosterData = z.infer<typeof JobPosterDataSchema>;
export type OnboardingRole = "freelancer" | "job-poster";

export const FREELANCER_STEPS = [
  "headline",
  "skills",
  "experience",
  "rate",
  "bio",
  "portfolio",
  "availability",
  "photo",
] as const;

export const JOB_POSTER_STEPS = [
  "company",
  "project",
  "engagement",
  "skills",
  "budget",
  "timeline",
  "post",
] as const;

export type FreelancerStep = (typeof FREELANCER_STEPS)[number];
export type JobPosterStep = (typeof JOB_POSTER_STEPS)[number];
