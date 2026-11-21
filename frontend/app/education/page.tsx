"use client";

import React, { useEffect, useState } from "react";
import { portfolioService } from "../../services/portfolioService";
import { Education } from "../../types";
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";

export default function EducationPage() {
  const [educationList, setEducationList] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    portfolioService
      .getEducation()
      .then(setEducationList)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center space-x-2 font-mono text-xs text-[#ccff00] tracking-wider uppercase mb-2">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Academic Background</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f5]">
          Education & Degrees
        </h1>
        <p className="text-xs sm:text-sm text-[#a1a1aa] mt-3 leading-relaxed">
          Formal university foundations in Computer Science, Data Structures, Machine Learning algorithms, and scalable distributed system design.
        </p>
      </div>

      <div className="space-y-6">
        {educationList.map((edu) => (
          <div
            key={edu.id || edu.degree}
            className="p-8 sm:p-10 rounded-3xl bg-[#111317] border border-[#20232a] hover:border-[#2e3440] transition-all shadow-card"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  {edu.degree}
                </h2>
                <div className="text-sm font-semibold text-[#ccff00] mt-0.5">
                  {edu.institution}
                </div>
                {edu.specialization && (
                  <div className="text-xs font-mono text-[#a1a1aa] mt-0.5">
                    Specialization: {edu.specialization}
                  </div>
                )}
              </div>

              <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#16181f] border border-[#252830] text-xs font-mono text-[#a1a1aa] w-fit">
                <Calendar className="w-3.5 h-3.5 text-[#ccff00]" />
                <span>
                  {edu.startYear} – {edu.endYear}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed mb-6">
              {edu.description}
            </p>

            <div className="pt-4 border-t border-[#1e2129] flex flex-wrap items-center gap-4 text-xs font-mono">
              <span className="text-[#71717a]">Status:</span>
              <span className="px-2.5 py-1 rounded-md bg-[#16181e] border border-[#232630] text-[#ccff00] font-bold">
                Graduated May 2026
              </span>
              <span className="text-[#71717a]">CGPA:</span>
              <span className="px-2.5 py-1 rounded-md bg-[#16181e] border border-[#232630] text-white font-bold">
                8.7 / 10.0
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
