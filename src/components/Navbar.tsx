"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpLeft } from "lucide-react";
import { siteConfig } from "@/config/site";
import { VexelLogoMark } from "@/components/BrandIcons";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="منوی اصلی"
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 backdrop-blur-md ${
            scrolled
              ? "bg-[#090D1F]/80 border border-white/15 shadow-[0_14px_36px_-14px_rgba(0,0,0,0.75)]"
              : "bg-white/[0.04] border border-white/10"
          }`}
        >
          {/* Right (Start in RTL): Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl p-1"
          >
            <VexelLogoMark className="h-9 w-9 shrink-0" />
            <div className="flex flex-col leading-none">
              <span className="text-base font-extrabold tracking-tight text-slate-50">
                {siteConfig.brand.nameFa}
              </span>
              <span className="mt-1 text-[11px] font-medium tracking-wider text-cyan-300/80" dir="ltr">
                {siteConfig.brand.nameEn}
              </span>
            </div>
          </a>

          {/* Center: Anchor links */}
          <ul className="hidden items-center gap-1 md:flex">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Left (End in RTL): CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-l from-cyan-500 to-indigo-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-[0_0_24px_-4px_rgba(6,182,212,0.65)] transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:text-sm"
            >
              <span>مشاوره رایگان</span>
              <ArrowUpLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile slide-down glass menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="glass-panel mt-2.5 overflow-hidden rounded-2xl p-3 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {siteConfig.navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-cyan-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-2 border-t border-white/10 pt-2.5">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-cyan-500 to-indigo-500 px-4 py-2.5 text-sm font-bold text-slate-950"
                >
                  <span>درخواست مشاوره و دمو رایگان</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
