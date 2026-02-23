"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SkillTagSelector } from "@/components/onboarding/SkillTagSelector";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { useFreelancerOnboarding } from "@/hooks/useOnboardingState";

export function SkillsStep() {
  const router = useRouter();
  const { read, update, advanceStep } = useFreelancerOnboarding();
  const data = read();

  const [skills, setSkills] = useState<string[]>(data.skills ?? []);
  const [error, setError] = useState<string>();

  function handleSubmit() {
    if (skills.length < 1) { setError("Select at least one skill"); return; }
    update({ skills, currentStep: "experience" });
    advanceStep("skills");
    router.push("/onboarding/freelancer/experience");
  }

  return (
    <OnboardingForm onSubmit={handleSubmit}>
      <SkillTagSelector
        selected={skills}
        onChange={(s) => { setSkills(s); setError(undefined); }}
        max={15}
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </OnboardingForm>
  );
}
