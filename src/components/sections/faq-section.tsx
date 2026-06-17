"use client";

import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus, Minus } from "lucide-react";
import { faqItems } from "@/config/site";
import { SectionHeader } from "@/components/shared/section-header";

function FaqItem({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: typeof faqItems[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      className="border-b border-[var(--border-color)] last:border-none"
    >
      <button
        onClick={onToggle}
        className={`w-full flex items-center justify-between py-5 px-2 text-right transition-colors duration-200 ${
          isOpen ? "text-[var(--color-gold)]" : "text-[var(--text-primary)] hover:text-[var(--color-gold)]"
        }`}
      >
        <span className="font-arabic text-base font-medium">{item.question}</span>
        <div
          className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 mr-4 transition-all duration-300 ${
            isOpen
              ? "border-[var(--color-gold)] bg-[var(--color-gold)]/10 text-[var(--color-gold)]"
              : "border-[var(--border-color)] text-[var(--text-muted)]"
          }`}
        >
          <motion.div animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }}>
            <Plus size={12} />
          </motion.div>
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 px-2 text-sm text-[var(--text-muted)] leading-relaxed font-arabic pr-12">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-gold)]/3 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="الأسئلة الشائعة"
          title="هل لديك أسئلة؟"
          subtitle="إليك إجابات على أكثر الأسئلة شيوعاً حول تطبيق إصلاح"
        />

        <div className="mt-16 max-w-2xl mx-auto">
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]/60 backdrop-blur-sm overflow-hidden">
            <div className="px-4 sm:px-8">
              {faqItems.map((item, i) => (
                <FaqItem
                  key={i}
                  item={item}
                  index={i}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
