import { IndianRupee, ShieldCheck, Percent, Headphones } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: IndianRupee,
    title: "Pay in INR",
    description: "UPI, NEFT, and bank transfers fully supported",
  },
  {
    icon: ShieldCheck,
    title: "Verified Profiles",
    description: "Every freelancer is ID-verified and skill-tested",
  },
  {
    icon: Percent,
    title: "Zero Commission",
    description: "We charge the client, never the freelancer",
  },
  {
    icon: Headphones,
    title: "India-first Support",
    description: "10am–7pm IST support in English and Hindi",
  },
];

export default function WhyOpenWork() {
  return (
    <section className={cn("py-24 bg-background")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Why OpenWork?</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col gap-4">
              <div className="w-11 h-11 rounded-lg bg-muted flex items-center justify-center">
                <feature.icon className="w-5 h-5 text-foreground" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
