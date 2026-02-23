"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Camera } from "lucide-react";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { useFreelancerOnboarding } from "@/hooks/useOnboardingState";

const MAX_SIZE_MB = 5;

export function PhotoStep() {
  const router = useRouter();
  const { update, markComplete } = useFreelancerOnboarding();

  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string>();
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setError("Only JPEG or PNG files are accepted");
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File must be under ${MAX_SIZE_MB}MB`);
      return;
    }
    setError(undefined);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);
  }

  function handleFinish() {
    if (preview) update({ photoUrl: preview });
    markComplete();
    router.push("/dashboard");
  }

  function handleSkip() {
    markComplete();
    router.push("/dashboard");
  }

  return (
    <OnboardingForm
      onSubmit={handleFinish}
      onSkip={handleSkip}
      submitLabel="Finish"
      skipLabel="Skip for now"
      disabled={false}
    >
      <div className="flex flex-col items-center gap-4">
        {/* Preview or placeholder */}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-28 h-28 rounded-full border-2 border-dashed border-border hover:border-foreground transition-colors flex items-center justify-center overflow-hidden relative group"
        >
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="Profile preview" className="w-full h-full object-cover" />
          ) : (
            <Camera size={28} className="text-muted-foreground group-hover:text-foreground transition-colors" />
          )}
        </button>
        <p className="text-sm text-muted-foreground">Click to upload a photo (JPEG/PNG, max 5MB)</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
        {error && <p className="text-xs text-destructive">{error}</p>}
      </div>
    </OnboardingForm>
  );
}
