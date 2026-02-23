"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { StepIndicator } from "@/components/onboarding/StepIndicator";
import { HeadlineStep } from "@/components/onboarding/freelancer/HeadlineStep";
import { SkillsStep } from "@/components/onboarding/freelancer/SkillsStep";
import { ExperienceStep } from "@/components/onboarding/freelancer/ExperienceStep";
import { RateStep } from "@/components/onboarding/freelancer/RateStep";
import { BioStep } from "@/components/onboarding/freelancer/BioStep";
import { PortfolioStep } from "@/components/onboarding/freelancer/PortfolioStep";
import { AvailabilityStep } from "@/components/onboarding/freelancer/AvailabilityStep";
import { PhotoStep } from "@/components/onboarding/freelancer/PhotoStep";
import { useFreelancerOnboarding } from "@/hooks/useOnboardingState";
import { FREELANCER_STEPS, type FreelancerStep } from "@/lib/onboarding-schemas";

const STEP_TITLES: Record<FreelancerStep, string> = {
  headline: "Your professional identity",
  skills: "What are your top skills?",
  experience: "Your experience level",
  rate: "Set your hourly rate",
  bio: "Tell clients about yourself",
  portfolio: "Showcase your work",
  availability: "Your availability",
  photo: "Add a profile photo",
};

const STEP_COMPONENTS: Record<FreelancerStep, React.ComponentType> = {
  headline: HeadlineStep,
  skills: SkillsStep,
  experience: ExperienceStep,
  rate: RateStep,
  bio: BioStep,
  portfolio: PortfolioStep,
  availability: AvailabilityStep,
  photo: PhotoStep,
};

export default function FreelancerStepPage() {
  const params = useParams();
  const router = useRouter();
  const { getCurrentStep } = useFreelancerOnboarding();

  const step = params.step as string;
  const isValidStep = (FREELANCER_STEPS as readonly string[]).includes(step);

  useEffect(() => {
    if (!isValidStep) {
      const current = getCurrentStep();
      if (current === "done") {
        router.replace("/dashboard");
      } else {
        router.replace(`/onboarding/freelancer/${current}`);
      }
      return;
    }

    // Prevent skipping ahead
    const current = getCurrentStep();
    if (current !== "done") {
      const currentIdx = FREELANCER_STEPS.indexOf(current as FreelancerStep);
      const targetIdx = FREELANCER_STEPS.indexOf(step as FreelancerStep);
      if (targetIdx > currentIdx) {
        router.replace(`/onboarding/freelancer/${current}`);
      }
    }
  }, [step, isValidStep, router, getCurrentStep]);

  if (!isValidStep) return null;

  const StepComponent = STEP_COMPONENTS[step as FreelancerStep];
  const stepIndex = FREELANCER_STEPS.indexOf(step as FreelancerStep);
  const currentNumber = stepIndex + 1;

  return (
    <div className="w-full max-w-xl space-y-8">
      {/* Step indicator */}
      <div className="flex flex-col items-center gap-4">
        <StepIndicator total={FREELANCER_STEPS.length} current={currentNumber} />
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">
            {STEP_TITLES[step as FreelancerStep]}
          </h1>
          <p className="text-sm text-muted-foreground">Step {currentNumber} of {FREELANCER_STEPS.length}</p>
        </div>
      </div>

      {/* Step content */}
      <StepComponent />
    </div>
  );
}
