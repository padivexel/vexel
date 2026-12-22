"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export default function Process() {
  return (
    <section id="process" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl text-start">
          <h2 className="text-2xl font-extrabold text-slate-50 sm:text-4xl">
            مراحل همکاری با وکسل
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
            از بررسی پیج اینستاگرام تا تحویل سایت آماده فروش؛ شفاف، سریع و بدون درگیری با مسائل
            فنی پیچیده.
          </p>
        </div>

        <div className="relative mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* Desktop connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-12 left-12 hidden h-px bg-gradient-to-l from-cyan-500/40 via-indigo-500/40 to-emerald-500/30 lg:block"
          />

          {siteConfig.processSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover relative rounded-3xl p-6"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/35 bg-[#050816] text-sm font-black text-cyan-300 shadow-[0_0_24px_-4px_rgba(6,182,212,0.6)]">
                {item.step}
              </div>

              <h3 className="mt-5 text-base font-bold text-slate-50 sm:text-lg">{item.title}</h3>
              <p className="mt-2.5 text-xs leading-6 text-slate-400 sm:text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
