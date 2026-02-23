"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { useJobPosterOnboarding } from "@/hooks/useOnboardingState";

const DESC_MIN = 20;
const DESC_MAX = 2000;

export function ProjectStep() {
  const router = useRouter();
  const { read, update, advanceStep } = useJobPosterOnboarding();
  const data = read();

  const [title, setTitle] = useState(data.jobTitle ?? "");
  const [desc, setDesc] = useState(data.projectDescription ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!title.trim()) e.title = "Job title is required";
    else if (title.length > 100) e.title = "Max 100 characters";
    if (!desc.trim()) e.desc = "Project description is required";
    else if (desc.trim().length < DESC_MIN) e.desc = `Minimum ${DESC_MIN} characters`;
    return e;
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    update({ jobTitle: title.trim(), projectDescription: desc.trim(), currentStep: "engagement" });
    advanceStep("project");
    router.push("/onboarding/job-poster/engagement");
  }

  return (
    <OnboardingForm onSubmit={handleSubmit}>
      <div className="space-y-1">
        <Label htmlFor="job-title">Role / job title</Label>
        <Input
          id="job-title"
          placeholder="e.g. Senior React Developer"
          value={title}
          maxLength={100}
          onChange={(e) => { setTitle(e.target.value); setErrors((p) => ({ ...p, title: "" })); }}
        />
        {errors.title && <p className="text-xs text-destructive">{errors.title}</p>}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="project-desc">What are you working on?</Label>
          <span className={`text-xs ${desc.length > DESC_MAX ? "text-destructive" : "text-muted-foreground"}`}>
            {desc.length}/{DESC_MAX}
          </span>
        </div>
        <Textarea
          id="project-desc"
          placeholder="Describe your project and what kind of help you need…"
          value={desc}
          maxLength={DESC_MAX}
          onChange={(e) => { setDesc(e.target.value); setErrors((p) => ({ ...p, desc: "" })); }}
          className="min-h-32 resize-none"
        />
        {errors.desc && <p className="text-xs text-destructive">{errors.desc}</p>}
      </div>
    </OnboardingForm>
  );
}
