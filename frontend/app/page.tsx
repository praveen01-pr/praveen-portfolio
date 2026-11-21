"use client";

import React, { useEffect, useState } from "react";
import HeroSection from "../components/HeroSection";
import FeaturedProjects from "../components/FeaturedProjects";
import SkillsGrid from "../components/SkillsGrid";
import ExperienceTimeline from "../components/ExperienceTimeline";
import ContactForm from "../components/ContactForm";
import { portfolioService } from "../services/portfolioService";
import { Profile, Project, Skill, Experience } from "../types";
import { Sparkles, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPortfolioData() {
      try {
        const [profileData, featuredProjects, allSkills, allExp] =
          await Promise.allSettled([
            portfolioService.getProfile(),
            portfolioService.getFeaturedProjects(),
            portfolioService.getSkills(),
            portfolioService.getExperience(),
          ]);

        if (profileData.status === "fulfilled") setProfile(profileData.value);
        if (featuredProjects.status === "fulfilled")
          setProjects(featuredProjects.value);
        if (allSkills.status === "fulfilled") setSkills(allSkills.value);
        if (allExp.status === "fulfilled") setExperience(allExp.value);
      } catch (err) {
        console.error("Failed to load portfolio dynamic data", err);
      } finally {
        setLoading(false);
      }
    }

    loadPortfolioData();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Dynamic Hero */}
      <HeroSection profile={profile} />

      {/* Featured Projects Showcase */}
      <FeaturedProjects projects={projects} />

      {/* Categorized Skills */}
      <SkillsGrid skills={skills} />

      {/* Experience Timeline */}
      <ExperienceTimeline experienceList={experience} />

      {/* Contact CTA Section */}
      <section className="py-20 border-t border-[#1a1c22]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center space-x-2 font-mono text-xs text-[#ccff00] tracking-wider uppercase">
                <Mail className="w-3.5 h-3.5" />
                <span>Let's Collaborate</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f4f5]">
                Have a project or opportunity in mind?
              </h2>
              <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed">
                I am actively seeking software engineering, full-stack, and AI/ML opportunities. Whether you have an open position, an exciting product to build, or just want to discuss distributed architectures, drop a message.
              </p>
              <div className="pt-2">
                <a
                  href="mailto:ryakalapraveen4@gmail.com"
                  className="inline-flex items-center space-x-2 text-xs font-mono text-[#ccff00] hover:underline"
                >
                  <span>ryakalapraveen4@gmail.com</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
