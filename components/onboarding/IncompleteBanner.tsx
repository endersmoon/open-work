"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import {
  getStoredRole,
  useFreelancerOnboarding,
  useJobPosterOnboarding,
} from "@/hooks/useOnboardingState";

const DISMISSED_KEY = "onboarding_banner_dismissed";

export function IncompleteBanner() {
  const [visible, setVisible] = useState(false);
  const [resumeUrl, setResumeUrl] = useState("/onboarding/role");
  const [label, setLabel] = useState("Complete your profile");
  const freelancer = useFreelancerOnboarding();
  const jobPoster = useJobPosterOnboarding();

  useEffect(() => {
    // Don't show if already dismissed
    if (localStorage.getItem(DISMISSED_KEY) === "true") return;

    // Don't show if onboarding_complete cookie is set
    const isComplete = document.cookie.includes("onboarding_complete=true");
    if (isComplete) return;

    const role = getStoredRole();
    if (!role) {
      setResumeUrl("/onboarding/role");
      setLabel("Set up your profile");
      setVisible(true);
      return;
    }

    if (role === "freelancer") {
      const step = freelancer.getCurrentStep();
      if (step !== "done") {
        setResumeUrl(`/onboarding/freelancer/${step}`);
        setLabel("Complete your profile");
        setVisible(true);
      }
    } else {
      const step = jobPoster.getCurrentStep();
      if (step !== "done") {
        setResumeUrl(`/onboarding/job-poster/${step}`);
        setLabel("Finish your setup");
        setVisible(true);
      }
    }
  }, [freelancer, jobPoster]);

  function dismiss() {
    localStorage.setItem(DISMISSED_KEY, "true");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="w-full bg-foreground text-background px-4 py-3 flex items-center justify-between gap-4">
      <p className="text-sm">
        Your profile isn&apos;t complete yet.{" "}
        <Link href={resumeUrl} className="underline underline-offset-2 font-medium hover:opacity-80 transition-opacity">
          {label} →
        </Link>
      </p>
      <button
        onClick={dismiss}
        aria-label="Dismiss"
        className="flex-shrink-0 hover:opacity-70 transition-opacity"
      >
        <X size={16} />
      </button>
    </div>
  );
}
