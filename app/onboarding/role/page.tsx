"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, Code2 } from "lucide-react";
import {
  getStoredRole,
  setStoredRole,
  useFreelancerOnboarding,
  useJobPosterOnboarding,
} from "@/hooks/useOnboardingState";
import { cn } from "@/lib/utils";

export default function RoleSelectionPage() {
  const router = useRouter();
  const freelancer = useFreelancerOnboarding();
  const jobPoster = useJobPosterOnboarding();

  // Redirect returning users
  useEffect(() => {
    const role = getStoredRole();
    if (!role) return;

    if (role === "freelancer") {
      const step = freelancer.getCurrentStep();
      if (step === "done") {
        router.replace("/dashboard");
      } else {
        router.replace(`/onboarding/freelancer/${step}`);
      }
    } else {
      const step = jobPoster.getCurrentStep();
      if (step === "done") {
        router.replace("/dashboard");
      } else {
        router.replace(`/onboarding/job-poster/${step}`);
      }
    }
  }, [router, freelancer, jobPoster]);

  function handleSelect(role: "freelancer" | "job-poster") {
    setStoredRole(role);
    if (role === "freelancer") {
      router.push("/onboarding/freelancer/headline");
    } else {
      router.push("/onboarding/job-poster/company");
    }
  }

  return (
    <div className="w-full max-w-2xl space-y-8 text-center">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Join OpenWork as…</h1>
        <p className="text-muted-foreground">Choose how you want to use the platform</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <RoleCard
          icon={<Code2 size={28} />}
          title="I'm a Freelancer"
          description="Offer your skills and find projects that match your expertise"
          onClick={() => handleSelect("freelancer")}
        />
        <RoleCard
          icon={<Briefcase size={28} />}
          title="I'm Hiring"
          description="Post jobs and find skilled freelancers for your projects"
          onClick={() => handleSelect("job-poster")}
        />
      </div>
    </div>
  );
}

function RoleCard({
  icon,
  title,
  description,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex flex-col items-start gap-4 p-6 rounded-xl border border-border",
        "text-left hover:border-foreground hover:shadow-sm transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      )}
    >
      <div className="p-3 rounded-lg bg-muted group-hover:bg-foreground group-hover:text-background transition-colors">
        {icon}
      </div>
      <div className="space-y-1">
        <p className="font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </button>
  );
}
