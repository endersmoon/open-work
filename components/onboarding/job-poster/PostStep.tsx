"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useJobPosterOnboarding } from "@/hooks/useOnboardingState";
import { Badge } from "@/components/ui/badge";

export function PostStep() {
  const router = useRouter();
  const { read, markComplete } = useJobPosterOnboarding();
  const data = read();

  function saveJob() {
    const jobs = JSON.parse(localStorage.getItem("openwork:jobs") ?? "[]");
    jobs.push({
      id: Date.now().toString(),
      title: data.jobTitle,
      description: data.projectDescription,
      skills: data.skills ?? [],
      budgetType: data.budgetType,
      budgetMin: data.budgetMin,
      budgetMax: data.budgetMax,
      budgetFixed: data.budgetFixed,
      timeline: data.timeline,
      engagementType: data.engagementType,
      createdAt: new Date().toISOString(),
      status: "published",
    });
    localStorage.setItem("openwork:jobs", JSON.stringify(jobs));
  }

  function saveDraftJob() {
    const jobs = JSON.parse(localStorage.getItem("openwork:jobs") ?? "[]");
    jobs.push({
      id: Date.now().toString(),
      title: data.jobTitle,
      description: data.projectDescription,
      skills: data.skills ?? [],
      budgetType: data.budgetType,
      budgetMin: data.budgetMin,
      budgetMax: data.budgetMax,
      budgetFixed: data.budgetFixed,
      timeline: data.timeline,
      engagementType: data.engagementType,
      createdAt: new Date().toISOString(),
      status: "draft",
    });
    localStorage.setItem("openwork:jobs", JSON.stringify(jobs));
  }

  function handlePost() {
    saveJob();
    markComplete();
    router.push("/dashboard");
  }

  function handleDraft() {
    saveDraftJob();
    markComplete();
    router.push("/dashboard");
  }

  const budgetText = (() => {
    if (!data.budgetType) return "Not specified";
    if (data.budgetType === "hourly") {
      if (data.budgetMin && data.budgetMax) return `₹${data.budgetMin}–₹${data.budgetMax}/hr`;
      if (data.budgetMin) return `₹${data.budgetMin}+/hr`;
      return "Hourly (rate TBD)";
    }
    return data.budgetFixed ? `₹${data.budgetFixed} fixed` : "Fixed (budget TBD)";
  })();

  return (
    <div className="w-full max-w-xl space-y-6">
      <div className="rounded-xl border border-border p-5 space-y-4">
        <h2 className="font-semibold text-lg">{data.jobTitle || "Untitled role"}</h2>

        {data.projectDescription && (
          <p className="text-sm text-muted-foreground line-clamp-4">{data.projectDescription}</p>
        )}

        {(data.skills?.length ?? 0) > 0 && (
          <div className="flex flex-wrap gap-2">
            {data.skills?.map((s) => (
              <Badge key={s} variant="secondary">{s}</Badge>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-muted-foreground text-xs uppercase tracking-wide font-medium mb-0.5">Budget</p>
            <p>{budgetText}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs uppercase tracking-wide font-medium mb-0.5">Type</p>
            <p className="capitalize">{data.engagementType?.replace("-", " ") ?? "Not specified"}</p>
          </div>
          {data.timeline && (
            <div>
              <p className="text-muted-foreground text-xs uppercase tracking-wide font-medium mb-0.5">Start date</p>
              <p>{new Date(data.timeline).toLocaleDateString()}</p>
            </div>
          )}
          {data.companyName && (
            <div>
              <p className="text-muted-foreground text-xs uppercase tracking-wide font-medium mb-0.5">Company</p>
              <p>{data.companyName}</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Button size="lg" onClick={handlePost} className="w-full">
          Post this job
        </Button>
        <Button size="lg" variant="outline" onClick={handleDraft} className="w-full">
          Save draft &amp; go to dashboard
        </Button>
      </div>
    </div>
  );
}
