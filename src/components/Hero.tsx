"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  MessageCircleOff,
  Search,
  Globe,
  ShieldCheck,
  Clock,
  TrendingUp,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const [mode, setMode] = useState<"after" | "before">("after");

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Right (Start in RTL): Copy + CTAs */}
          <div className="text-start lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200 shadow-[0_0_25px_-6px_rgba(6,182,212,0.55)] sm:text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{siteConfig.hero.badge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-6 text-3xl font-black leading-[1.35] tracking-tight text-slate-50 sm:text-5xl sm:leading-[1.28]"
            >
              {siteConfig.hero.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-8 text-slate-400 sm:text-lg"
            >
              {siteConfig.hero.subheadline}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-l from-cyan-400 via-cyan-500 to-indigo-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-[0_10px_34px_-6px_rgba(6,182,212,0.65)] transition-all hover:scale-[1.01] hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:text-base"
              >
                <Sparkles className="h-4 w-4" />
                <span>{siteConfig.hero.primaryCta}</span>
              </a>

              <a
                href="#portfolio"
                className="glass-panel glass-panel-hover inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-slate-100 sm:text-base"
              >
                <span>{siteConfig.hero.secondaryCta}</span>
                <ArrowLeft className="h-4 w-4 text-cyan-300 transition-transform group-hover:-translate-x-1" />
              </a>
            </motion.div>

            {/* Live Metrics Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-6"
            >
              {siteConfig.hero.metrics.map((metric) => (
                <div key={metric.label} className="text-start">
                  <div className="text-lg font-extrabold text-cyan-300 sm:text-2xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs text-slate-400 sm:text-sm">{metric.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Left (End in RTL): Interactive Before vs. After Glass Studio Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="relative lg:col-span-6"
          >
            {/* Ambient Glow behind preview */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-indigo-500/15 to-emerald-500/10 blur-2xl"
            />

            <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-6">
              {/* Interactive Before / After Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#10B981]" />
                  <span className="text-xs font-semibold text-slate-200">
                    شبیه‌ساز تبدیل پیج به وب‌سایت
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="مقایسه قبل و بعد از طراحی سایت"
                  className="inline-flex rounded-xl border border-white/10 bg-[#050816]/80 p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "after"}
                    onClick={() => setMode("after")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                      mode === "after"
                        ? "bg-gradient-to-l from-cyan-500 to-indigo-500 text-slate-950 shadow-sm"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    با وب‌سایت وکسل
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "before"}
                    onClick={() => setMode("before")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                      mode === "before"
                        ? "bg-white/10 text-slate-100"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    فقط اینستاگرام
                  </button>
                </div>
              </div>

              {/* Dynamic Preview Body */}
              <div className="mt-5 min-h-[340px]">
                <AnimatePresence mode="wait">
                  {mode === "after" ? (
                    <motion.div
                      key="after"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-4"
                    >
                      {/* Browser Bar */}
                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#050816]/90 px-3.5 py-2.5">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="h-4 w-4 text-emerald-400" />
                          <span className="text-xs font-medium text-slate-300" dir="ltr">
                            https://your-brand.ir
                          </span>
                        </div>
                        <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                          آنلاین ۲۴/۷
                        </span>
                      </div>

                      {/* Mini Web Storefront Card */}
                      <div className="rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-slate-900/90 via-[#090D1F] to-indigo-950/40 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
                              <Search className="h-3 w-3" />
                              <span>رتبه ۱ جستجوی گوگل و نقشه</span>
                            </div>
                            <h2 className="mt-2.5 text-base font-bold text-white">
                              ویترین دیجیتال و سفارش آنلاین اختصاصی شما
                            </h2>
                            <p className="mt-1 text-xs leading-6 text-slate-400">
                              مشتری لیست کامل خدمات و قیمت‌ها را می‌بیند و بدون معطلی در دایرکت،
                              نوبت یا سفارش خود را ثبت می‌کند.
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-2.5">
                          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                              <CheckCircle2 className="h-4 w-4" />
                              <span>سفارش جدید ثبت شد</span>
                            </div>
                            <div className="mt-1 text-[11px] text-slate-400">
                              پرداخت موفق زرین‌پال • ساعت ۰۲:۱۴ بامداد
                            </div>
                          </div>

                          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                              <TrendingUp className="h-4 w-4" />
                              <span>+۳۰۰٪ اعتماد مشتری</span>
                            </div>
                            <div className="mt-1 text-[11px] text-slate-400">
                              لینک رسمی در بایو + نماد اعتماد
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom status chips */}
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-2 py-2.5">
                          <Globe className="mx-auto h-4 w-4 text-cyan-300" />
                          <div className="mt-1 text-[11px] font-medium text-slate-200">
                            دامنه اختصاصی
                          </div>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-2 py-2.5">
                          <Clock className="mx-auto h-4 w-4 text-indigo-300" />
                          <div className="mt-1 text-[11px] font-medium text-slate-200">
                            رزرو خودکار
                          </div>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-2 py-2.5">
                          <Sparkles className="mx-auto h-4 w-4 text-emerald-300" />
                          <div className="mt-1 text-[11px] font-medium text-slate-200">
                            سرعت زیر ۱ ثانیه
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="before"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-3.5"
                    >
                      <div className="flex items-center justify-between rounded-xl border border-rose-500/20 bg-rose-500/5 px-3.5 py-2.5">
                        <div className="flex items-center gap-2">
                          <MessageCircleOff className="h-4 w-4 text-rose-400" />
                          <span className="text-xs font-medium text-rose-200">
                            فروش وابسته به پاسخ دستی دایرکت
                          </span>
                        </div>
                        <span className="rounded-md bg-rose-500/15 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
                          محدود
                        </span>
                      </div>

                      {/* Simulated cluttered DM list */}
                      <div className="space-y-2.5 rounded-2xl border border-white/10 bg-[#050816]/75 p-4">
                        {[
                          { msg: "سلام قیمت این مدل چنده؟", time: "۲ ساعت پیش • بی‌پاسخ" },
                          { msg: "برای فردا ساعت ۵ نوبت خالی دارید؟", time: "دیشب • مشتری رفت پیش رقیب" },
                          { msg: "شماره کارت بفرستید، اعتماد ندارم سایت ندارید؟", time: "۳ روز پیش • لغو شد" },
                        ].map((item) => (
                          <div
                            key={item.msg}
                            className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-2.5"
                          >
                            <span className="text-xs font-medium text-slate-200">{item.msg}</span>
                            <span className="shrink-0 text-[11px] text-rose-300/80">{item.time}</span>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs leading-6 text-slate-400">
                        در حالت فقط-اینستاگرام، مشتری‌هایی که در گوگل جستجو می‌کنند هرگز شما را
                        پیدا نمی‌کنند و کوچک‌ترین اختلال یا شادوبن، فروش را متوقف می‌کند.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
