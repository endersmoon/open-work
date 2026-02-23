"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { useJobPosterOnboarding } from "@/hooks/useOnboardingState";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "one-time" as const, label: "One-time project", description: "A defined project with a clear end date" },
  { value: "ongoing" as const, label: "Ongoing / recurring work", description: "Continuous collaboration over time" },
];

export function EngagementStep() {
  const router = useRouter();
  const { read, update, advanceStep } = useJobPosterOnboarding();
  const data = read();

  const [type, setType] = useState(data.engagementType ?? null);
  const [duration, setDuration] = useState(data.duration ?? "");
  const [startDate, setStartDate] = useState(data.startDate ?? "");
  const [error, setError] = useState<string>();

  const today = new Date().toISOString().split("T")[0];

  function handleSubmit() {
    if (!type) { setError("Please select an engagement type"); return; }
    update({ engagementType: type, duration: type === "one-time" ? duration : undefined, startDate: type === "ongoing" ? startDate : undefined, currentStep: "skills" });
    advanceStep("engagement");
    router.push("/onboarding/job-poster/skills");
  }

  return (
    <OnboardingForm onSubmit={handleSubmit} disabled={!type}>
      <div className="space-y-3">
        {OPTIONS.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => { setType(o.value); setError(undefined); }}
            className={cn(
              "w-full text-left p-4 rounded-xl border transition-all",
              type === o.value
                ? "border-foreground bg-foreground/5"
                : "border-border hover:border-foreground/40"
            )}
          >
            <p className="font-medium text-foreground">{o.label}</p>
            <p className="text-sm text-muted-foreground mt-0.5">{o.description}</p>
          </button>
        ))}
      </div>

      {type === "one-time" && (
        <div className="space-y-1">
          <Label htmlFor="duration">Estimated project length</Label>
          <Input
            id="duration"
            placeholder="e.g. 2 weeks, 1 month"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />
        </div>
      )}

      {type === "ongoing" && (
        <div className="space-y-1">
          <Label htmlFor="start-date">Start date</Label>
          <Input
            id="start-date"
            type="date"
            min={today}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
      )}

      {error && <p className="text-xs text-destructive">{error}</p>}
    </OnboardingForm>
  );
}
