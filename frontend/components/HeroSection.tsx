"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
  Cpu,
  Layers,
  Database,
  Code
} from "lucide-react";
import { Profile } from "../types";

interface HeroSectionProps {
  profile: Profile | null;
}

export default function HeroSection({ profile }: HeroSectionProps) {
  const name = profile?.name || "Praveen Prakash";
  const title = profile?.title || "AI Engineer | Full Stack Developer | Software Developer";
  const bio = profile?.bio || "I am a Computer Science graduate specializing in Data Science from Malla Reddy University (Graduated May 2026), interested in building intelligent applications, scalable web platforms, and AI-powered solutions.";

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background neon ambient blur */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[650px] h-[320px] bg-[#ccff00]/5 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Availability Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#14161a] border border-[#252830] mb-8">
          <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-ping" />
          <span className="w-2 h-2 rounded-full bg-[#ccff00] -ml-4" />
          <span className="text-xs font-mono text-[#a1a1aa]">
            Available for immediate opportunities in Hyderabad / Remote
          </span>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main Hero Card (8 cols) */}
          <div className="lg:col-span-8 rounded-3xl bg-[#111317] border border-[#20232a] p-8 md:p-12 flex flex-col justify-between shadow-card relative overflow-hidden group hover:border-[#2e3440] transition-all">
            {/* Corner aesthetic accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#ccff00]/10 to-transparent rounded-bl-full pointer-events-none" />

            <div>
              <div className="flex items-center space-x-2 font-mono text-xs text-[#ccff00] tracking-wider uppercase mb-3">
                <Terminal className="w-3.5 h-3.5" />
                <span>Full-Stack & Machine Learning</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#f4f4f5] leading-[1.1] mb-6">
                Hi, I'm <span className="text-[#ccff00]">{name}</span>.
                <br />
                <span className="text-[#a1a1aa] font-medium text-2xl sm:text-4xl lg:text-5xl">
                  Building intelligent, resilient software systems.
                </span>
              </h1>

              <p className="text-[#a1a1aa] text-sm sm:text-base leading-relaxed max-w-2xl mb-8">
                {bio}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#1e2129]">
              <Link
                href="/projects"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs tracking-wide uppercase hover:bg-[#bceb00] hover:shadow-neon transition-all"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-[#16181e] border border-[#252830] text-[#f4f4f5] font-medium text-xs tracking-wide uppercase hover:border-[#ccff00] hover:text-[#ccff00] transition-all"
              >
                <span>Get in Touch</span>
              </Link>

              <a
                href="/Praveen_Prakash_Resume.pdf"
                download
                className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl bg-[#14161a] border border-[#20232a] text-[#a1a1aa] font-mono text-xs hover:text-[#f4f4f5] hover:border-[#353840] transition-all"
              >
                <FileDown className="w-4 h-4 text-[#ccff00]" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Side Info Cards (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Quick Metrics Bento Card */}
            <div className="rounded-3xl bg-[#111317] border border-[#20232a] p-6 flex flex-col justify-between hover:border-[#2e3440] transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-[#71717a] uppercase">Key Highlights</span>
                <Sparkles className="w-4 h-4 text-[#ccff00]" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 rounded-2xl bg-[#14161a] border border-[#20232a]">
                  <div className="text-2xl font-bold font-mono text-[#ccff00]">8.7</div>
                  <div className="text-[11px] text-[#71717a] mt-0.5 font-sans">B.Tech CGPA</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#14161a] border border-[#20232a]">
                  <div className="text-2xl font-bold font-mono text-[#f4f4f5]">6 Mos</div>
                  <div className="text-[11px] text-[#71717a] mt-0.5 font-sans">Internship Exp</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#14161a] border border-[#20232a]">
                  <div className="text-2xl font-bold font-mono text-[#f4f4f5]">4+</div>
                  <div className="text-[11px] text-[#71717a] mt-0.5 font-sans">Featured Apps</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#14161a] border border-[#20232a]">
                  <div className="text-2xl font-bold font-mono text-[#ccff00]">24+</div>
                  <div className="text-[11px] text-[#71717a] mt-0.5 font-sans">Tech Skills</div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-[#1e2129] flex items-center justify-between text-xs text-[#a1a1aa]">
                <span className="text-[11px] text-[#71717a]">Education:</span>
                <span className="font-medium text-white text-[11px]">Malla Reddy Univ (2026)</span>
              </div>
            </div>

            {/* Core Tech Stack Pill Bento */}
            <div className="rounded-3xl bg-[#111317] border border-[#20232a] p-6 hover:border-[#2e3440] transition-all flex-1 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-[#71717a] uppercase block mb-3">
                  Core Technologies
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Java",
                    "Spring Boot",
                    "React",
                    "Next.js",
                    "Python",
                    "Vision Transformer",
                    "GPT-2 / LoRA",
                    "MongoDB",
                    "REST APIs"
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-[#16181e] border border-[#242730] text-[11px] font-mono text-[#e4e4e7] hover:border-[#ccff00]/40 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 mt-4 border-t border-[#1e2129] flex items-center justify-between">
                <span className="text-xs font-mono text-[#71717a]">Profiles:</span>
                <div className="flex items-center space-x-2">
                  <a
                    href="https://github.com/praveen01-pr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-[#14161a] border border-[#20232a] text-[#a1a1aa] hover:text-[#ccff00] hover:border-[#ccff00] transition-all"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/praveenprakash04"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-[#14161a] border border-[#20232a] text-[#a1a1aa] hover:text-[#ccff00] hover:border-[#ccff00] transition-all"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="mailto:ryakalapraveen4@gmail.com"
                    className="p-2 rounded-lg bg-[#14161a] border border-[#20232a] text-[#a1a1aa] hover:text-[#ccff00] hover:border-[#ccff00] transition-all"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
