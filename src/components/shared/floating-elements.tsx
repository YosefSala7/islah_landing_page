"use client";

import React from "react";
import { motion } from "framer-motion";

export function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Top-right geometric ornament */}
      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [1, 1.05, 1],
        }}
        transition={{
          rotate: { duration: 120, repeat: Infinity, ease: "linear" },
          scale: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -top-20 -right-20 w-64 h-64 opacity-5"
      >
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 100 + 90 * Math.cos(angle);
            const y1 = 100 + 90 * Math.sin(angle);
            return (
              <g key={i}>
                <line x1="100" y1="100" x2={x1} y2={y1} stroke="#c9a227" strokeWidth="0.5" />
                <circle cx={x1} cy={y1} r="3" fill="#c9a227" />
              </g>
            );
          })}
          <circle cx="100" cy="100" r="90" stroke="#c9a227" strokeWidth="0.5" fill="none" />
          <circle cx="100" cy="100" r="60" stroke="#c9a227" strokeWidth="0.3" fill="none" />
          <circle cx="100" cy="100" r="30" stroke="#c9a227" strokeWidth="0.3" fill="none" />
        </svg>
      </motion.div>

      {/* Bottom-left ornament */}
      <motion.div
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-20 -left-20 w-48 h-48 opacity-4"
      >
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * 45 * Math.PI) / 180;
            const x1 = 100 + 80 * Math.cos(angle);
            const y1 = 100 + 80 * Math.sin(angle);
            const x2 = 100 + 80 * Math.cos(angle + Math.PI);
            const y2 = 100 + 80 * Math.sin(angle + Math.PI);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1a6b47" strokeWidth="0.5" />;
          })}
          <circle cx="100" cy="100" r="80" stroke="#1a6b47" strokeWidth="0.5" fill="none" />
          <circle cx="100" cy="100" r="50" stroke="#1a6b47" strokeWidth="0.3" fill="none" />
        </svg>
      </motion.div>
    </div>
  );
}
