"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RateInput } from "@/components/onboarding/RateInput";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { useFreelancerOnboarding } from "@/hooks/useOnboardingState";

export function RateStep() {
  const router = useRouter();
  const { read, update, advanceStep } = useFreelancerOnboarding();
  const data = read();

  const [rate, setRate] = useState(data.hourlyRate ? String(data.hourlyRate) : "");
  const [error, setError] = useState<string>();

  function handleSubmit() {
    if (rate) {
      const n = parseFloat(rate);
      if (isNaN(n) || n <= 0) { setError("Enter a valid positive rate"); return; }
      update({ hourlyRate: n, currentStep: "bio" });
    } else {
      update({ currentStep: "bio" });
    }
    advanceStep("rate");
    router.push("/onboarding/freelancer/bio");
  }

  function handleSkip() {
    update({ currentStep: "bio" });
    advanceStep("rate");
    router.push("/onboarding/freelancer/bio");
  }

  return (
    <OnboardingForm onSubmit={handleSubmit} onSkip={handleSkip}>
      <RateInput
        value={rate}
        onChange={(v) => { setRate(v); setError(undefined); }}
        experienceLevel={data.experienceLevel}
        error={error}
      />
    </OnboardingForm>
  );
}
