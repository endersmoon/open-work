"use client";

import { useState, useMemo } from "react";
import { X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { SKILL_CATEGORIES } from "@/lib/skills-data";

interface SkillTagSelectorProps {
  selected: string[];
  onChange: (skills: string[]) => void;
  max?: number;
}

export function SkillTagSelector({ selected, onChange, max = 15 }: SkillTagSelectorProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return SKILL_CATEGORIES;
    const q = query.toLowerCase();
    return SKILL_CATEGORIES.map((cat) => ({
      ...cat,
      skills: cat.skills.filter((s) => s.toLowerCase().includes(q)),
    })).filter((cat) => cat.skills.length > 0);
  }, [query]);

  function toggle(skill: string) {
    if (selected.includes(skill)) {
      onChange(selected.filter((s) => s !== skill));
    } else if (selected.length < max) {
      onChange([...selected, skill]);
    }
  }

  return (
    <div className="space-y-4 w-full">
      {/* Search */}
      <Input
        placeholder="Search skills…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full"
      />

      {/* Selected chips */}
      {selected.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selected.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-foreground text-background text-sm font-medium"
            >
              {skill}
              <button
                type="button"
                onClick={() => toggle(skill)}
                className="ml-1 hover:opacity-70 transition-opacity"
                aria-label={`Remove ${skill}`}
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      )}

      {selected.length >= max && (
        <p className="text-xs text-muted-foreground">
          Maximum {max} skills selected
        </p>
      )}

      {/* Category groups */}
      <div className="space-y-5 max-h-72 overflow-y-auto pr-1">
        {filtered.map((cat) => (
          <div key={cat.name}>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
              {cat.name}
            </p>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => {
                const isSelected = selected.includes(skill);
                const isDisabled = !isSelected && selected.length >= max;
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggle(skill)}
                    disabled={isDisabled}
                    className={cn(
                      "px-3 py-1 rounded-full text-sm border transition-all",
                      isSelected
                        ? "bg-foreground text-background border-foreground"
                        : "bg-background text-foreground border-border hover:border-foreground",
                      isDisabled && "opacity-40 cursor-not-allowed"
                    )}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground">No skills match &quot;{query}&quot;</p>
        )}
      </div>
    </div>
  );
}
