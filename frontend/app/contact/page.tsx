"use client";

import React from "react";
import ContactForm from "../../components/ContactForm";
import { Mail, MapPin, Phone, Github, Linkedin, MessageSquare } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center space-x-2 font-mono text-xs text-[#ccff00] tracking-wider uppercase mb-2">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Get In Touch</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f5]">
          Let's Start a Conversation
        </h1>
        <p className="text-xs sm:text-sm text-[#a1a1aa] mt-3 leading-relaxed">
          I am currently open to new software developer, full-stack, and AI engineering opportunities. Feel free to reach out via the form or through direct channels.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Contact Info (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 rounded-3xl bg-[#111317] border border-[#20232a] shadow-card space-y-6">
            <h2 className="text-base font-bold text-white tracking-tight">
              Direct Contact Details
            </h2>

            <div className="space-y-4 text-xs font-mono">
              <a
                href="mailto:ryakalapraveen4@gmail.com"
                className="flex items-center space-x-3 p-3.5 rounded-xl bg-[#16181f] border border-[#232630] hover:border-[#ccff00] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#14161a] flex items-center justify-center text-[#ccff00]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-[#71717a] uppercase">Email</div>
                  <div className="text-[#f4f4f5] group-hover:text-[#ccff00] transition-colors">
                    ryakalapraveen4@gmail.com
                  </div>
                </div>
              </a>

              <div className="flex items-center space-x-3 p-3.5 rounded-xl bg-[#16181f] border border-[#232630]">
                <div className="w-8 h-8 rounded-lg bg-[#14161a] flex items-center justify-center text-[#ccff00]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-[#71717a] uppercase">Location</div>
                  <div className="text-[#f4f4f5]">Hyderabad, India (Open to Remote / Relocation)</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3.5 rounded-xl bg-[#16181f] border border-[#232630]">
                <div className="w-8 h-8 rounded-lg bg-[#14161a] flex items-center justify-center text-[#ccff00]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-[#71717a] uppercase">Phone</div>
                  <div className="text-[#f4f4f5]">+91 9963983504</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1e2129]">
              <div className="text-[11px] font-mono text-[#71717a] uppercase mb-3">
                Social Profiles
              </div>
              <div className="flex items-center space-x-3">
                <a
                  href="https://github.com/praveen01-pr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#16181f] border border-[#232630] text-[#a1a1aa] hover:text-[#ccff00] hover:border-[#ccff00] transition-all"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/praveenprakash04"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#16181f] border border-[#232630] text-[#a1a1aa] hover:text-[#ccff00] hover:border-[#ccff00] transition-all"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Working Form (7 cols) */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
