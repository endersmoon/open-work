"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { useJobPosterOnboarding } from "@/hooks/useOnboardingState";
import { cn } from "@/lib/utils";

const TYPES = [
  { value: "hourly" as const, label: "Hourly rate", description: "Pay by the hour" },
  { value: "fixed" as const, label: "Fixed price", description: "One total amount for the project" },
];

export function BudgetStep() {
  const router = useRouter();
  const { read, update, advanceStep } = useJobPosterOnboarding();
  const data = read();

  const [type, setType] = useState(data.budgetType ?? null);
  const [min, setMin] = useState(data.budgetMin ? String(data.budgetMin) : "");
  const [max, setMax] = useState(data.budgetMax ? String(data.budgetMax) : "");
  const [fixed, setFixed] = useState(data.budgetFixed ? String(data.budgetFixed) : "");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!type) return e;
    if (type === "hourly") {
      if (min && (isNaN(Number(min)) || Number(min) <= 0)) e.min = "Enter a valid minimum";
      if (max && (isNaN(Number(max)) || Number(max) <= 0)) e.max = "Enter a valid maximum";
    } else {
      if (fixed && (isNaN(Number(fixed)) || Number(fixed) <= 0)) e.fixed = "Enter a valid budget";
    }
    return e;
  }

  function handleSubmit() {
    if (!type) return;
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    update({
      budgetType: type,
      budgetMin: type === "hourly" && min ? Number(min) : undefined,
      budgetMax: type === "hourly" && max ? Number(max) : undefined,
      budgetFixed: type === "fixed" && fixed ? Number(fixed) : undefined,
      currentStep: "timeline",
    });
    advanceStep("budget");
    router.push("/onboarding/job-poster/timeline");
  }

  function handleSkip() {
    update({ currentStep: "timeline" });
    advanceStep("budget");
    router.push("/onboarding/job-poster/timeline");
  }

  return (
    <OnboardingForm onSubmit={handleSubmit} onSkip={handleSkip} skipLabel="Not sure yet">
      <div className="space-y-3">
        {TYPES.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => { setType(t.value); setErrors({}); }}
            className={cn(
              "w-full text-left p-4 rounded-xl border transition-all",
              type === t.value
                ? "border-foreground bg-foreground/5"
                : "border-border hover:border-foreground/40"
            )}
          >
            <p className="font-medium text-foreground">{t.label}</p>
            <p className="text-sm text-muted-foreground mt-0.5">{t.description}</p>
          </button>
        ))}
      </div>

      {type === "hourly" && (
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label htmlFor="budget-min">Min (₹/hr)</Label>
            <Input id="budget-min" type="number" min={0} placeholder="0" value={min} onChange={(e) => setMin(e.target.value)} />
            {errors.min && <p className="text-xs text-destructive">{errors.min}</p>}
          </div>
          <div className="space-y-1">
            <Label htmlFor="budget-max">Max (₹/hr)</Label>
            <Input id="budget-max" type="number" min={0} placeholder="0" value={max} onChange={(e) => setMax(e.target.value)} />
            {errors.max && <p className="text-xs text-destructive">{errors.max}</p>}
          </div>
        </div>
      )}

      {type === "fixed" && (
        <div className="space-y-1">
          <Label htmlFor="budget-fixed">Total budget (₹)</Label>
          <Input id="budget-fixed" type="number" min={0} placeholder="0" value={fixed} onChange={(e) => setFixed(e.target.value)} />
          {errors.fixed && <p className="text-xs text-destructive">{errors.fixed}</p>}
        </div>
      )}
    </OnboardingForm>
  );
}
