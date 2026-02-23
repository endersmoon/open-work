import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <section className={cn("relative overflow-hidden bg-gradient-to-br from-slate-50 to-white py-24 md:py-36")}>
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='black' stroke-width='1'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Badge className="mb-6 text-sm px-4 py-1.5" variant="secondary">
          India&apos;s Premier Freelance Platform
        </Badge>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.05]">
          Hire brilliant talent.<br />Pay in ₹.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Connect with verified professionals across design, development, writing, and more — with zero middleman fees.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-base px-8">Find Freelancers</Button>
          <Button size="lg" variant="outline" className="text-base px-8">Start Freelancing</Button>
        </div>
      </div>
    </section>
  );
}
