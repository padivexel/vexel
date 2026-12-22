"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X, Sparkles, CheckCircle2, Globe } from "lucide-react";
import {
  siteConfig,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/config/site";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("all");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    activeCategory === "all"
      ? siteConfig.portfolioProjects
      : siteConfig.portfolioProjects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl text-start">
            <h2 className="text-2xl font-extrabold text-slate-50 sm:text-4xl">
              نمونه‌کارها و دموها
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
              طراحی‌های اختصاصی و موبایل‌محور برای کسب‌وکارهای محلی؛ هر پروژه بر اساس رفتار
              مشتریان همان صنف ساخته می‌شود.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="فیلتر دسته‌بندی نمونه‌کارها"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md"
          >
            {siteConfig.portfolioCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive ? "text-slate-950" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-l from-cyan-400 to-indigo-400"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const accentClass =
                project.accent === "emerald"
                  ? "from-emerald-500/20 via-cyan-500/10 to-transparent border-emerald-400/25 text-emerald-300"
                  : project.accent === "indigo"
                  ? "from-indigo-500/25 via-cyan-500/10 to-transparent border-indigo-400/25 text-indigo-300"
                  : "from-cyan-500/20 via-indigo-500/10 to-transparent border-cyan-400/25 text-cyan-300";

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="glass-panel glass-panel-hover flex flex-col justify-between overflow-hidden rounded-3xl p-5"
                >
                  <div>
                    {/* Stylized UI Mockup Frame */}
                    <div
                      className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br p-4 ${accentClass}`}
                    >
                      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-white/30" />
                          <span className="h-2 w-2 rounded-full bg-white/20" />
                          <span className="h-2 w-2 rounded-full bg-white/15" />
                        </div>
                        <span className="text-[11px] font-medium text-slate-300" dir="ltr">
                          {project.previewUrl}
                        </span>
                      </div>

                      <div className="mt-3.5 space-y-2">
                        <div className="text-sm font-bold text-white">{project.title}</div>
                        <div className="flex flex-wrap gap-1.5">
                          {project.previewItems.map((item) => (
                            <span
                              key={item}
                              className="rounded-lg border border-white/10 bg-[#050816]/60 px-2 py-1 text-[11px] text-slate-200"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#050816]/75 px-2.5 py-1 text-[11px] font-semibold text-white">
                        <Sparkles className="h-3 w-3 text-cyan-300" />
                        <span>{project.resultBadge}</span>
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="mt-5 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-cyan-200">
                        {project.categoryLabel}
                      </span>
                      <span className="text-xs text-slate-400">{project.niche}</span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-slate-50">{project.title}</h3>
                    <p className="mt-2 text-xs leading-6 text-slate-400 sm:text-sm">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-bold text-slate-100 transition-all hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-200 sm:text-sm"
                    >
                      <span>مشاهده دمو</span>
                      <ExternalLink className="h-4 w-4 rtl:rotate-180" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Demo Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="demo-modal-title"
              className="glass-panel relative w-full max-w-lg rounded-3xl p-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs font-semibold text-cyan-300">
                    {selectedProject.categoryLabel}
                  </span>
                  <h3 id="demo-modal-title" className="mt-1 text-xl font-extrabold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="بستن پیش‌نمایش"
                  className="rounded-xl border border-white/10 bg-white/[0.05] p-2 text-slate-300 hover:border-cyan-400/40 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#050816]/80 px-3.5 py-2.5 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-cyan-400" />
                    <span dir="ltr">{selectedProject.previewUrl}</span>
                  </div>
                  <span className="font-semibold text-emerald-300">
                    {selectedProject.resultBadge}
                  </span>
                </div>

                <p className="text-sm leading-7 text-slate-300">{selectedProject.summary}</p>

                <div className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="text-xs font-bold text-slate-200">امکانات کلیدی پیاده‌سازی‌شده:</div>
                  <ul className="space-y-2">
                    {selectedProject.metrics.map((m) => (
                      <li key={m} className="flex items-center gap-2 text-xs text-slate-300 sm:text-sm">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="flex-1 rounded-xl bg-gradient-to-l from-cyan-400 to-indigo-500 px-4 py-3 text-center text-sm font-bold text-slate-950 transition-all hover:brightness-110"
                  >
                    سفارش مشابه برای کسب‌وکار من
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/[0.08]"
                  >
                    بستن
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
