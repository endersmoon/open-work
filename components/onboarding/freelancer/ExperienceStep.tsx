"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { useFreelancerOnboarding } from "@/hooks/useOnboardingState";
import { cn } from "@/lib/utils";

const LEVELS = [
  {
    value: "entry" as const,
    label: "Entry Level",
    description: "I'm relatively new to my field and building my experience",
  },
  {
    value: "intermediate" as const,
    label: "Intermediate",
    description: "I have a few years of experience and a solid portfolio",
  },
  {
    value: "expert" as const,
    label: "Expert",
    description: "I'm a senior-level professional with deep expertise",
  },
];

export function ExperienceStep() {
  const router = useRouter();
  const { read, update, advanceStep } = useFreelancerOnboarding();
  const data = read();

  const [level, setLevel] = useState(data.experienceLevel ?? null);
  const [error, setError] = useState<string>();

  function handleSubmit() {
    if (!level) { setError("Please select your experience level"); return; }
    update({ experienceLevel: level, currentStep: "rate" });
    advanceStep("experience");
    router.push("/onboarding/freelancer/rate");
  }

  return (
    <OnboardingForm onSubmit={handleSubmit} disabled={!level}>
      <div className="space-y-3">
        {LEVELS.map((l) => (
          <button
            key={l.value}
            type="button"
            onClick={() => { setLevel(l.value); setError(undefined); }}
            className={cn(
              "w-full text-left p-4 rounded-xl border transition-all",
              level === l.value
                ? "border-foreground bg-foreground/5"
                : "border-border hover:border-foreground/40"
            )}
          >
            <p className="font-medium text-foreground">{l.label}</p>
            <p className="text-sm text-muted-foreground mt-0.5">{l.description}</p>
          </button>
        ))}
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </OnboardingForm>
  );
}
