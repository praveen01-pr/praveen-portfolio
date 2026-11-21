import React from "react";
import { Experience } from "../types";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

interface ExperienceTimelineProps {
  experienceList: Experience[];
}

export default function ExperienceTimeline({ experienceList }: ExperienceTimelineProps) {
  if (!experienceList || experienceList.length === 0) {
    return null;
  }

  return (
    <section className="py-20 border-t border-[#1a1c22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center space-x-2 font-mono text-xs text-[#ccff00] tracking-wider uppercase mb-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Path</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f4f4f5]">
            Work Experience
          </h2>
        </div>

        <div className="relative border-l-2 border-[#20232a] ml-4 sm:ml-6 space-y-10">
          {experienceList.map((exp, idx) => (
            <div key={exp.id || idx} className="relative pl-8 sm:pl-10">
              {/* Neon node */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#121417] border-2 border-[#ccff00] flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#ccff00]" />
              </div>

              <div className="p-6 sm:p-8 rounded-3xl bg-[#111317] border border-[#20232a] hover:border-[#2e3440] transition-all shadow-card">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {exp.position}
                    </h3>
                    <div className="text-sm font-medium text-[#ccff00]">
                      {exp.company}
                    </div>
                  </div>
                  <div className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#a1a1aa] px-3 py-1 rounded-full bg-[#16181e] border border-[#252830] w-fit">
                    <Calendar className="w-3.5 h-3.5 text-[#ccff00]" />
                    <span>
                      {exp.startDate} – {exp.endDate || "Present"}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed mb-5">
                  {exp.description}
                </p>

                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[#1e2129]">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#16181e] border border-[#242730] text-[10px] font-mono text-[#d4d4d8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
