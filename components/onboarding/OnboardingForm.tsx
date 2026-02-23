"use client";

import { Button } from "@/components/ui/button";

interface OnboardingFormProps {
  children: React.ReactNode;
  onSubmit: () => void;
  onSkip?: () => void;
  skipLabel?: string;
  submitLabel?: string;
  disabled?: boolean;
}

export function OnboardingForm({
  children,
  onSubmit,
  onSkip,
  skipLabel = "Skip for now",
  submitLabel = "Continue",
  disabled = false,
}: OnboardingFormProps) {
  return (
    <div className="w-full max-w-xl space-y-6">
      <div className="space-y-4">{children}</div>
      <div className="flex flex-col gap-3 pt-2">
        <Button
          type="button"
          onClick={onSubmit}
          disabled={disabled}
          className="w-full"
          size="lg"
        >
          {submitLabel}
        </Button>
        {onSkip && (
          <Button
            type="button"
            variant="ghost"
            onClick={onSkip}
            className="w-full text-muted-foreground"
            size="lg"
          >
            {skipLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
