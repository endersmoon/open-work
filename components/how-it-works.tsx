import { FileText, Users, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: FileText,
    number: "1",
    title: "Post Your Project",
    description: "Describe what you need and set your budget in ₹",
  },
  {
    icon: Users,
    number: "2",
    title: "Get Matched",
    description: "Browse proposals from verified freelancers",
  },
  {
    icon: CreditCard,
    number: "3",
    title: "Pay Securely",
    description: "Release payment via UPI or bank transfer when satisfied",
  },
];

export default function HowItWorks() {
  return (
    <section className={cn("py-24 bg-background")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-3">Simple Process</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">How OpenWork Works</h2>
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-px bg-border" style={{ left: "calc(16.67% + 2rem)", right: "calc(16.67% + 2rem)" }} />
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-center text-center relative">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4 relative z-10">
                <step.icon className="w-7 h-7 text-foreground" />
              </div>
              <div className="w-7 h-7 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-bold mb-4">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
