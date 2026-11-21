"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { portfolioService } from "../../../services/portfolioService";
import { Project } from "../../../types";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Calendar,
  Layers,
  Sparkles,
  CheckCircle2,
  Share2
} from "lucide-react";
import Link from "next/link";

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    portfolioService
      .getProjectBySlug(slug)
      .then(setProject)
      .catch((err) => {
        console.error(err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const copyUrl = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="pt-36 pb-24 max-w-4xl mx-auto px-4 text-center font-mono text-xs text-[#a1a1aa]">
        Loading project architecture details...
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="pt-36 pb-24 max-w-4xl mx-auto px-4 text-center space-y-4">
        <h1 className="text-2xl font-bold text-white">Project Not Found</h1>
        <p className="text-xs text-[#a1a1aa]">
          Could not find project matching slug: <span className="font-mono text-[#ccff00]">{slug}</span>
        </p>
        <Link
          href="/projects"
          className="inline-flex items-center space-x-2 text-xs font-mono text-[#ccff00] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6">
      {/* Back button */}
      <Link
        href="/projects"
        className="inline-flex items-center space-x-2 text-xs font-mono text-[#a1a1aa] hover:text-[#ccff00] transition-colors mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Projects Catalogue</span>
      </Link>

      {/* Header */}
      <div className="space-y-4 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          {project.featured && (
            <span className="px-3 py-1 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/30 text-[11px] font-mono font-bold text-[#ccff00]">
              Featured Architecture
            </span>
          )}
          <span className="text-xs font-mono text-[#71717a]">
            Updated {new Date(project.updatedAt || project.createdAt).toLocaleDateString()}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f5]">
          {project.title}
        </h1>

        <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* Action Buttons Bar */}
      <div className="flex flex-wrap items-center gap-3 py-4 border-y border-[#20232a] mb-8">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#14161a] border border-[#252830] text-xs font-mono text-[#f4f4f5] hover:border-[#ccff00] hover:text-[#ccff00] transition-all"
          >
            <Github className="w-4 h-4" />
            <span>View Source on GitHub</span>
          </a>
        )}

        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#ccff00] text-[#0a0b0d] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#bceb00] hover:shadow-neon transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Launch Live Demo</span>
          </a>
        )}

        <button
          onClick={copyUrl}
          className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-[#14161a] border border-[#252830] text-xs font-mono text-[#a1a1aa] hover:text-white transition-all ml-auto"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{copied ? "Copied Link!" : "Share"}</span>
        </button>
      </div>

      {/* Hero Image */}
      {project.imageUrl && (
        <div className="rounded-3xl overflow-hidden border border-[#20232a] bg-[#16181f] mb-10 shadow-card">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full max-h-[440px] object-cover object-center"
          />
        </div>
      )}

      {/* Detailed Technical Description */}
      <div className="p-8 sm:p-10 rounded-3xl bg-[#111317] border border-[#20232a] space-y-6 mb-10 shadow-card">
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-[#ccff00]" />
          <span>Technical Architecture & Implementation</span>
        </h2>
        <div className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed space-y-4">
          <p>{project.detailedDescription || project.description}</p>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="p-8 sm:p-10 rounded-3xl bg-[#111317] border border-[#20232a] space-y-4 shadow-card">
        <h3 className="text-sm font-mono font-semibold text-[#ccff00] uppercase tracking-wider flex items-center space-x-2">
          <Layers className="w-4 h-4" />
          <span>Technologies & Frameworks Utilized</span>
        </h3>
        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies?.map((tech) => (
            <div
              key={tech}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#16181e] border border-[#252830] text-xs font-mono text-[#f4f4f5]"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#ccff00]" />
              <span>{tech}</span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
