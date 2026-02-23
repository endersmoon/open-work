import { Code2, Palette, PenLine, BarChart2, Smartphone, Video, TrendingUp, Calculator } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const categories = [
  { icon: Code2, label: "Web Development" },
  { icon: Palette, label: "UI/UX Design" },
  { icon: PenLine, label: "Content Writing" },
  { icon: BarChart2, label: "Data Science" },
  { icon: Smartphone, label: "Mobile Apps" },
  { icon: Video, label: "Video Editing" },
  { icon: TrendingUp, label: "Digital Marketing" },
  { icon: Calculator, label: "Finance & Accounting" },
];

export default function Categories() {
  return (
    <section className={cn("py-24 bg-muted/40")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Browse by Category</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Card
              key={cat.label}
              className={cn(
                "p-6 flex flex-col items-center gap-3 cursor-pointer",
                "hover:shadow-md hover:border-indigo transition-all duration-200"
              )}
            >
              <cat.icon className="w-7 h-7 text-foreground" />
              <span className="text-sm font-medium text-center">{cat.label}</span>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
