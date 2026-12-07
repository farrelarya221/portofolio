"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key="toast"
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.94 }}
          transition={{ duration: 0.2 }}
          role="status"
          aria-live="polite"
          style={{
            background: "var(--au-green)",
            color: "var(--au-ink)",
            border: "3px solid var(--au-ink)",
            boxShadow: "5px 5px 0 var(--au-pink)",
          }}
          className="fixed left-6 bottom-6 z-[9600] flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-extrabold"
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
