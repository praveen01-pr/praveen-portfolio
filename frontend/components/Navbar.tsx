"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  FileDown,
  Lock,
  Terminal,
  ExternalLink,
  ChevronRight
} from "lucide-react";

const NAV_LINKS = [
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "Education", href: "/education" },
  { name: "Certifications", href: "/certifications" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isAdmin = pathname.startsWith("/admin");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0b0d]/85 backdrop-blur-md border-b border-[#20232a] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#14161a] border border-[#252830] flex items-center justify-center font-mono font-bold text-sm text-[#ccff00] group-hover:border-[#ccff00] transition-colors shadow-sm">
              PP
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight text-[#f4f4f5] group-hover:text-[#ccff00] transition-colors">
                Praveen Prakash
              </span>
              <span className="text-[10px] font-mono text-[#71717a] flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00] inline-block mr-1.5 animate-pulse"></span>
                AI & Full Stack
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          {!isAdmin && (
            <nav className="hidden md:flex items-center space-x-1 border border-[#20232a] bg-[#121417]/80 backdrop-blur-md px-3 py-1.5 rounded-full">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      isActive
                        ? "bg-[#ccff00] text-[#0a0b0d] font-semibold shadow-neon-sm"
                        : "text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href="/Praveen_Prakash_Resume.pdf"
              download="Praveen_Prakash_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 text-xs font-mono font-medium px-3.5 py-2 rounded-lg bg-[#14161a] border border-[#252830] text-[#f4f4f5] hover:border-[#ccff00] hover:text-[#ccff00] transition-all"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            <Link
              href="/admin/login"
              title="Admin Portal"
              className="p-2 rounded-lg bg-[#14161a] border border-[#252830] text-[#71717a] hover:text-[#ccff00] hover:border-[#ccff00] transition-all"
            >
              <Lock className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-[#14161a] border border-[#252830] text-[#a1a1aa] hover:text-[#f4f4f5]"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-[#0e1013] border-b border-[#20232a] px-4 pt-3 pb-6 mt-3 space-y-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium ${
                pathname === link.href
                  ? "bg-[#ccff00] text-[#0a0b0d] font-bold"
                  : "text-[#a1a1aa] hover:bg-white/5 hover:text-[#f4f4f5]"
              }`}
            >
              <span>{link.name}</span>
              <ChevronRight className="w-4 h-4 opacity-70" />
            </Link>
          ))}
          <div className="pt-3 border-t border-[#20232a] flex flex-col space-y-2">
            <a
              href="/Praveen_Prakash_Resume.pdf"
              download
              className="flex items-center justify-center space-x-2 px-3 py-2.5 rounded-lg bg-[#14161a] border border-[#252830] text-xs font-mono text-[#ccff00]"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
            <Link
              href="/admin/login"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center space-x-2 px-3 py-2 rounded-lg text-xs font-mono text-[#71717a] hover:text-white"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
