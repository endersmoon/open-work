import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote: "Found an amazing developer in 2 days. The quality was outstanding and setup was instant.",
    name: "Priya Sharma",
    role: "Startup Founder, Mumbai",
  },
  {
    quote: "OpenWork helped me land 3 long-term clients in my first month as a freelancer.",
    name: "Rahul Verma",
    role: "Full Stack Developer, Bangalore",
  },
  {
    quote: "Finally a platform that supports UPI. It makes payments so easy and instant.",
    name: "Anjali Kapoor",
    role: "Product Designer, Delhi",
  },
];

export default function Testimonials() {
  return (
    <section className={cn("py-24 bg-muted/40")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">What our users say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <Card key={t.name} className="p-6">
              <CardContent className="p-0 flex flex-col gap-4">
                <div className="text-yellow-400 text-lg">★★★★★</div>
                <p className="text-sm leading-relaxed text-foreground">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
