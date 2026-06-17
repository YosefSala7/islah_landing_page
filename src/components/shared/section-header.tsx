"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeader({ badge, title, subtitle, centered = true }: SectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      {badge && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className={`mb-4 ${centered ? "flex justify-center" : ""}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10">
            <div className="w-1 h-1 rounded-full bg-[var(--color-gold)] animate-pulse" />
            <span className="text-[var(--color-gold)] text-xs font-arabic tracking-wide">{badge}</span>
          </div>
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[var(--text-primary)] leading-tight mb-4"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[var(--text-muted)] text-base leading-relaxed font-arabic"
        >
          {subtitle}
        </motion.p>
      )}

      {/* Ornament */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.3 }}
        className={`mt-6 ${centered ? "flex justify-center" : ""}`}
      >
        <div className="flex items-center gap-3 w-32">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[var(--color-gold)]/60" />
          <div className="text-[var(--color-gold)] text-xl font-display">✦</div>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[var(--color-gold)]/60" />
        </div>
      </motion.div>
    </div>
  );
}
