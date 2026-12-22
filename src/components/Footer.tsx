import { Send, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { VexelLogoMark, InstagramIcon } from "@/components/BrandIcons";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040611]/90 py-10 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand Summary */}
          <div className="max-w-md text-start">
            <div className="flex items-center gap-2.5">
              <VexelLogoMark className="h-8 w-8" />
              <div className="flex items-baseline gap-2">
                <span className="text-base font-extrabold text-white">
                  {siteConfig.brand.nameFa}
                </span>
                <span className="text-xs font-medium text-cyan-300/80" dir="ltr">
                  ({siteConfig.brand.nameEn})
                </span>
              </div>
            </div>
            <p className="mt-3 text-xs leading-6 text-slate-400 sm:text-sm">
              {siteConfig.brand.description}
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="لینک‌های فوتر" className="flex flex-wrap items-center gap-5">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-slate-300 transition-colors hover:text-cyan-300 sm:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-2.5">
            <a
              href={siteConfig.contact.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="اینستاگرام وکسل"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.contact.telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تلگرام وکسل"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <Send className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="واتساپ وکسل"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
          © ۱۴۰۵ استودیو وب وکسل (Vexel) — تمامی حقوق محفوظ است. | Built{" "}
          <a
            href={siteConfig.contact.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cyan-300 hover:underline"
            dir="ltr"
          >
            {siteConfig.brand.handle}
          </a>
        </div>
      </div>
    </footer>
  );
}
