"use client";

import React, { useState } from "react";
import { portfolioService } from "../services/portfolioService";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    botField: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus({ type: "error", message: "Please fill in all required fields." });
      return;
    }

    setLoading(true);
    setStatus({ type: null, message: "" });

    try {
      await portfolioService.sendContactMessage(formData);
      setStatus({
        type: "success",
        message: "Thank you for reaching out! Your message was received successfully.",
      });
      setFormData({ name: "", email: "", subject: "", message: "", botField: "" });
    } catch (err: any) {
      const errMsg =
        err.response?.data?.message ||
        "An error occurred while sending your message. Please try again later.";
      setStatus({ type: "error", message: errMsg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 sm:p-10 rounded-3xl bg-[#111317] border border-[#20232a] shadow-card">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Anti-spam honeypot */}
        <input
          type="text"
          name="botField"
          value={formData.botField}
          onChange={(e) => setFormData({ ...formData, botField: e.target.value })}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-mono text-[#a1a1aa] mb-1.5 uppercase">
              Your Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Alex Rivera"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-[#f4f4f5] placeholder-[#52525b] focus:outline-none focus:border-[#ccff00] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[#a1a1aa] mb-1.5 uppercase">
              Your Email *
            </label>
            <input
              type="email"
              required
              placeholder="alex@company.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-[#f4f4f5] placeholder-[#52525b] focus:outline-none focus:border-[#ccff00] transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-[#a1a1aa] mb-1.5 uppercase">
            Subject *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Full-Time Software Engineer Opportunity"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-[#f4f4f5] placeholder-[#52525b] focus:outline-none focus:border-[#ccff00] transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-[#a1a1aa] mb-1.5 uppercase">
            Message *
          </label>
          <textarea
            required
            rows={5}
            placeholder="Tell me about your team, project, or opportunity..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-[#f4f4f5] placeholder-[#52525b] focus:outline-none focus:border-[#ccff00] transition-colors resize-none"
          ></textarea>
        </div>

        {/* Feedback message */}
        {status.type && (
          <div
            className={`p-3.5 rounded-xl border flex items-center space-x-2.5 text-xs ${
              status.type === "success"
                ? "bg-[#141b12] border-[#ccff00]/40 text-[#d4ff4d]"
                : "bg-[#1b1214] border-red-500/40 text-red-300"
            }`}
          >
            {status.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-[#ccff00] flex-shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
            )}
            <span>{status.message}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs font-mono tracking-wider uppercase hover:bg-[#bceb00] hover:shadow-neon transition-all disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
