"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BookOpen, Clock, Compass, Heart, Calendar, Search } from "lucide-react";
import { features } from "@/config/site";
import { SectionHeader } from "@/components/shared/section-header";

const iconMap: Record<string, React.ElementType> = {
  BookOpen, Clock, Compass, Heart, Calendar, Search,
};

const colorMap: Record<string, { border: string; bg: string; icon: string; glow: string }> = {
  emerald: { border: "border-emerald-500/30", bg: "bg-emerald-500/10", icon: "text-emerald-400", glow: "rgba(16,185,129,0.15)" },
  gold: { border: "border-yellow-500/30", bg: "bg-yellow-500/10", icon: "text-yellow-400", glow: "rgba(212,160,23,0.15)" },
  blue: { border: "border-blue-500/30", bg: "bg-blue-500/10", icon: "text-blue-400", glow: "rgba(59,130,246,0.15)" },
  rose: { border: "border-rose-500/30", bg: "bg-rose-500/10", icon: "text-rose-400", glow: "rgba(244,63,94,0.15)" },
  purple: { border: "border-purple-500/30", bg: "bg-purple-500/10", icon: "text-purple-400", glow: "rgba(168,85,247,0.15)" },
  amber: { border: "border-amber-500/30", bg: "bg-amber-500/10", icon: "text-amber-400", glow: "rgba(245,158,11,0.15)" },
};

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = iconMap[feature.icon];
  const colors = colorMap[feature.color];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: (index % 3) * 0.1 + Math.floor(index / 3) * 0.2, duration: 0.7 }}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      <div
        className={`relative h-full p-6 rounded-2xl border ${colors.border} bg-[var(--bg-card)]/70 backdrop-blur-sm overflow-hidden cursor-default transition-all duration-500 hover:border-opacity-60`}
        style={{ boxShadow: "0 4px 24px var(--shadow-color)" }}
      >
        {/* Hover glow */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 0%, ${colors.glow}, transparent 70%)` }}
        />

        {/* Top decorative line */}
        <div className={`absolute top-0 left-0 right-0 h-px ${colors.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        <div className={`absolute top-0 right-6 left-6 h-px bg-gradient-to-r from-transparent via-current to-transparent ${colors.icon} opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />

        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl ${colors.bg} ${colors.border} border flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
          {Icon && <Icon size={22} className={colors.icon} />}
        </div>

        {/* Content */}
        <h3 className="text-lg font-display font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--color-gold)] transition-colors duration-300">
          {feature.title}
        </h3>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed font-arabic">
          {feature.description}
        </p>

        {/* Bottom accent */}
        <div className={`absolute bottom-0 right-0 left-0 h-0.5 ${colors.bg} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right`} />
      </div>
    </motion.div>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pattern-grid opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-primary)]/3 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="المميزات"
          title="كل ما تحتاجه في تطبيق واحد"
          subtitle="من القرآن الكريم إلى أوقات الصلاة والأذكار اليومية — إصلاح يرافقك في كل لحظة من يومك"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {features.map((feature, i) => (
            <FeatureCard key={feature.id} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
