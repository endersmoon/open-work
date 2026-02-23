"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { useFreelancerOnboarding } from "@/hooks/useOnboardingState";

export function HeadlineStep() {
  const router = useRouter();
  const { read, update, advanceStep } = useFreelancerOnboarding();
  const data = read();

  const [headline, setHeadline] = useState(data.headline ?? "");
  const [location, setLocation] = useState(data.location ?? "");
  const [errors, setErrors] = useState<{ headline?: string; location?: string }>({});

  function validate() {
    const e: typeof errors = {};
    if (!headline.trim()) e.headline = "Professional title is required";
    else if (headline.length > 100) e.headline = "Max 100 characters";
    if (!location.trim()) e.location = "Location is required";
    return e;
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    update({ headline: headline.trim(), location: location.trim(), currentStep: "skills" });
    advanceStep("headline");
    router.push("/onboarding/freelancer/skills");
  }

  return (
    <OnboardingForm onSubmit={handleSubmit}>
      <div className="space-y-1">
        <Label htmlFor="headline">Professional title</Label>
        <Input
          id="headline"
          placeholder="e.g. Full-Stack Developer, UI/UX Designer"
          value={headline}
          maxLength={100}
          onChange={(e) => { setHeadline(e.target.value); setErrors((p) => ({ ...p, headline: undefined })); }}
        />
        {errors.headline && <p className="text-xs text-destructive">{errors.headline}</p>}
      </div>
      <div className="space-y-1">
        <Label htmlFor="location">Location</Label>
        <Input
          id="location"
          placeholder="e.g. Bengaluru, India"
          value={location}
          onChange={(e) => { setLocation(e.target.value); setErrors((p) => ({ ...p, location: undefined })); }}
        />
        {errors.location && <p className="text-xs text-destructive">{errors.location}</p>}
      </div>
    </OnboardingForm>
  );
}
