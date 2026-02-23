"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { useJobPosterOnboarding } from "@/hooks/useOnboardingState";

const COMPANY_SIZES = [
  { value: "1-10", label: "1–10 employees" },
  { value: "11-50", label: "11–50 employees" },
  { value: "51-200", label: "51–200 employees" },
  { value: "201-1000", label: "201–1,000 employees" },
  { value: "1000plus", label: "1,000+ employees" },
];

const INDUSTRIES = [
  "Technology", "Finance & Banking", "Healthcare", "Education",
  "E-commerce & Retail", "Media & Entertainment", "Marketing & Advertising",
  "Real Estate", "Manufacturing", "Non-profit", "Government", "Other",
];

export function CompanyStep() {
  const router = useRouter();
  const { read, update, advanceStep } = useJobPosterOnboarding();
  const data = read();

  const [name, setName] = useState(data.companyName ?? "");
  const [size, setSize] = useState(data.companySize ?? "");
  const [industry, setIndustry] = useState(data.industry ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Company name is required";
    else if (name.length > 100) e.name = "Max 100 characters";
    if (!size) e.size = "Company size is required";
    if (!industry) e.industry = "Industry is required";
    return e;
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    update({ companyName: name.trim(), companySize: size as typeof data.companySize, industry, currentStep: "project" });
    advanceStep("company");
    router.push("/onboarding/job-poster/project");
  }

  return (
    <OnboardingForm onSubmit={handleSubmit}>
      <div className="space-y-1">
        <Label htmlFor="company-name">Company name</Label>
        <Input
          id="company-name"
          placeholder="e.g. Acme Corp"
          value={name}
          maxLength={100}
          onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })); }}
        />
        {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
      </div>

      <div className="space-y-1">
        <Label>Company size</Label>
        <Select value={size} onValueChange={(v) => { setSize(v); setErrors((p) => ({ ...p, size: "" })); }}>
          <SelectTrigger>
            <SelectValue placeholder="Select company size" />
          </SelectTrigger>
          <SelectContent>
            {COMPANY_SIZES.map((s) => (
              <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.size && <p className="text-xs text-destructive">{errors.size}</p>}
      </div>

      <div className="space-y-1">
        <Label>Industry</Label>
        <Select value={industry} onValueChange={(v) => { setIndustry(v); setErrors((p) => ({ ...p, industry: "" })); }}>
          <SelectTrigger>
            <SelectValue placeholder="Select industry" />
          </SelectTrigger>
          <SelectContent>
            {INDUSTRIES.map((ind) => (
              <SelectItem key={ind} value={ind}>{ind}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.industry && <p className="text-xs text-destructive">{errors.industry}</p>}
      </div>
    </OnboardingForm>
  );
}
