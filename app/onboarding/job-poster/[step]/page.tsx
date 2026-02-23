"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { StepIndicator } from "@/components/onboarding/StepIndicator";
import { CompanyStep } from "@/components/onboarding/job-poster/CompanyStep";
import { ProjectStep } from "@/components/onboarding/job-poster/ProjectStep";
import { EngagementStep } from "@/components/onboarding/job-poster/EngagementStep";
import { SkillsStep } from "@/components/onboarding/job-poster/SkillsStep";
import { BudgetStep } from "@/components/onboarding/job-poster/BudgetStep";
import { TimelineStep } from "@/components/onboarding/job-poster/TimelineStep";
import { PostStep } from "@/components/onboarding/job-poster/PostStep";
import { useJobPosterOnboarding } from "@/hooks/useOnboardingState";
import { JOB_POSTER_STEPS, type JobPosterStep } from "@/lib/onboarding-schemas";

const STEP_TITLES: Record<JobPosterStep, string> = {
  company: "Tell us about your company",
  project: "What are you working on?",
  engagement: "How do you want to work?",
  skills: "What skills do you need?",
  budget: "What's your budget?",
  timeline: "When do you want to start?",
  post: "Review and post",
};

const STEP_COMPONENTS: Record<JobPosterStep, React.ComponentType> = {
  company: CompanyStep,
  project: ProjectStep,
  engagement: EngagementStep,
  skills: SkillsStep,
  budget: BudgetStep,
  timeline: TimelineStep,
  post: PostStep,
};

export default function JobPosterStepPage() {
  const params = useParams();
  const router = useRouter();
  const { getCurrentStep } = useJobPosterOnboarding();

  const step = params.step as string;
  const isValidStep = (JOB_POSTER_STEPS as readonly string[]).includes(step);

  useEffect(() => {
    if (!isValidStep) {
      const current = getCurrentStep();
      if (current === "done") {
        router.replace("/dashboard");
      } else {
        router.replace(`/onboarding/job-poster/${current}`);
      }
      return;
    }

    // Prevent skipping ahead
    const current = getCurrentStep();
    if (current !== "done") {
      const currentIdx = JOB_POSTER_STEPS.indexOf(current as JobPosterStep);
      const targetIdx = JOB_POSTER_STEPS.indexOf(step as JobPosterStep);
      if (targetIdx > currentIdx) {
        router.replace(`/onboarding/job-poster/${current}`);
      }
    }
  }, [step, isValidStep, router, getCurrentStep]);

  if (!isValidStep) return null;

  const StepComponent = STEP_COMPONENTS[step as JobPosterStep];
  const stepIndex = JOB_POSTER_STEPS.indexOf(step as JobPosterStep);
  const currentNumber = stepIndex + 1;

  return (
    <div className="w-full max-w-xl space-y-8">
      {/* Step indicator */}
      <div className="flex flex-col items-center gap-4">
        <StepIndicator total={JOB_POSTER_STEPS.length} current={currentNumber} />
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">
            {STEP_TITLES[step as JobPosterStep]}
          </h1>
          <p className="text-sm text-muted-foreground">Step {currentNumber} of {JOB_POSTER_STEPS.length}</p>
        </div>
      </div>

      {/* Step content */}
      <StepComponent />
    </div>
  );
}
