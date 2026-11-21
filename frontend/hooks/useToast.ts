"use client";

import { useState, useCallback } from "react";

export interface ToastState {
  type: "success" | "error" | "info";
  message: string;
}

export function useToast(duration: number = 3500) {
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback(
    (type: "success" | "error" | "info", message: string) => {
      setToast({ type, message });
      setTimeout(() => {
        setToast(null);
      }, duration);
    },
    [duration]
  );

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  return { toast, showToast, hideToast };
}
