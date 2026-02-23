import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Get Started — OpenWork",
};

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Minimal header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border">
        <Link href="/" className="text-lg font-semibold tracking-tight text-foreground">
          OpenWork
        </Link>
        <Link
          href="/dashboard"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Save &amp; exit
        </Link>
      </header>

      {/* Page content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-10">
        {children}
      </main>
    </div>
  );
}
