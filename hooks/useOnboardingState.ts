"use client";

import { useCallback } from "react";
import {
  FreelancerDataSchema,
  JobPosterDataSchema,
  type FreelancerData,
  type JobPosterData,
  type OnboardingRole,
  FREELANCER_STEPS,
  JOB_POSTER_STEPS,
} from "@/lib/onboarding-schemas";

const KEYS = {
  role: "onboarding:role",
  freelancer: "onboarding:freelancer",
  jobPoster: "onboarding:job-poster",
} as const;

function safeRead<T>(key: string, schema: { safeParse: (d: unknown) => { success: boolean; data?: T } }): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const result = schema.safeParse(JSON.parse(raw));
    return result.success ? (result.data as T) : null;
  } catch {
    return null;
  }
}

function safeWrite(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or unavailable
  }
}

// --- Role ---

export function getStoredRole(): OnboardingRole | null {
  if (typeof window === "undefined") return null;
  const v = localStorage.getItem(KEYS.role);
  return v === "freelancer" || v === "job-poster" ? v : null;
}

export function setStoredRole(role: OnboardingRole) {
  safeWrite(KEYS.role, role);
}

// --- Freelancer ---

export function useFreelancerOnboarding() {
  const read = useCallback((): FreelancerData => {
    return safeRead<FreelancerData>(KEYS.freelancer, FreelancerDataSchema) ?? {};
  }, []);

  const update = useCallback((patch: Partial<FreelancerData>) => {
    const current = safeRead<FreelancerData>(KEYS.freelancer, FreelancerDataSchema) ?? {};
    safeWrite(KEYS.freelancer, { ...current, ...patch });
  }, []);

  const markComplete = useCallback(() => {
    const current = safeRead<FreelancerData>(KEYS.freelancer, FreelancerDataSchema) ?? {};
    safeWrite(KEYS.freelancer, { ...current, complete: true });
    document.cookie = "onboarding_complete=true; path=/; max-age=31536000";
  }, []);

  const skip = useCallback(() => {
    markComplete();
  }, [markComplete]);

  const getCurrentStep = useCallback((): string => {
    const data = safeRead<FreelancerData>(KEYS.freelancer, FreelancerDataSchema) ?? {};
    if (data.complete) return "done";
    return data.currentStep ?? FREELANCER_STEPS[0];
  }, []);

  const advanceStep = useCallback((currentStep: string) => {
    const idx = FREELANCER_STEPS.indexOf(currentStep as typeof FREELANCER_STEPS[number]);
    const next = idx >= 0 && idx < FREELANCER_STEPS.length - 1 ? FREELANCER_STEPS[idx + 1] : null;
    if (next) {
      update({ currentStep: next });
    }
    return next;
  }, [update]);

  return { read, update, markComplete, skip, getCurrentStep, advanceStep };
}

// --- Job Poster ---

export function useJobPosterOnboarding() {
  const read = useCallback((): JobPosterData => {
    return safeRead<JobPosterData>(KEYS.jobPoster, JobPosterDataSchema) ?? {};
  }, []);

  const update = useCallback((patch: Partial<JobPosterData>) => {
    const current = safeRead<JobPosterData>(KEYS.jobPoster, JobPosterDataSchema) ?? {};
    safeWrite(KEYS.jobPoster, { ...current, ...patch });
  }, []);

  const markComplete = useCallback(() => {
    const current = safeRead<JobPosterData>(KEYS.jobPoster, JobPosterDataSchema) ?? {};
    safeWrite(KEYS.jobPoster, { ...current, complete: true });
    document.cookie = "onboarding_complete=true; path=/; max-age=31536000";
  }, []);

  const skip = useCallback(() => {
    markComplete();
  }, [markComplete]);

  const getCurrentStep = useCallback((): string => {
    const data = safeRead<JobPosterData>(KEYS.jobPoster, JobPosterDataSchema) ?? {};
    if (data.complete) return "done";
    return data.currentStep ?? JOB_POSTER_STEPS[0];
  }, []);

  const advanceStep = useCallback((currentStep: string) => {
    const idx = JOB_POSTER_STEPS.indexOf(currentStep as typeof JOB_POSTER_STEPS[number]);
    const next = idx >= 0 && idx < JOB_POSTER_STEPS.length - 1 ? JOB_POSTER_STEPS[idx + 1] : null;
    if (next) {
      update({ currentStep: next });
    }
    return next;
  }, [update]);

  return { read, update, markComplete, skip, getCurrentStep, advanceStep };
}
