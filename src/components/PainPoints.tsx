"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Search, CalendarCheck2, Award, XCircle, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";

const icons = {
  ownership: ShieldAlert,
  google: Search,
  automation: CalendarCheck2,
  credibility: Award,
} as const;

export default function PainPoints() {
  return (
    <section id="why-website" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl text-start">
          <h2 className="text-2xl font-extrabold text-slate-50 sm:text-4xl">
            چرا فقط اینستاگرام کافی نیست؟
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
            اینستاگرام ویترین عالی برای دیده شدن است، اما وقتی تمام کسب‌وکار روی دایرکت می‌چرخد، هر
            روز بخشی از مشتریان واقعی خود را از دست می‌دهید.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {siteConfig.painPoints.map((point, index) => {
            const Icon = icons[point.id as keyof typeof icons] ?? ShieldAlert;
            return (
              <motion.article
                key={point.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300">
                      {point.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-50 sm:text-xl">
                    {point.title}
                  </h3>
                </div>

                <div className="mt-5 space-y-2.5">
                  <div className="flex items-start gap-2.5 rounded-2xl border border-rose-500/15 bg-rose-500/[0.05] p-3 text-xs leading-6 text-slate-300 sm:text-sm">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <div>
                      <span className="font-semibold text-rose-300">فقط اینستاگرام: </span>
                      {point.instagramRisk}
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] p-3 text-xs leading-6 text-slate-200 sm:text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <div>
                      <span className="font-semibold text-emerald-300">با سایت وکسل: </span>
                      {point.vexelSolution}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
