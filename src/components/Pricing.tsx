"use client";

import { motion } from "framer-motion";
import { Check, Sparkles, Info } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl text-start">
          <h2 className="text-2xl font-extrabold text-slate-50 sm:text-4xl">تعرفه‌های شفاف</h2>
          <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
            پکیج‌ها با قیمت شفاف و بر اساس نیاز واقعی کسب‌وکارهای محلی تنظیم شده‌اند؛ بدون هزینه‌های
            پنهان.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
          {siteConfig.pricingPlans.map((plan, idx) => (
            <motion.article
              key={plan.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 ${
                plan.popular
                  ? "glass-panel border-cyan-400/50 bg-gradient-to-b from-cyan-500/[0.11] via-indigo-500/[0.06] to-white/[0.02] shadow-[0_24px_60px_-20px_rgba(6,182,212,0.35)]"
                  : "glass-panel glass-panel-hover"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-6 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-l from-cyan-400 to-indigo-400 px-3.5 py-1 text-xs font-extrabold text-slate-950 shadow-lg">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{plan.badge}</span>
                </div>
              )}

              <div>
                <h3 className="text-xl font-extrabold text-slate-50">{plan.name}</h3>
                <p className="mt-1.5 text-xs font-medium text-cyan-300/85 sm:text-sm">
                  {plan.subtitle}
                </p>

                <div className="mt-6 flex items-baseline gap-2 border-y border-white/10 py-4">
                  <span className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                    {plan.price}
                  </span>
                  <span className="text-sm font-semibold text-slate-400">{plan.currency}</span>
                </div>

                <p className="mt-4 text-xs leading-6 text-slate-400 sm:text-sm">
                  {plan.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-xs leading-6 text-slate-200 sm:text-sm"
                    >
                      <span
                        className={`mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                          plan.popular
                            ? "bg-cyan-400/20 text-cyan-300"
                            : "bg-white/10 text-slate-300"
                        }`}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href="#contact"
                  className={`block w-full rounded-2xl px-5 py-3.5 text-center text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                    plan.popular
                      ? "bg-gradient-to-l from-cyan-400 to-indigo-500 text-slate-950 shadow-[0_10px_28px_-6px_rgba(6,182,212,0.65)] hover:brightness-110"
                      : "border border-white/15 bg-white/[0.05] text-slate-100 hover:border-cyan-400/50 hover:bg-cyan-500/10"
                  }`}
                >
                  {plan.ctaLabel}
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Milestone payment note */}
        <div className="mt-7 flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center text-xs text-slate-300 sm:text-sm">
          <Info className="h-4 w-4 shrink-0 text-cyan-400" />
          <span>{siteConfig.pricingNote}</span>
        </div>
      </div>
    </section>
  );
}
