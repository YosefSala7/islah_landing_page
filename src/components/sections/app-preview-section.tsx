"use client";

import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import Image from "next/image";

const screens = [
    {
    id: 1,
    title: "الرئيسية",
    desc: "سهولة الوصول الى كل مميزات التطبيق",
    imageSrc: "/images/Home.jpeg",
    accent: "#10b981",
  },
  {
    id: 2,
    title: "القرآن الكريم",
    desc: "اقرأ القرآن الكريم بخط نسخ جميل مع التلاوة الصوتية",
    imageSrc: "/images/quran_page.jpeg",
    accent: "#10b981",
  },
  {
    id: 3,
    title: "أوقات الصلاة",
    desc: "تتبع الصلوات الخمس مع تنبيهات ذكية حسب موقعك",
    imageSrc: "/images/prayer_tracking.jpeg",
    accent: "#f59e0b",
  },
  {
    id: 5,
    title: "الأذكار والأدعية",
    desc: "أذكار الصباح والمساء مع عداد تسبيح تفاعلي",
    imageSrc: "/images/azkar.jpeg",
    accent: "#a855f7",
  },
  {
    id: 6,
    title: "اتجاه القبلة",
    desc: "بوصلة دقيقة لتحديد اتجاه القبلة في أي مكان",
    imageSrc: "/images/qibla.jpeg", // استبدلها بصورة القبلة إن وجدت
    accent: "#3b82f6",
  },
  {
    id: 7,
    title: "التفسير و التجويد",
    desc: "معاني و تفسير القرآن الكريم",
    imageSrc: "/images/tafsir.jpeg", // استبدلها بصورة التقويم إن وجدت
    accent: "#f43f5e",
  },
];

function MiniPhone({
  screen,
  isActive,
  index,
}: {
  screen: (typeof screens)[0];
  isActive: boolean;
  index: number;
}) {
  return (
    <motion.div
      animate={{
        scale: isActive ? 1.1 : 0.85,
        y: isActive ? -20 : 0,
        opacity: isActive ? 1 : 0.6,
        zIndex: isActive ? 10 : 1,
      }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative flex-shrink-0"
    >
      {/* جسم الهاتف الخارجي */}
      <div
        className="w-36 h-72 rounded-[28px] overflow-hidden p-1 bg-[#1a1a24] relative flex flex-col"
        style={{
          boxShadow: isActive
            ? `0 0 0 1.5px ${screen.accent}60, 0 20px 40px rgba(0,0,0,0.6), 0 0 30px ${screen.accent}15`
            : "0 8px 20px rgba(0,0,0,0.4)",
        }}
      >
        {/* النوتش العلوي (صغير ومناسب لحجم الميني فون) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-3.5 bg-[#1a1a24] rounded-b-lg z-20 flex items-center justify-center">
          <div className="w-4 h-0.5 bg-black/60 rounded-full" />
        </div>

        {/* حاوية الشاشة الداخلية وعرض الصورة */}
        <div className="w-full h-full rounded-[24px] overflow-hidden relative bg-[#0b0f19]">
          <Image
            src={screen.imageSrc}
            alt={screen.title}
            fill
            sizes="144px"
            priority={isActive}
            className="object-cover"
          />

          {/* طبقة تظليل علوية خفيفة لضمان عدم تأثر لمعان المظهر الخارجي للهاتف */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/5 to-transparent z-10" />
        </div>
      </div>
    </motion.div>
  );
}

export function AppPreviewSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + screens.length) % screens.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % screens.length);

  const activeScreen = screens[activeIndex];

  return (
    <section
      id="app-preview"
      ref={ref}
      className="py-24 relative overflow-hidden"
    >
      {/* توهج خلفي ديناميكي يتغير لونه حسب التطبيق النشط */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeScreen.accent}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 50% 50%, ${activeScreen.accent}08 0%, transparent 65%)`,
          }}
        />
      </AnimatePresence>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="معاينة التطبيق"
          title="تجربة بصرية استثنائية"
          subtitle="واجهة مصممة بعناية فائقة لتقديم تجربة روحية جميلة ومريحة"
        />

        {/* الكاروسيل وعرض شاشات الموبايل */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16"
        >
          {/* الهواتف المصغرة */}
          <div className="relative flex items-center justify-center gap-6 mb-12 h-80">
            {screens.map((screen, i) => {
              const distance = Math.abs(i - activeIndex);
              const wrappedDistance = Math.min(
                distance,
                screens.length - distance,
              );
              // إظهار الشاشة النشطة وشاشتين على الأطراف فقط لحماية التصميم المتجاوب
              if (wrappedDistance > 2) return null;
              return (
                <MiniPhone
                  key={screen.id}
                  screen={screen}
                  isActive={i === activeIndex}
                  index={i}
                />
              );
            })}
          </div>

          {/* نصوص الشاشة النشطة حالياً */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-center mb-8"
            >
              <h3 className="text-2xl font-display font-bold text-[var(--text-primary)] mb-2">
                {activeScreen.title}
              </h3>
              <p className="text-[var(--text-muted)] text-sm max-w-sm mx-auto">
                {activeScreen.desc}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* أزرار التحكم والنقاط السفلية */}
          <div className="flex items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--color-gold)] hover:border-[var(--color-gold)] transition-all duration-300"
            >
              <ChevronRight size={16} />
            </motion.button>

            <div className="flex gap-2">
              {screens.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-8 bg-[var(--color-gold)]"
                      : "w-2 bg-[var(--border-color)]"
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--color-gold)] hover:border-[var(--color-gold)] transition-all duration-300"
            >
              <ChevronLeft size={16} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
