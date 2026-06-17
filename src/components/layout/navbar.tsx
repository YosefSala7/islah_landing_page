"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, Download } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { siteConfig, navLinks } from "@/config/site";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "py-3 backdrop-blur-xl bg-[var(--bg-primary)]/80 border-b border-[var(--border-color)] shadow-lg shadow-[var(--shadow-color)]"
            : "py-5 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3 cursor-pointer"
              whileHover={{ scale: 1.02 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              {/* Geometric Logo Mark */}
              <div className="relative w-10 h-10">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <circle cx="20" cy="20" r="19" stroke="#c9a227" strokeWidth="1.5" />
                  <path
                    d="M20 4L22.5 13H32L24.5 18.5L27 27L20 22L13 27L15.5 18.5L8 13H17.5Z"
                    fill="#1a6b47"
                    stroke="#c9a227"
                    strokeWidth="0.5"
                  />
                  <circle cx="20" cy="20" r="3" fill="#c9a227" />
                </svg>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-display font-bold text-[var(--color-gold)] tracking-wide">
                  {siteConfig.nameArabic}
                </span>
                <span className="text-xs text-[var(--text-muted)] tracking-widest uppercase font-body">
                  {siteConfig.name}
                </span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  onClick={() => handleNavClick(link.href)}
                  className="relative px-4 py-2 text-sm font-arabic text-[var(--text-secondary)] hover:text-[var(--color-gold)] transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 right-0 left-0 h-0.5 bg-gradient-to-r from-[var(--color-gold)] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right" />
                </motion.button>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              {mounted && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--color-gold)] hover:border-[var(--color-gold)] transition-all duration-300"
                  aria-label="تبديل المظهر"
                >
                  {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
                </motion.button>
              )}

              {/* CTA Button */}
              <motion.a
                href="#download"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full btn-gold text-white text-sm font-medium shadow-lg"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#download");
                }}
              >
                <Download size={14} />
                <span>حمّل الآن</span>
              </motion.a>

              {/* Mobile Menu Toggle */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
                aria-label="القائمة"
              >
                {isMobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed top-[65px] left-0 right-0 z-40 backdrop-blur-xl bg-[var(--bg-secondary)]/95 border-b border-[var(--border-color)] shadow-xl overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-6">
              <nav className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    onClick={() => handleNavClick(link.href)}
                    className="text-right px-4 py-3 text-base font-arabic text-[var(--text-secondary)] hover:text-[var(--color-gold)] hover:bg-[var(--color-gold)]/5 rounded-xl transition-all duration-200"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </nav>
              <div className="mt-4 pt-4 border-t border-[var(--border-color)]">
                <a
                  href="#download"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("#download");
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl btn-gold text-white text-base font-medium"
                >
                  <Download size={16} />
                  <span>حمّل التطبيق مجاناً</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
