"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { useFreelancerOnboarding } from "@/hooks/useOnboardingState";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "lt10" as const, label: "Less than 10 hrs/week", description: "Side projects and small gigs" },
  { value: "10-20" as const, label: "10–20 hrs/week", description: "Part-time commitment" },
  { value: "20-30" as const, label: "20–30 hrs/week", description: "More than part-time" },
  { value: "30plus" as const, label: "30+ hrs/week", description: "Full-time availability" },
];

export function AvailabilityStep() {
  const router = useRouter();
  const { read, update, advanceStep } = useFreelancerOnboarding();
  const data = read();

  const [availability, setAvailability] = useState(data.availability ?? null);
  const [error, setError] = useState<string>();

  function handleSubmit() {
    if (!availability) { setError("Please select your availability"); return; }
    update({ availability, currentStep: "photo" });
    advanceStep("availability");
    router.push("/onboarding/freelancer/photo");
  }

  return (
    <OnboardingForm onSubmit={handleSubmit} disabled={!availability}>
      <div className="space-y-3">
        {OPTIONS.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => { setAvailability(o.value); setError(undefined); }}
            className={cn(
              "w-full text-left p-4 rounded-xl border transition-all",
              availability === o.value
                ? "border-foreground bg-foreground/5"
                : "border-border hover:border-foreground/40"
            )}
          >
            <p className="font-medium text-foreground">{o.label}</p>
            <p className="text-sm text-muted-foreground mt-0.5">{o.description}</p>
          </button>
        ))}
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </OnboardingForm>
  );
}
