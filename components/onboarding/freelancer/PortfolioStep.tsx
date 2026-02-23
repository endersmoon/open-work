"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { useFreelancerOnboarding } from "@/hooks/useOnboardingState";

const MAX_URLS = 5;

function isValidUrl(url: string) {
  return url.startsWith("https://");
}

export function PortfolioStep() {
  const router = useRouter();
  const { read, update, advanceStep } = useFreelancerOnboarding();
  const data = read();

  const [urls, setUrls] = useState<string[]>(
    data.portfolioUrls?.length ? [...data.portfolioUrls, ...Array(MAX_URLS - data.portfolioUrls.length).fill("")] : Array(MAX_URLS).fill("")
  );
  const [errors, setErrors] = useState<(string | undefined)[]>(Array(MAX_URLS).fill(undefined));

  function setUrl(i: number, value: string) {
    setUrls((prev) => prev.map((u, idx) => (idx === i ? value : u)));
    setErrors((prev) => prev.map((e, idx) => (idx === i ? undefined : e)));
  }

  function handleSubmit() {
    const newErrors = urls.map((u) =>
      u.trim() && !isValidUrl(u.trim()) ? "Must start with https://" : undefined
    );
    if (newErrors.some(Boolean)) { setErrors(newErrors); return; }
    const filled = urls.map((u) => u.trim()).filter(Boolean);
    update({ portfolioUrls: filled, currentStep: "availability" });
    advanceStep("portfolio");
    router.push("/onboarding/freelancer/availability");
  }

  function handleSkip() {
    update({ currentStep: "availability" });
    advanceStep("portfolio");
    router.push("/onboarding/freelancer/availability");
  }

  return (
    <OnboardingForm onSubmit={handleSubmit} onSkip={handleSkip}>
      <div className="space-y-3">
        {urls.map((url, i) => (
          <div key={i} className="space-y-1">
            <Label htmlFor={`url-${i}`}>Work sample {i + 1}</Label>
            <Input
              id={`url-${i}`}
              type="url"
              placeholder="https://dribbble.com/yourwork"
              value={url}
              onChange={(e) => setUrl(i, e.target.value)}
            />
            {errors[i] && <p className="text-xs text-destructive">{errors[i]}</p>}
          </div>
        ))}
      </div>
    </OnboardingForm>
  );
}
