"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Twitter, Instagram, Facebook, Youtube } from "lucide-react";
import { siteConfig, navLinks } from "@/config/site";

const footerLinks = {
  app: [
    { label: "المميزات", href: "#features" },
    { label: "معاينة التطبيق", href: "#app-preview" },
    { label: "التحميل", href: "#download" },
    { label: "التقييمات", href: "#testimonials" },
  ],
  support: [
    { label: "الأسئلة الشائعة", href: "#faq" },
    { label: "تواصل معنا", href: "#" },
    { label: "سياسة الخصوصية", href: "#" },
    { label: "شروط الاستخدام", href: "#" },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[var(--bg-secondary)] border-t border-[var(--border-color)] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 star-pattern opacity-30" />
      
      {/* Top ornament */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <circle cx="20" cy="20" r="19" stroke="#c9a227" strokeWidth="1.5" />
                  <path d="M20 4L22.5 13H32L24.5 18.5L27 27L20 22L13 27L15.5 18.5L8 13H17.5Z" fill="#1a6b47" stroke="#c9a227" strokeWidth="0.5" />
                  <circle cx="20" cy="20" r="3" fill="#c9a227" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-display font-bold text-[var(--color-gold)]">
                  {siteConfig.nameArabic}
                </h3>
                <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest font-body">
                  {siteConfig.name}
                </p>
              </div>
            </div>
            <p className="text-[var(--text-muted)] text-sm leading-relaxed max-w-xs mb-6">
              {siteConfig.description}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, href: siteConfig.social.twitter, label: "تويتر" },
                { icon: Instagram, href: siteConfig.social.instagram, label: "انستغرام" },
                { icon: Facebook, href: siteConfig.social.facebook, label: "فيسبوك" },
                { icon: Youtube, href: siteConfig.social.youtube, label: "يوتيوب" },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-[var(--border-color)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--color-gold)] hover:border-[var(--color-gold)] transition-all duration-300"
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* App Links */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-4 tracking-wide">
              التطبيق
            </h4>
            <ul className="space-y-3">
              {footerLinks.app.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--color-gold)] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-4 tracking-wide">
              الدعم
            </h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--color-gold)] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Ornament */}
        <div className="ornament-divider mb-8">
          <span className="text-[var(--color-gold)] text-2xl font-display">❋</span>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
          <p>
            © {currentYear} {siteConfig.nameArabic}. جميع الحقوق محفوظة.
          </p>
          <p className="flex items-center gap-1.5">
            صنع بـ <Heart size={12} className="text-red-500 fill-red-500" /> في خدمة المسلمين
          </p>
        </div>
      </div>
    </footer>
  );
}
