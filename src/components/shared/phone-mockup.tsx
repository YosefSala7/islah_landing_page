
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image"; // استيراد مكون الصور من Next.js لأفضل أداء

const screens = [
    {
    id: 0,
    label: "الرئيسية",
    imageSrc: "/images/Home.jpeg", // استبدلها بمسار صورتك الأولى
  },
  {
    id: 1,
    label: "القرآن الكريم",
    imageSrc: "/images/quran_page.jpeg", // استبدلها بمسار صورتك الأولى
  },
  {
    id: 2,
    label: "أوقات الصلاة",
    imageSrc: "/images/prayer_tracking.jpeg", // استبدلها بمسار صورتك الثانية
  },
  {
    id: 3,
    label: "الأذكار",
    imageSrc: "/images/azkar.jpeg", // استبدلها بمسار صورتك الثالثة
  },
  {
    id: 4,
    label: "القبلة",
    imageSrc: "/images/qibla.jpeg", 
  },
  {
    id: 5,
    label: "التفسير",
    imageSrc: "/images/tafsir.jpeg", 
  },
];

export function PhoneMockup() {
  const [currentScreen, setCurrentScreen] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScreen((prev) => (prev + 1) % screens.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex items-center justify-center">
      {/* Glow ring behind phone */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-64 h-64 rounded-full bg-[#1a6b47]/30 blur-[60px]"
        />
      </div>
      
      {/* Orbiting dots */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-[#c9a227]/60"
          animate={{ rotate: 360 }}
          transition={{
            duration: 8 + i * 3,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            transformOrigin: `${80 + i * 20}px center`,
          }}
        />
      ))}

      {/* Phone frame */}
      <motion.div
        animate={{
          y: [0, -12, 0],
          rotate: [0, 1, -1, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-10"
      >
        {/* Phone outer */}
        <div className="w-52 h-[420px] rounded-[40px] bg-gradient-to-b from-[#2a2a3a] to-[#1a1a28] p-1.5 shadow-2xl shadow-black/50"
          style={{ boxShadow: "0 0 0 1.5px rgba(201,162,39,0.4), 0 30px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)" }}
        >
          {/* Phone inner */}
          <div className="w-full h-full rounded-[32px] overflow-hidden relative bg-[#0a1a10]">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#1a1a28] rounded-b-xl z-20 flex items-center justify-center">
              <div className="w-6 h-1 bg-black/60 rounded-full" />
            </div>
            
            {/* Screen content - MODIFIED TO RENDER IMAGES */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScreen}
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full relative"
              >
                <Image
                  src={screens[currentScreen].imageSrc}
                  alt={screens[currentScreen].label}
                  fill
                  priority
                  className="object-cover" // object-cover تضمن ملء الشاشة بالكامل بشكل متناسق
                />
              </motion.div>
            </AnimatePresence>

            {/* Screen overlay shimmer */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/5 to-transparent z-10" />
          </div>
        </div>

        {/* Side buttons */}
        <div className="absolute -right-1 top-24 w-1 h-12 bg-[#3a3a4a] rounded-r-sm" />
        <div className="absolute -left-1 top-20 w-1 h-8 bg-[#3a3a4a] rounded-l-sm" />
        <div className="absolute -left-1 top-32 w-1 h-8 bg-[#3a3a4a] rounded-l-sm" />
      </motion.div>

      {/* Screen labels */}
      <div className="absolute -bottom-8 left-0 right-0 flex justify-center gap-2">
        {screens.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentScreen(i)}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === currentScreen ? "w-6 bg-[#c9a227]" : "w-2 bg-white/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}