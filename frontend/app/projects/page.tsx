"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { portfolioService } from "../../services/portfolioService";
import { Project } from "../../types";
import { Search, Github, ExternalLink, ArrowRight, Sparkles } from "lucide-react";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTech, setSelectedTech] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    portfolioService
      .getProjects()
      .then(setProjects)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const allTechnologies = [
    "All",
    "Java",
    "Spring Boot",
    "React",
    "Next.js",
    "Python",
    "Vision Transformer",
    "MongoDB",
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTech =
      selectedTech === "All" ||
      project.technologies?.some((t) =>
        t.toLowerCase().includes(selectedTech.toLowerCase())
      );

    return matchesSearch && matchesTech;
  });

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center space-x-2 font-mono text-xs text-[#ccff00] tracking-wider uppercase mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Full-Stack & Machine Learning</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f5]">
          Software Engineering Projects
        </h1>
        <p className="text-xs sm:text-sm text-[#a1a1aa] mt-3 leading-relaxed">
          Real-world applications spanning AI-driven computer vision, deep learning models, enterprise Spring Boot REST microservices, and interactive analytics platforms.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-10">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#71717a] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search projects by keyword or tech..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#121417] border border-[#20232a] text-xs text-[#f4f4f5] placeholder-[#52525b] focus:outline-none focus:border-[#ccff00] transition-colors"
          />
        </div>

        {/* Tech Tag Pills */}
        <div className="flex flex-wrap gap-2">
          {allTechnologies.map((tech) => (
            <button
              key={tech}
              onClick={() => setSelectedTech(tech)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                selectedTech === tech
                  ? "bg-[#ccff00] text-[#0a0b0d] font-bold shadow-neon-sm"
                  : "bg-[#14161a] border border-[#20232a] text-[#a1a1aa] hover:border-[#353840] hover:text-white"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id || project.slug}
            className="group rounded-3xl bg-[#111317] border border-[#20232a] overflow-hidden flex flex-col justify-between hover:border-[#ccff00]/40 transition-all shadow-card hover:shadow-neon duration-300"
          >
            {/* Image */}
            <div className="relative h-60 bg-[#16181f] overflow-hidden border-b border-[#20232a]">
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[#71717a]">
                  No preview available
                </div>
              )}
              {project.featured && (
                <div className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-[#0a0b0d]/80 backdrop-blur-md border border-[#ccff00]/40 text-[10px] font-mono font-semibold text-[#ccff00]">
                  Featured Project
                </div>
              )}
            </div>

            {/* Details */}
            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold text-white group-hover:text-[#ccff00] transition-colors mb-2.5">
                  <Link href={`/projects/${project.slug}`}>
                    {project.title}
                  </Link>
                </h2>
                <p className="text-xs text-[#a1a1aa] leading-relaxed mb-5">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies?.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-[#16181e] border border-[#232630] text-[10px] font-mono text-[#d4d4d8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer links */}
                <div className="pt-4 border-t border-[#1e2129] flex items-center justify-between">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center space-x-1.5 text-xs font-mono font-semibold text-[#f4f4f5] group-hover:text-[#ccff00] transition-colors"
                  >
                    <span>Read Architecture Spec</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <div className="flex items-center space-x-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-[#14161a] border border-[#20232a] text-[#a1a1aa] hover:text-[#ccff00] hover:border-[#ccff00] transition-all"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#ccff00] text-[#0a0b0d] text-xs font-mono font-bold hover:bg-[#bceb00] hover:shadow-neon-sm transition-all"
                        title="Open Live Vercel App"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
