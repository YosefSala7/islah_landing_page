"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Download, Star, Shield, Zap } from "lucide-react";
import { siteConfig } from "@/config/site";

const benefits = [
  { icon: Shield, text: "آمن ومجاني بالكامل" },
  { icon: Zap, text: "يعمل بدون إنترنت" },
  { icon: Star, text: "تقييم 4.9 في المتاجر" },
];

export function DownloadSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="download" ref={ref} className="py-24 relative overflow-hidden">
      {/* Rich background - Dark Blue */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#1e3a8a] to-[#0f172a]" />
      <div className="absolute inset-0 star-pattern opacity-30" />

      {/* Radial glow - Dark Blue */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[600px] rounded-full bg-[#1d4ed8]/15 blur-[100px]" />
      </div>

      {/* Rotating ornament */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-10 pointer-events-none"
      >
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <circle cx="100" cy="100" r="95" stroke="#c9a227" strokeWidth="0.5" />
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 22.5 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={100 + 95 * Math.cos(angle)}
                y1={100 + 95 * Math.sin(angle)}
                x2={100 - 95 * Math.cos(angle)}
                y2={100 - 95 * Math.sin(angle)}
                stroke="#c9a227"
                strokeWidth="0.2"
              />
            );
          })}
          {[20, 40, 60, 80].map((r) => (
            <circle
              key={r}
              cx="100"
              cy="100"
              r={r}
              stroke="#c9a227"
              strokeWidth="0.3"
              fill="none"
            />
          ))}
        </svg>
      </motion.div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#c9a227]/40 bg-[#c9a227]/15 backdrop-blur-sm mb-8"
        >
          <Download size={14} className="text-[#c9a227]" />
          <span className="text-[#c9a227] text-sm font-arabic">
            حمّل التطبيق الآن
          </span>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <h2 className="text-5xl sm:text-6xl font-display font-bold text-white mb-4">
            ابدأ رحلتك الروحية
          </h2>
          <div className="text-4xl sm:text-5xl font-display text-gold-gradient font-bold mb-6">
            مع إصلاح اليوم
          </div>
          <p className="text-white/70 text-lg max-w-lg mx-auto mb-10 font-arabic leading-relaxed">
            انضم إلى أكثر من نصف مليون مسلم يستخدمون إصلاح يومياً لتعزيز حياتهم
            الروحية
          </p>
        </motion.div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-6 mb-10"
        >
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.text}
                className="flex items-center gap-2 text-white/80"
              >
                <Icon size={14} className="text-[#c9a227]" />
                <span className="text-sm font-arabic">{b.text}</span>
              </div>
            );
          })}
        </motion.div>

        {/* Download Buttons */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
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
              <p className="text-white font-semibold text-sm">Android V8a</p>
            </div>
          </motion.a>

          {/* زر تحميل نسخة FAT */}
          <motion.a
            href="https://docs.google.com/uc?export=download&id=11EgezhRbEaDZPzg3uMhgUM_k0YkpP2k4" // رابط التحميل المباشر الفوري
            target="_blank" // لفتح التحميل في الخلفية أو صفحة جديدة دون مغادرة موقعك
            rel="noopener noreferrer" // حماية أمنية ضرورية عند استخدام target="_blank"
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
              <p className="text-[#c9a227] font-semibold text-sm">FAT APK</p>
            </div>
          </motion.a>
        </motion.div>

        {/* QR hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-6 text-white/40 text-xs font-arabic"
        >
          مجاني للتحميل · بدون إعلانات
        </motion.p>
      </div>
    </section>
  );
}
