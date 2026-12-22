"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Send,
  MessageCircle,
  Phone,
  CheckCircle2,
  ArrowUpLeft,
  Sparkles,
  Copy,
  Check,
  AlertTriangle,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { InstagramIcon } from "@/components/BrandIcons";

interface FormState {
  name: string;
  contact: string;
  instagram: string;
  businessType: string;
  companyWebsite: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  businessType?: string;
}

function buildLeadSummary(form: FormState): string {
  const lines = [
    "سلام تیم وکسل 👋",
    "درخواست مشاوره و دمو رایگان دارم:",
    `• نام: ${form.name.trim()}`,
    `• راه ارتباطی: ${form.contact.trim()}`,
    `• نوع کسب‌وکار: ${form.businessType}`,
  ];
  if (form.instagram.trim()) {
    lines.push(`• پیج اینستاگرام: ${form.instagram.trim()}`);
  }
  return lines.join("\n");
}

function isConfiguredEndpoint(url: string): boolean {
  return url.startsWith("https://") || url.startsWith("http://");
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    contact: "",
    instagram: "",
    businessType: siteConfig.businessTypes[0],
    companyWebsite: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitFailed, setSubmitFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "لطفاً نام و نام خانوادگی خود را وارد کنید.";
    }
    if (form.contact.trim().length < 4) {
      next.contact = "شماره تماس یا آیدی تلگرام معتبر وارد کنید.";
    }
    if (!form.businessType) {
      next.businessType = "لطفاً نوع کسب‌وکار را انتخاب کنید.";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Honeypot check: silently ignore automated bot submissions
    if (form.companyWebsite.trim()) {
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    setSubmitFailed(false);

    const endpoint = siteConfig.contact.formEndpoint;
    if (isConfiguredEndpoint(endpoint)) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 8000);
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name.trim(),
            contact: form.contact.trim(),
            instagram: form.instagram.trim(),
            businessType: form.businessType,
            source: "vexel-landing",
          }),
          signal: controller.signal,
        });
        clearTimeout(timeout);

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        setSubmitting(false);
        setSubmitted(true);
        return;
      } catch {
        setSubmitting(false);
        setSubmitFailed(true);
        return;
      }
    }

    // Fallback when no webhook endpoint is configured yet
    await new Promise((resolve) => setTimeout(resolve, 450));
    setSubmitting(false);
    setSubmitted(true);
  };

  const leadText = buildLeadSummary(form);
  const encodedLead = encodeURIComponent(leadText);
  const whatsappPrefilledHref = siteConfig.contact.whatsappHref.includes("[")
    ? siteConfig.contact.whatsappHref
    : `${siteConfig.contact.whatsappHref}?text=${encodedLead}`;
  const telegramShareHref = siteConfig.contact.telegramHref.includes("[")
    ? `https://t.me/share/url?url=${encodeURIComponent(`https://${siteConfig.brand.domain}`)}&text=${encodedLead}`
    : `${siteConfig.contact.telegramHref}?text=${encodedLead}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(leadText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const directChannels = [
    {
      label: "دایرکت اینستاگرام",
      value: siteConfig.contact.instagramHandle,
      href: siteConfig.contact.instagramHref,
      icon: InstagramIcon,
      badge: "پاسخ سریع",
      accent: "border-pink-400/25 hover:border-pink-400/55 hover:bg-pink-500/10",
      iconColor: "text-pink-300",
      ltr: true,
    },
    {
      label: "پیام در تلگرام",
      value: siteConfig.contact.telegramId,
      href: siteConfig.contact.telegramHref,
      icon: Send,
      badge: "آنلاین",
      accent: "border-cyan-400/25 hover:border-cyan-400/55 hover:bg-cyan-500/10",
      iconColor: "text-cyan-300",
      ltr: true,
    },
    {
      label: "گفتگو در واتساپ",
      value: siteConfig.contact.whatsappNumber,
      href: siteConfig.contact.whatsappHref,
      icon: MessageCircle,
      badge: "پشتیبانی",
      accent: "border-emerald-400/25 hover:border-emerald-400/55 hover:bg-emerald-500/10",
      iconColor: "text-emerald-300",
      ltr: true,
    },
    {
      label: "تماس تلفنی مستقیم",
      value: siteConfig.contact.phone,
      href: siteConfig.contact.phoneHref,
      icon: Phone,
      badge: "مشاوره",
      accent: "border-indigo-400/25 hover:border-indigo-400/55 hover:bg-indigo-500/10",
      iconColor: "text-indigo-300",
      ltr: true,
    },
  ];

  const resetForm = () => {
    setSubmitted(false);
    setSubmitFailed(false);
    setForm({
      name: "",
      contact: "",
      instagram: "",
      businessType: siteConfig.businessTypes[0],
      companyWebsite: "",
    });
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10">
          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-28 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-12">
            {/* Right Side (Start in RTL): Direct Contact Channels */}
            <div className="flex flex-col justify-between text-start lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>پاسخگویی در کمتر از ۳۰ دقیقه</span>
                </div>

                <h2 className="mt-4 text-2xl font-extrabold text-slate-50 sm:text-4xl">
                  شروع پروژه با وکسل
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
                  کافیست آیدی پیج یا نوع کسب‌وکارتان را بفرستید تا یک مشاوره تخصصی و پیشنهاد
                  پیش‌نمایش رایگان برایتان آماده کنیم.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <div className="text-xs font-semibold text-slate-300">
                  ارتباط مستقیم و فوری با تیم وکسل:
                </div>

                {directChannels.map((channel) => {
                  const Icon = channel.icon;
                  const isExternal = channel.href.startsWith("http");
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className={`group flex items-center justify-between gap-3 rounded-2xl border bg-white/[0.03] px-4 py-3.5 transition-all ${channel.accent}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#050816]/80">
                          <Icon className={`h-5 w-5 ${channel.iconColor}`} />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-100">{channel.label}</div>
                          <div
                            className="mt-0.5 text-xs text-slate-400"
                            dir={channel.ltr ? "ltr" : "rtl"}
                          >
                            {channel.value}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-300 sm:inline-block">
                          {channel.badge}
                        </span>
                        <ArrowUpLeft className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Left Side (End in RTL): Quick Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/10 bg-[#050816]/75 p-6 sm:p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex min-h-[360px] flex-col items-center justify-center text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-5 text-xl font-extrabold text-white">
                      {isConfiguredEndpoint(siteConfig.contact.formEndpoint)
                        ? "درخواست شما با موفقیت ثبت شد"
                        : "اطلاعات درخواست شما آماده ارسال است"}
                    </h3>
                    <p className="mt-2.5 max-w-md text-sm leading-7 text-slate-300">
                      {isConfiguredEndpoint(siteConfig.contact.formEndpoint) ? (
                        <>
                          ممنون {form.name} عزیز. کارشناسان وکسل پیج و حوزه کسب‌وکار شما را بررسی
                          می‌کنند و از طریق{" "}
                          <span className="font-semibold text-cyan-300" dir="ltr">
                            {form.contact}
                          </span>{" "}
                          با شما تماس می‌گیرند.
                        </>
                      ) : (
                        <>
                          برای دریافت سریع‌ترین پاسخ، متن آماده زیر را مستقیم در واتساپ یا تلگرام
                          برای تیم وکسل ارسال کنید.
                        </>
                      )}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                      <a
                        href={whatsappPrefilledHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>ارسال مستقیم در واتساپ</span>
                      </a>

                      <a
                        href={telegramShareHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-4 py-2.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/25"
                      >
                        <Send className="h-4 w-4" />
                        <span>ارسال در تلگرام</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/40"
                      >
                        {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
                        <span>{copied ? "کپی شد" : "کپی متن درخواست"}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-6 text-xs font-medium text-slate-400 underline-offset-4 hover:text-white hover:underline"
                    >
                      ثبت درخواست جدید
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-50 sm:text-xl">
                        فرم درخواست مشاوره و دمو رایگان
                      </h3>
                      <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                        اطلاعات زیر را تکمیل کنید تا ساختار پیشنهادی وب‌سایت شما آماده شود.
                      </p>
                    </div>

                    {submitFailed && (
                      <div className="rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-xs leading-6 text-amber-100">
                        <div className="flex items-center gap-2 font-bold text-amber-300">
                          <AlertTriangle className="h-4 w-4 shrink-0" />
                          <span>ارتباط با سرور موقتاً با اختلال مواجه شد</span>
                        </div>
                        <p className="mt-1 text-slate-300">
                          نگران نباشید؛ می‌توانید درخواست خود را با یک کلیک در واتساپ، تلگرام یا با
                          کپی متن برای ما بفرستید:
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <a
                            href={whatsappPrefilledHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/20 px-3 py-1.5 font-semibold text-emerald-200 hover:bg-emerald-500/30"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>ارسال در واتساپ</span>
                          </a>
                          <a
                            href={telegramShareHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/20 px-3 py-1.5 font-semibold text-cyan-200 hover:bg-cyan-500/30"
                          >
                            <Send className="h-3.5 w-3.5" />
                            <span>ارسال در تلگرام</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopySummary}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-1.5 font-semibold text-slate-200"
                          >
                            {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
                            <span>{copied ? "کپی شد" : "کپی متن"}</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Honeypot anti-spam field */}
                    <div aria-hidden="true" className="hidden">
                      <label htmlFor="vexel-website-hp">Website</label>
                      <input
                        id="vexel-website-hp"
                        name="companyWebsite"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.companyWebsite}
                        onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="vexel-name"
                          className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm"
                        >
                          نام و نام خانوادگی
                        </label>
                        <input
                          id="vexel-name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="مثلاً: علی رضایی"
                          className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="vexel-contact"
                          className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm"
                        >
                          شماره تماس یا آیدی تلگرام
                        </label>
                        <input
                          id="vexel-contact"
                          name="contact"
                          type="text"
                          dir="ltr"
                          value={form.contact}
                          onChange={(e) => {
                            setForm({ ...form, contact: e.target.value });
                            if (errors.contact) setErrors({ ...errors, contact: undefined });
                          }}
                          placeholder="0912... / @username"
                          className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                        />
                        {errors.contact && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.contact}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="vexel-instagram"
                          className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm"
                        >
                          آیدی پیج اینستاگرام شما - اختیاری
                        </label>
                        <input
                          id="vexel-instagram"
                          name="instagram"
                          type="text"
                          dir="ltr"
                          value={form.instagram}
                          onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                          placeholder="@yourpage"
                          className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="vexel-business"
                          className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm"
                        >
                          نوع کسب‌وکار
                        </label>
                        <select
                          id="vexel-business"
                          name="businessType"
                          value={form.businessType}
                          onChange={(e) => {
                            setForm({ ...form, businessType: e.target.value });
                            if (errors.businessType)
                              setErrors({ ...errors, businessType: undefined });
                          }}
                          className="w-full rounded-xl border border-white/10 bg-[#090D1F] px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                        >
                          {siteConfig.businessTypes.map((type) => (
                            <option key={type} value={type} className="bg-[#090D1F] text-white">
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.businessType && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.businessType}</p>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-cyan-400 via-cyan-500 to-indigo-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-[0_10px_30px_-6px_rgba(6,182,212,0.65)] transition-all hover:brightness-110 disabled:opacity-60 sm:text-base"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>
                        {submitting ? "در حال ارسال درخواست..." : "دریافت مشاوره و دمو رایگان"}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
