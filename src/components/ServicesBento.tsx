"use client";

import { motion } from "framer-motion";
import {
  Building2,
  ShoppingBag,
  Rocket,
  MapPin,
  Smartphone,
  Check,
  CreditCard,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const serviceIcons = {
  "business-site": Building2,
  ecommerce: ShoppingBag,
  "landing-page": Rocket,
  "local-seo": MapPin,
  "mobile-ux": Smartphone,
} as const;

export default function ServicesBento() {
  return (
    <section id="services" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl text-start">
          <h2 className="text-2xl font-extrabold text-slate-50 sm:text-4xl">خدمات وکسل</h2>
          <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
            هر کسب‌وکار محلی نیاز متفاوتی دارد؛ از یک لندینگ سریع برای لینک بایو تا فروشگاه کامل با
            درگاه پرداخت بانکی.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
          {siteConfig.services.map((service, idx) => {
            const Icon = serviceIcons[service.id as keyof typeof serviceIcons] ?? Building2;
            const spanClass =
              service.size === "large"
                ? "md:col-span-6 lg:col-span-7"
                : service.size === "medium"
                ? "md:col-span-6 lg:col-span-5"
                : "md:col-span-2 lg:col-span-4";

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`glass-panel glass-panel-hover relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 ${spanClass}`}
              >
                {/* Subtle accent corner glow on primary bento cards */}
                {service.size === "large" && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -left-20 h-52 w-52 rounded-full bg-cyan-500/15 blur-3xl"
                  />
                )}
                {service.size === "medium" && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-indigo-500/15 blur-3xl"
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    {service.id === "ecommerce" && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                        <CreditCard className="h-3.5 w-3.5" />
                        <span>زرین‌پال / زیبال</span>
                      </span>
                    )}
                    {service.id === "local-seo" && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-300">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>Google Maps</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-50 sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-cyan-300/85 sm:text-sm">
                    {service.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{service.description}</p>
                </div>

                {/* Highlights */}
                <ul className="mt-6 flex flex-wrap gap-2">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      <Check className="h-3.5 w-3.5 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
