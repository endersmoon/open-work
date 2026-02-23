import { IncompleteBanner } from "@/components/onboarding/IncompleteBanner";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <IncompleteBanner />
      <main className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground text-sm">Dashboard coming soon</p>
      </main>
    </div>
  );
}
