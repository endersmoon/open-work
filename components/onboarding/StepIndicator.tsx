import { cn } from "@/lib/utils";

interface StepIndicatorProps {
  total: number;
  current: number; // 1-based
}

export function StepIndicator({ total, current }: StepIndicatorProps) {
  return (
    <div className="flex items-center gap-2" aria-label={`Step ${current} of ${total}`}>
      {Array.from({ length: total }, (_, i) => {
        const step = i + 1;
        const isComplete = step < current;
        const isActive = step === current;

        return (
          <div key={step} className="flex items-center gap-2">
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all",
                isComplete && "bg-foreground text-background",
                isActive && "border-2 border-foreground text-foreground",
                !isComplete && !isActive && "border border-border text-muted-foreground"
              )}
            >
              {isComplete ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path
                    d="M2.5 7L5.5 10L11.5 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                step
              )}
            </div>
            {step < total && (
              <div
                className={cn(
                  "h-px w-6 transition-colors",
                  isComplete ? "bg-foreground" : "bg-border"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
