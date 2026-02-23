"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const freelancers = [
  { initials: "AM", name: "Arjun Mehta", skill: "Full Stack Dev", rating: "4.9★", rate: "₹2,500/hr" },
  { initials: "SI", name: "Sneha Iyer", skill: "UI/UX Designer", rating: "4.8★", rate: "₹1,800/hr" },
  { initials: "VS", name: "Vikram Singh", skill: "Content Writer", rating: "5.0★", rate: "₹1,200/hr" },
  { initials: "PN", name: "Pooja Nair", skill: "Data Analyst", rating: "4.9★", rate: "₹2,000/hr" },
];

function FreelancerCard({ freelancer }: { freelancer: typeof freelancers[number] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Card
      className="p-6 flex flex-col items-center text-center gap-4 transition-all duration-200 hover:shadow-md"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <CardContent className="p-0 flex flex-col items-center gap-3 w-full">
        <Avatar className="w-16 h-16 text-lg">
          <AvatarFallback className="bg-muted font-semibold">{freelancer.initials}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold">{freelancer.name}</p>
          <p className="text-sm text-muted-foreground">{freelancer.rating} · {freelancer.rate}</p>
        </div>
        <Badge variant="secondary" className="text-xs">{freelancer.skill}</Badge>
        <div className={cn("transition-all duration-200", hovered ? "opacity-100" : "opacity-0")}>
          <Button variant="outline" size="sm">Hire Now</Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function FeaturedFreelancers() {
  return (
    <section className={cn("py-24 bg-background")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Top Freelancers on OpenWork</h2>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">View all →</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {freelancers.map((f) => (
            <FreelancerCard key={f.name} freelancer={f} />
          ))}
        </div>
      </div>
    </section>
  );
}
