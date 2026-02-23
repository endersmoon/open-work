"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { useFreelancerOnboarding } from "@/hooks/useOnboardingState";

const MIN = 50;
const MAX = 5000;

export function BioStep() {
  const router = useRouter();
  const { read, update, advanceStep } = useFreelancerOnboarding();
  const data = read();

  const [bio, setBio] = useState(data.bio ?? "");
  const [error, setError] = useState<string>();

  function handleSubmit() {
    if (bio.trim().length > 0 && bio.trim().length < MIN) {
      setError(`Minimum ${MIN} characters`);
      return;
    }
    update({ bio: bio.trim() || undefined, currentStep: "portfolio" });
    advanceStep("bio");
    router.push("/onboarding/freelancer/portfolio");
  }

  function handleSkip() {
    update({ currentStep: "portfolio" });
    advanceStep("bio");
    router.push("/onboarding/freelancer/portfolio");
  }

  return (
    <OnboardingForm onSubmit={handleSubmit} onSkip={handleSkip}>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="bio">Professional overview</Label>
          <span className={`text-xs ${bio.length > MAX ? "text-destructive" : "text-muted-foreground"}`}>
            {bio.length}/{MAX}
          </span>
        </div>
        <Textarea
          id="bio"
          placeholder="Tell clients about your background, expertise, and what makes you stand out…"
          value={bio}
          onChange={(e) => { setBio(e.target.value); setError(undefined); }}
          className="min-h-36 resize-none"
          maxLength={MAX}
        />
        {error && <p className="text-xs text-destructive">{error}</p>}
      </div>
    </OnboardingForm>
  );
}
