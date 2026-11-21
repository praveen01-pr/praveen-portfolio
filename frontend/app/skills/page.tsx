"use client";

import React, { useEffect, useState } from "react";
import { portfolioService } from "../../services/portfolioService";
import { Skill } from "../../types";
import { Terminal, Cpu, Layers, Database, Sparkles } from "lucide-react";

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    portfolioService
      .getSkills()
      .then(setSkills)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    { name: "AI & Data Science", icon: Cpu },
    { name: "Backend & Core", icon: Terminal },
    { name: "Frontend", icon: Layers },
    { name: "Databases & Tools", icon: Database },
  ];

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center space-x-2 font-mono text-xs text-[#ccff00] tracking-wider uppercase mb-2">
          <Terminal className="w-3.5 h-3.5" />
          <span>Technical Architecture</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f5]">
          Skills & Proficiencies
        </h1>
        <p className="text-xs sm:text-sm text-[#a1a1aa] mt-3 leading-relaxed">
          A comprehensive overview of programming languages, modern frameworks, deep learning architectures, and developer tools that I use to deliver performant software systems.
        </p>
      </div>

      <div className="space-y-12">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const catSkills = skills.filter((s) =>
            s.category.toLowerCase().includes(cat.name.toLowerCase().slice(0, 5))
          );

          return (
            <div
              key={cat.name}
              className="p-8 sm:p-10 rounded-3xl bg-[#111317] border border-[#20232a] shadow-card"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#16181f] border border-[#252830] flex items-center justify-center text-[#ccff00]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    {cat.name}
                  </h2>
                  <p className="text-xs font-mono text-[#71717a]">
                    {catSkills.length} competencies listed
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                {catSkills.map((s) => (
                  <div
                    key={s.id || s.name}
                    className="p-4 rounded-xl bg-[#16181f] border border-[#22252e] hover:border-[#ccff00]/40 transition-all flex items-center justify-between group"
                  >
                    <span className="text-xs font-medium text-[#f4f4f5] group-hover:text-[#ccff00] transition-colors">
                      {s.name}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00] opacity-40 group-hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
