"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/config/site";
import { SectionHeader } from "@/components/shared/section-header";

function TestimonialCard({
  testimonial,
  index,
  isActive,
}: {
  testimonial: typeof testimonials[0];
  index: number;
  isActive: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className={`relative p-6 rounded-2xl border transition-all duration-500 group card-hover ${
        isActive
          ? "border-[var(--color-gold)]/50 bg-gradient-to-br from-[var(--color-gold)]/10 to-transparent"
          : "border-[var(--border-color)] bg-[var(--bg-card)]/60"
      }`}
    >
      {/* Quote icon */}
      <div className="absolute top-4 left-4 opacity-20 group-hover:opacity-40 transition-opacity">
        <Quote size={24} className="text-[var(--color-gold)]" />
      </div>

      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={12} className="text-[var(--color-gold)] fill-[var(--color-gold)]" />
        ))}
      </div>

      {/* Text */}
      <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6 font-arabic">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        {/* Avatar placeholder */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-gold)] flex items-center justify-center text-white font-display text-sm font-bold flex-shrink-0">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">{testimonial.name}</p>
          <p className="text-xs text-[var(--text-muted)]">{testimonial.location}</p>
        </div>
      </div>

      {/* Bottom glow on active */}
      {isActive && (
        <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[var(--color-gold)]/50 to-transparent" />
      )}
    </motion.div>
  );
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" ref={ref} className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-primary)]/5 to-transparent" />
      <div className="absolute inset-0 pattern-bg" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="آراء المستخدمين"
          title="يثقون بإصلاح"
          subtitle="أكثر من نصف مليون مستخدم اختاروا إصلاح رفيقاً لرحلتهم الروحية"
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={t.name}
              testimonial={t}
              index={i}
              isActive={i === activeIndex}
            />
          ))}
        </motion.div>

        {/* Indicator dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === activeIndex ? "w-8 bg-[var(--color-gold)]" : "w-2 bg-[var(--border-color)]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
