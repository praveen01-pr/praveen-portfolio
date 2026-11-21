import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-[#14161a] border border-[#252830] mx-auto flex items-center justify-center font-mono text-2xl font-bold text-[#ccff00] shadow-neon-sm">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Page Not Found
          </h1>
          <p className="text-xs text-[#a1a1aa] leading-relaxed">
            The page you are looking for doesn't exist or has been moved to a different endpoint.
          </p>
        </div>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs font-mono uppercase tracking-wider hover:bg-[#bceb00] hover:shadow-neon transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
