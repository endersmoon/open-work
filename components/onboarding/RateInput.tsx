"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ExperienceLevel = "entry" | "intermediate" | "expert";

const RATE_HINTS: Record<ExperienceLevel, string> = {
  entry: "₹500 – ₹1,500/hr",
  intermediate: "₹1,500 – ₹3,500/hr",
  expert: "₹3,500+/hr",
};

interface RateInputProps {
  value: string;
  onChange: (value: string) => void;
  experienceLevel?: ExperienceLevel;
  error?: string;
}

export function RateInput({ value, onChange, experienceLevel, error }: RateInputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="rate">Hourly rate</Label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm select-none">
          ₹
        </span>
        <Input
          id="rate"
          type="number"
          min={0}
          placeholder="0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-7"
        />
      </div>
      {experienceLevel && (
        <p className="text-xs text-muted-foreground">
          Suggested for {experienceLevel} level: {RATE_HINTS[experienceLevel]}
        </p>
      )}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
