import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function CtaSection() {
  return (
    <section className={cn("py-24 bg-foreground text-background")}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Ready to hire or get hired?
        </h2>
        <p className="text-lg mb-10 opacity-70">
          Join 50,000+ professionals already on OpenWork
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-background text-foreground hover:bg-background/90 text-base px-8"
          >
            Hire a Freelancer
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-background/40 text-background hover:bg-background/10 text-base px-8"
          >
            Join as Freelancer
          </Button>
        </div>
      </div>
    </section>
  );
}
