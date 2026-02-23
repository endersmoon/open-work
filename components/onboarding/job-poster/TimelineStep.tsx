"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { useJobPosterOnboarding } from "@/hooks/useOnboardingState";

export function TimelineStep() {
  const router = useRouter();
  const { read, update, advanceStep } = useJobPosterOnboarding();
  const data = read();

  const [date, setDate] = useState(data.timeline ?? "");
  const today = new Date().toISOString().split("T")[0];

  function handleSubmit() {
    update({ timeline: date || undefined, currentStep: "post" });
    advanceStep("timeline");
    router.push("/onboarding/job-poster/post");
  }

  function handleSkip() {
    update({ currentStep: "post" });
    advanceStep("timeline");
    router.push("/onboarding/job-poster/post");
  }

  return (
    <OnboardingForm onSubmit={handleSubmit} onSkip={handleSkip} skipLabel="Flexible / no rush">
      <div className="space-y-2">
        <Label htmlFor="start-date">Desired start date</Label>
        <Input
          id="start-date"
          type="date"
          min={today}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <p className="text-xs text-muted-foreground">When do you want work to begin?</p>
      </div>
    </OnboardingForm>
  );
}
