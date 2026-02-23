import { cn } from "@/lib/utils";

const stats = [
  { value: "50,000+", label: "Freelancers" },
  { value: "₹50Cr+", label: "Paid Out" },
  { value: "10,000+", label: "Projects Completed" },
  { value: "4.9★", label: "Average Rating" },
];

export default function StatsBar() {
  return (
    <div className={cn("border-y border-border py-10 bg-background")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl md:text-4xl font-bold tracking-tight">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
