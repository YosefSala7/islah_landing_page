"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PhoneMockup } from "@/components/shared/phone-mockup";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 * i,
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
};

type Particle = {
  id: number;
  left: string;
  top: string;
  opacity: number;
  duration: number;
  delay: number;
};

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  const { scrollYProgress } = useScroll({ target: containerRef });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (mounted) {
      const newParticles = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        left: `${10 + Math.random() * 80}%`,
        top: `${10 + Math.random() * 80}%`,
        opacity: 0.2 + Math.random() * 0.4,
        duration: 3 + Math.random() * 4,
        delay: Math.random() * 4,
      }));
      setParticles(newParticles);
    }
  }, [mounted]);

  if (!mounted) {
    return (
      <section className="relative min-h-screen flex items-center justify-center bg-[#0f172a]">
        <div className="text-white text-xl">جاري التحميل...</div>
      </section>
    );
  }

  return (
    <section
      id="home"
      ref={containerRef}
      suppressHydrationWarning
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Multi-layer background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1a2e] via-[#0d1f3c] to-[#0a1525]" />

      {/* Radial glow center */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[800px] h-[800px] rounded-full bg-[#1e40af]/20 blur-[120px]" />
      </div>
      <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-[#3b82f6]/10 blur-[80px]" />
      <div className="absolute bottom-1/3 left-1/4 w-48 h-48 rounded-full bg-[#c9a227]/8 blur-[60px]" />

      {/* Geometric pattern overlay */}
      <div className="absolute inset-0 star-pattern opacity-40" />

      {/* Rotating geometric ornament - background */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] opacity-20 pointer-events-none"
      >
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <circle cx="100" cy="100" r="98" stroke="#c9a227" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="80" stroke="#c9a227" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="60" stroke="#c9a227" strokeWidth="0.5" />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * 45 * Math.PI) / 180;
            const x1 = 100 + 98 * Math.cos(angle);
            const y1 = 100 + 98 * Math.sin(angle);
            const x2 = 100 - 98 * Math.cos(angle);
            const y2 = 100 - 98 * Math.sin(angle);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#c9a227"
                strokeWidth="0.3"
              />
            );
          })}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x = 100 + 98 * Math.cos(angle);
            const y = 100 + 98 * Math.sin(angle);
            return <circle key={i} cx={x} cy={y} r="2" fill="#c9a227" />;
          })}
        </svg>
      </motion.div>

      {/* Floating particles - FIXED: using state instead of Math.random directly */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 rounded-full bg-[#c9a227]"
            style={{
              left: particle.left,
              top: particle.top,
              opacity: particle.opacity,
            }}
            animate={{
              y: [0, -30 - Math.random() * 40, 0],
              x: [0, (Math.random() - 0.5) * 30, 0],
              opacity: [0.2, 0.7, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            style={{ y, opacity }}
            className="text-center lg:text-right"
          >
            {/* Bismillah */}
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="mb-6 inline-block"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#c9a227]/30 bg-[#c9a227]/10 backdrop-blur-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-[#c9a227] animate-pulse" />
                <span className="text-[#c9a227] text-sm font-display tracking-wider">
                  بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
                </span>
                <div className="w-1.5 h-1.5 rounded-full bg-[#c9a227] animate-pulse" />
              </div>
            </motion.div>

            {/* App Name */}
            <motion.div
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="mb-4"
            >
              <h1 className="text-7xl max-h-full sm:text-8xl lg:text-9xl font-display font-bold text-gold-gradient leading-none ">
                {siteConfig.nameArabic}
              </h1>
              <p className="text-lg  text-white/50 tracking-[0.4em] uppercase font-body mt-2">
                {siteConfig.name}
              </p>
            </motion.div>

            {/* Tagline */}
            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="text-xl sm:text-2xl text-white font-arabic leading-relaxed mb-4 max-w-lg mx-auto lg:mx-0"
            >
              {siteConfig.tagline}
            </motion.p>

            {/* Description */}
            <motion.p
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="text-base text-white/70 leading-relaxed mb-10 max-w-md mx-auto lg:mx-0"
            >
              رحلتك الروحية تبدأ هنا — مع قرآن، صلاة، وأذكار في كل خطوة من يومك
            </motion.p>

            {/* Star ratings social proof */}
            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="flex items-center justify-center lg:justify-end gap-3 mb-8 px-14 mx-20"
            >
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-[#c9a227] fill-[#c9a227]"
                  />
                ))}
              </div>
              <span className="text-white/80 text-sm">
                <strong>4.9</strong> من أكثر من <strong>50,000</strong> تقييم
              </span>
            </motion.div>

            {/* Download Buttons */}
            <motion.div
              custom={5}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="flex mx-20 flex-col sm:flex-row items-center justify-center lg:justify-end gap-4"
            >
              {/* زر تحميل نسخة V8 */}
              <motion.a
                href="/app-v8.apk"
                download="Islah-v8a.apk" // اسم الملف عند نزوله على جهاز المستخدم
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:border-[#c9a227]/50 hover:bg-white/15 transition-all duration-300 group w-full sm:w-auto"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-7 h-7 text-white/90 fill-current flex-shrink-0"
                >
                  <path d="M7 11h2v2H7zm8 0h2v2h-2zm-3.8 2.2c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7zM12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm6.2 14c-.3.5-.9.7-1.4.4l-1.6-.9c-.6.4-1.3.6-2 .7l-.3 1.8c-.1.6-.6 1-1.2 1s-1.1-.4-1.2-1l-.3-1.8c-.7-.1-1.4-.3-2-.7l-1.6.9c-.5.3-1.1.1-1.4-.4s-.1-1.1.4-1.4l1.6-.9c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2L5.1 8.8c-.5-.3-.7-.9-.4-1.4s.9-.7 1.4-.4l1.6.9c.6-.4 1.3-.6 2-.7l.3-1.8C10.1 4.8 10.6 4.4 11.2 4.4s1.1.4 1.2 1l.3 1.8c.7.1 1.4.3 2 .7l1.6-.9c.5-.3 1.1-.1 1.4.4s.1 1.1-.4 1.4l-1.6.9c.2.6.3 1.3.3 2s-.1 1.4-.3 2l1.6.9c.5.3.7.9.4 1.4z" />
                </svg>
                <div className="text-right">
                  <p className="text-white/60 text-[10px] leading-none mb-1">
                    تحميل للأجهزة القوية والحديثة
                  </p>
                  <p className="text-white font-semibold text-sm">
                    Android V8a
                  </p>
                </div>
              </motion.a>

              {/* زر تحميل نسخة FAT */}
              <motion.a
                href="https://docs.google.com/uc?export=download&id=11EgezhRbEaDZPzg3uMhgUM_k0YkpP2k4" // رابط التحميل المباشر الفوري
                target="_blank" // لفتح التحميل في الخلفية أو صفحة جديدة دون مغادرة موقعك
                rel="noopener noreferrer" // حماية أمنية ضرورية عند استخدام target="_blankدم
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#c9a227]/15 backdrop-blur-sm border border-[#c9a227]/40 hover:border-[#c9a227]/70 hover:bg-[#c9a227]/25 transition-all duration-300 group w-full sm:w-auto"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-7 h-7 text-[#c9a227] fill-current flex-shrink-0"
                >
                  <path d="M7 11h2v2H7zm8 0h2v2h-2zm-3.8 2.2c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7zM12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm6.2 14c-.3.5-.9.7-1.4.4l-1.6-.9c-.6.4-1.3.6-2 .7l-.3 1.8c-.1.6-.6 1-1.2 1s-1.1-.4-1.2-1l-.3-1.8c-.7-.1-1.4-.3-2-.7l-1.6.9c-.5.3-1.1.1-1.4-.4s-.1-1.1.4-1.4l1.6-.9c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2L5.1 8.8c-.5-.3-.7-.9-.4-1.4s.9-.7 1.4-.4l1.6.9c.6-.4 1.3-.6 2-.7l.3-1.8C10.1 4.8 10.6 4.4 11.2 4.4s1.1.4 1.2 1l.3 1.8c.7.1 1.4.3 2 .7l1.6-.9c.5-.3 1.1-.1 1.4.4s.1 1.1-.4 1.4l-1.6.9c.2.6.3 1.3.3 2s-.1 1.4-.3 2l1.6.9c.5.3.7.9.4 1.4z" />
                </svg>
                <div className="text-right">
                  <p className="text-[#c9a227]/70 text-[10px] leading-none mb-1">
                    النسخة الشاملة (للهواتف الاقتصادية والكل)
                  </p>
                  <p className="text-[#c9a227] font-semibold text-sm">
                    FAT APK
                  </p>
                </div>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex justify-center lg:justify-start p-14 m-20"
          >
            <PhoneMockup />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => {
            const el = document.getElementById("features");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span className="text-white/50 text-xs tracking-widest uppercase">
            اكتشف أكثر
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={16} className="text-[#c9a227]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
