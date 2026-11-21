"use client";

import React, { useEffect, useState } from "react";
import { portfolioService } from "../../services/portfolioService";
import { Profile } from "../../types";
import { User, Terminal, BookOpen, MapPin, Award, CheckCircle2, FileDown } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    portfolioService.getProfile().then(setProfile).catch(console.error);
  }, []);

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center space-x-2 font-mono text-xs text-[#ccff00] tracking-wider uppercase mb-2">
          <User className="w-3.5 h-3.5" />
          <span>About Me</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f5]">
          Praveen Prakash
        </h1>
        <p className="text-base text-[#a1a1aa] mt-3 font-mono">
          AI Engineer | Full Stack Developer | Software Developer
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Bio & Core Tenets (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          <div className="p-8 sm:p-10 rounded-3xl bg-[#111317] border border-[#20232a] shadow-card space-y-6">
            <h2 className="text-xl font-bold text-white tracking-tight">
              Professional Biography
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-[#a1a1aa] leading-relaxed">
              <p>
                I am a Computer Science graduate specializing in Data Science from Malla Reddy University (Graduated May 2026 with an 8.7 CGPA). My technical passion lies at the intersection of scalable backend engineering and applied artificial intelligence.
              </p>
              <p>
                Throughout my academic journey and practical industry internship at GPA for Educational Services, I built production-ready applications combining Java Spring Boot, React, Next.js, and Python. I have designed end-to-end machine learning pipelines involving Vision Transformers (ViT), GPT-2 text generation, and parameter-efficient LoRA fine-tuning for specialized multi-modal tasks.
              </p>
              <p>
                Whether architecting RESTful microservices with Spring Boot and MongoDB or creating responsive, fluid frontends with Next.js and Tailwind CSS, I focus on clean code, modular architecture, and measurable performance.
              </p>
            </div>

            <div className="pt-6 border-t border-[#1e2129] flex flex-wrap gap-4">
              <a
                href="/Praveen_Prakash_Resume.pdf"
                download
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs font-mono uppercase tracking-wider hover:bg-[#bceb00] hover:shadow-neon transition-all"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#16181e] border border-[#252830] text-[#f4f4f5] text-xs font-mono uppercase tracking-wider hover:border-[#ccff00] hover:text-[#ccff00] transition-all"
              >
                <span>Get in Touch</span>
              </Link>
            </div>
          </div>

          {/* Target Roles & Specialties */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-[#111317] border border-[#20232a]">
              <h3 className="text-sm font-mono font-semibold text-[#ccff00] uppercase tracking-wider mb-4 flex items-center space-x-2">
                <Terminal className="w-4 h-4" />
                <span>Target Roles</span>
              </h3>
              <ul className="space-y-2 text-xs text-[#d4d4d8]">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ccff00]" />
                  <span>AI Engineer & ML Developer</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ccff00]" />
                  <span>Full Stack Developer (Java + React)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ccff00]" />
                  <span>Backend Software Engineer (Spring Boot)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ccff00]" />
                  <span>Data Analyst & BI Specialist</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-3xl bg-[#111317] border border-[#20232a]">
              <h3 className="text-sm font-mono font-semibold text-[#ccff00] uppercase tracking-wider mb-4 flex items-center space-x-2">
                <BookOpen className="w-4 h-4" />
                <span>Languages</span>
              </h3>
              <ul className="space-y-2 text-xs text-[#d4d4d8]">
                <li className="flex items-center justify-between">
                  <span>English</span>
                  <span className="font-mono text-[#71717a]">Professional Working</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Telugu</span>
                  <span className="font-mono text-[#71717a]">Native / Fluent</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Hindi</span>
                  <span className="font-mono text-[#71717a]">Conversational</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column: Quick Profile Card (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-8 rounded-3xl bg-[#111317] border border-[#20232a] text-center shadow-card">
            <div className="w-28 h-28 mx-auto mb-6 rounded-full bg-[#16181f] border-2 border-[#ccff00] p-1 flex items-center justify-center overflow-hidden shadow-neon-sm">
              <img
                src="/images/praveen-avatar.svg"
                alt="Praveen Prakash"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <h3 className="text-lg font-bold text-white">R. Praveen Prakash</h3>
            <p className="text-xs font-mono text-[#ccff00] mt-1">Hyderabad, India</p>

            <div className="mt-6 pt-6 border-t border-[#1e2129] space-y-3 text-left text-xs font-mono text-[#a1a1aa]">
              <div className="flex justify-between">
                <span className="text-[#71717a]">Degree:</span>
                <span className="text-[#f4f4f5]">B.Tech CSE (Data Science)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71717a]">CGPA:</span>
                <span className="text-[#ccff00] font-bold">8.7 / 10.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71717a]">Graduation:</span>
                <span className="text-[#f4f4f5]">May 2026</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71717a]">University:</span>
                <span className="text-[#f4f4f5]">Malla Reddy University</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
