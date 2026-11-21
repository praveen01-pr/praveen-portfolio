"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authService } from "../../../services/authService";
import { Lock, User, ArrowRight, ShieldCheck, AlertCircle, Loader2 } from "lucide-react";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [credentials, setCredentials] = useState({ username: "admin", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authService.isAuthenticated()) {
      router.push("/admin/dashboard");
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await authService.login(credentials);
      router.push("/admin/dashboard");
    } catch (err: any) {
      const msg =
        err.response?.data?.message ||
        "Invalid administrator credentials. Please check your username and password.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 pb-12">
      <div className="max-w-md w-full space-y-8">
        {/* Card Header */}
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#14161a] border border-[#252830] mx-auto flex items-center justify-center text-[#ccff00] shadow-neon-sm">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Admin Authentication
          </h1>
          <p className="text-xs font-mono text-[#71717a]">
            Access portfolio administrative control center
          </p>
        </div>

        {/* Form Card */}
        <div className="p-8 rounded-3xl bg-[#111317] border border-[#20232a] shadow-card">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3.5 rounded-xl bg-[#1c1214] border border-red-500/40 text-red-300 text-xs flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1.5">
                Username / Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#71717a] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="admin"
                  value={credentials.username}
                  onChange={(e) =>
                    setCredentials({ ...credentials, username: e.target.value })
                  }
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-[#f4f4f5] focus:outline-none focus:border-[#ccff00] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#71717a] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={credentials.password}
                  onChange={(e) =>
                    setCredentials({ ...credentials, password: e.target.value })
                  }
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-[#f4f4f5] focus:outline-none focus:border-[#ccff00] transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs font-mono uppercase tracking-wider hover:bg-[#bceb00] hover:shadow-neon transition-all disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#1e2129] text-center">
            <Link
              href="/"
              className="text-xs font-mono text-[#71717a] hover:text-[#ccff00] transition-colors"
            >
              Return to Public Portfolio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
