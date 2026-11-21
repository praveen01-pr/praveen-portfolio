"use client";

import React from "react";
import Link from "next/link";
import { Project } from "../types";
import { Github, ExternalLink, ArrowRight, Sparkles } from "lucide-react";

interface FeaturedProjectsProps {
  projects: Project[];
}

export default function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  if (!projects || projects.length === 0) {
    return null;
  }

  return (
    <section className="py-20 border-t border-[#1a1c22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center space-x-2 font-mono text-xs text-[#ccff00] tracking-wider uppercase mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Selected Works</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#f4f4f5]">
              Featured Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#a1a1aa] hover:text-[#ccff00] transition-colors mt-4 md:mt-0"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Bento / Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <div
              key={project.id || project.slug}
              className="group rounded-3xl bg-[#111317] border border-[#20232a] overflow-hidden flex flex-col justify-between hover:border-[#ccff00]/40 transition-all shadow-card hover:shadow-neon duration-300"
            >
              {/* Image banner */}
              <div className="relative h-56 bg-[#16181f] overflow-hidden border-b border-[#20232a]">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[#71717a]">
                    No preview image
                  </div>
                )}
                {project.featured && (
                  <div className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-[#0a0b0d]/80 backdrop-blur-md border border-[#ccff00]/40 text-[10px] font-mono font-semibold text-[#ccff00]">
                    Featured
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#f4f4f5] group-hover:text-[#ccff00] transition-colors mb-2.5">
                    <Link href={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-[#a1a1aa] line-clamp-3 leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies?.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-[#16181e] border border-[#232630] text-[10px] font-mono text-[#d4d4d8]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies?.length > 5 && (
                      <span className="px-1.5 py-0.5 rounded-md bg-[#16181e] border border-[#232630] text-[10px] font-mono text-[#71717a]">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-[#1e2129] flex items-center justify-between">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center space-x-1.5 text-xs font-mono font-medium text-[#f4f4f5] group-hover:text-[#ccff00] transition-colors"
                    >
                      <span>Read Overview</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <div className="flex items-center space-x-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-[#14161a] border border-[#20232a] text-[#a1a1aa] hover:text-[#ccff00] hover:border-[#ccff00] transition-all"
                          title="View Repository"
                        >
                          <Github className="w-3.5 h-3.5" />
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
    </section>
  );
}
