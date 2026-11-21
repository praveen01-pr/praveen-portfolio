"use client";

import React from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

export interface ToastProps {
  type: "success" | "error" | "info";
  message: string;
  onClose?: () => void;
}

export default function Toast({ type, message, onClose }: ToastProps) {
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center space-x-3 px-4 py-3 rounded-xl border shadow-card backdrop-blur-md animate-in slide-in-from-bottom-5 duration-300 ${
        type === "success"
          ? "bg-[#121417]/95 border-[#ccff00]/40 text-[#f4f4f5]"
          : "bg-[#181113]/95 border-red-500/40 text-red-100"
      }`}
    >
      {type === "success" ? (
        <CheckCircle2 className="w-4 h-4 text-[#ccff00] flex-shrink-0" />
      ) : (
        <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
      )}
      <span className="text-xs font-medium">{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="text-[#71717a] hover:text-white transition-colors ml-2"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
