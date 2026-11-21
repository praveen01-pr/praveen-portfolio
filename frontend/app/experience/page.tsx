"use client";

import React, { useEffect, useState } from "react";
import { portfolioService } from "../../services/portfolioService";
import { Experience } from "../../types";
import ExperienceTimeline from "../../components/ExperienceTimeline";
import { Briefcase } from "lucide-react";

export default function ExperiencePage() {
  const [experience, setExperience] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    portfolioService
      .getExperience()
      .then(setExperience)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center space-x-2 font-mono text-xs text-[#ccff00] tracking-wider uppercase mb-2">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Professional Journey</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f5]">
          Work Experience
        </h1>
        <p className="text-xs sm:text-sm text-[#a1a1aa] mt-3 leading-relaxed">
          My professional track record building production data pipelines, automating analytics workflows, and developing scalable software solutions.
        </p>
      </div>

      <ExperienceTimeline experienceList={experience} />
    </div>
  );
}
