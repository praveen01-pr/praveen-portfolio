"use client";

import React, { useState } from "react";
import { Skill } from "../types";
import { Cpu, Terminal, Layers, Database, Sparkles } from "lucide-react";

interface SkillsGridProps {
  skills: Skill[];
}

export default function SkillsGrid({ skills }: SkillsGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "AI & Data Science", "Backend & Core", "Frontend", "Databases & Tools"];

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category.toLowerCase().includes(activeCategory.toLowerCase().slice(0, 5)));

  return (
    <section className="py-20 border-t border-[#1a1c22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="flex items-center space-x-2 font-mono text-xs text-[#ccff00] tracking-wider uppercase mb-2">
              <Terminal className="w-3.5 h-3.5" />
              <span>Technical Arsenal</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f4f4f5]">
              Skills & Proficiencies
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                  activeCategory === cat
                    ? "bg-[#ccff00] text-[#0a0b0d] font-bold shadow-neon-sm"
                    : "bg-[#14161a] border border-[#20232a] text-[#a1a1aa] hover:border-[#353840] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id || skill.name}
              className="p-4 rounded-2xl bg-[#111317] border border-[#20232a] hover:border-[#ccff00]/40 transition-all flex flex-col justify-between group hover:bg-[#14161b]"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono text-[#71717a] uppercase truncate">
                  {skill.category.split(" ")[0]}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00] opacity-40 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="font-semibold text-sm text-[#f4f4f5] group-hover:text-[#ccff00] transition-colors tracking-tight">
                {skill.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
