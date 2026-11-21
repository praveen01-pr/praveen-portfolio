import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail, MapPin, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#20232a] bg-[#090a0c] text-[#a1a1aa] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-md bg-[#14161a] border border-[#252830] flex items-center justify-center font-mono font-bold text-xs text-[#ccff00]">
                PP
              </div>
              <span className="text-white font-semibold tracking-tight text-sm">
                Praveen Prakash
              </span>
            </div>
            <p className="text-xs text-[#71717a] max-w-sm leading-relaxed">
              AI Engineer & Full-Stack Developer specializing in Python, Java Spring Boot, React, Next.js, and Machine Learning. Focused on building high-performance, intelligent digital platforms.
            </p>
            <div className="flex items-center space-x-2 text-xs text-[#71717a] font-mono pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#ccff00]" />
              <span>Hyderabad, India</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-semibold text-white tracking-wider uppercase">
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/about" className="hover:text-[#ccff00] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#ccff00] transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-[#ccff00] transition-colors">
                  Skills
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-[#ccff00] transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#ccff00] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-semibold text-white tracking-wider uppercase">
              Connect
            </h4>
            <div className="flex items-center space-x-3 pt-1">
              <a
                href="https://github.com/praveen01-pr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#14161a] border border-[#252830] flex items-center justify-center text-[#a1a1aa] hover:text-[#ccff00] hover:border-[#ccff00] transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/praveenprakash04"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#14161a] border border-[#252830] flex items-center justify-center text-[#a1a1aa] hover:text-[#ccff00] hover:border-[#ccff00] transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:ryakalapraveen4@gmail.com"
                className="w-8 h-8 rounded-lg bg-[#14161a] border border-[#252830] flex items-center justify-center text-[#a1a1aa] hover:text-[#ccff00] hover:border-[#ccff00] transition-all"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <p className="text-[11px] text-[#71717a] pt-2 font-mono">
              ryakalapraveen4@gmail.com
            </p>
          </div>
        </div>

        <div className="border-t border-[#1a1c22] pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#71717a] font-mono">
          <p>© {new Date().getFullYear()} Praveen Prakash. All rights reserved.</p>
          <div className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Built with Spring Boot & Next.js</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00] inline-block ml-1"></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
