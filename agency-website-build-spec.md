# Project Specification: Vexel (وکسل) — Local Business Web Design Agency (Iran-Based)

## 1. Directive for the AI Developer

You are an expert Senior Frontend Engineer and UI/UX Designer. Build a complete, production-ready, high-converting landing page for **Vexel (وکسل)**, an Iran-based web design and development studio.

**Start building immediately based on this specification.** Do not ask clarifying questions unless something is technically blocked. Place all brand details (`Vexel`, `وکسل`, `@byvexel`, plus placeholders `[PHONE]`, `[TELEGRAM_ID]`, `[WHATSAPP_NUMBER]`) in a single `src/config/site.ts` file so the owner can easily update contact links later.

---

## 2. Brand Identity & Value Proposition

* **Brand Name:** Vexel / وکسل
* **Instagram Handle:** `@byvexel` (`https://instagram.com/byvexel`)
* **Suggested Domain:** `byvexel.ir` (or `vexel.ir`)
* **Tagline:** `فروش شما فقط محدود به دایرکت اینستاگرام نباشد` (Don't limit your sales to Instagram DMs)
* **Business Type:** Web design and development studio specializing in building modern, fast websites for local businesses in Iran.
* **Target Audience:** Local business owners (cafes, restaurants, beauty salons, dental/medical clinics, barbershops, boutiques, auto services) who currently rely **only on Instagram** to get customers.
* **Core Pitch:** Instagram is great for discovery, but you don't own your audience, DMs get messy, and customers searching on Google can't find you. **Vexel (وکسل)** turns your Instagram presence into a fast, modern, 24/7 digital storefront that builds trust and brings in automated orders/bookings.
* **Primary Conversion Goal:** Get the visitor to either message Vexel on **Telegram / WhatsApp / Instagram (`@byvexel`)** or submit a quick **Free Consultation / Demo Request** form.

---

## 3. Tech Stack & Iran-Specific Technical Requirements

* **Framework:** Next.js (App Router) with TypeScript.
* **Styling:** Tailwind CSS.
* **Animations:** Framer Motion (smooth scroll reveals, subtle hover glows, floating glass elements).
* **Icons:** `lucide-react`.
* **Language & Direction:**
  * Primary Language: **Persian (Farsi)** with `<html lang="fa" dir="rtl">`.
  * Ensure all Tailwind spacing, alignment, and icons respect RTL (`ms-`, `me-`, `ps-`, `pe-`, `text-start`, `rtl:rotate-180` for directional arrows).
* **Typography (CRITICAL FOR IRAN):**
  * Use **Vazirmatn** as the primary font.
  * Install via `@fontsource/vazirmatn` (or local font files) instead of relying on Google Fonts CDN, ensuring fast and reliable loading inside Iran without filtering/latency issues.
* **No Blocked Third-Party Dependencies:** Do not rely on Stripe, PayPal, reCAPTCHA, or external CDNs that may be restricted in Iran. Use native form handling with a clean client-side validation + simulated submission state (ready to hook up to a Telegram Bot API or webhook).
* **SEO Metadata (`layout.tsx`):**
  * Title: `وکسل (Vexel) | طراحی سایت مدرن برای کسب‌وکارهای محلی و اینستاگرامی`
  * Description: `استودیو طراحی وب وکسل؛ تبدیل پیج اینستاگرام شما به یک وب‌سایت سریع، مدرن و موبایل‌محور برای افزایش فروش و اعتماد مشتریان.`

---

## 4. Design System: Modern Glass & Techy

The aesthetic must feel **futuristic, trustworthy, and premium**—immediately proving to local business owners that **Vexel** builds cutting-edge websites.

* **Theme:** Dark mode by default.
* **Color Palette:**
  * **Background Base:** Deep Obsidian / Midnight Slate (`#050816` to `#090D1F`).
  * **Ambient Glows:** Soft, blurred radial gradients in the background using Electric Cyan (`#06B6D4`), Indigo/Violet (`#6366F1`), and subtle Emerald (`#10B981`) for "online/active" indicators.
  * **Glass Surfaces:** Semi-transparent dark cards (`bg-white/[0.04]` or `bg-slate-900/40`) with `backdrop-blur-xl`, crisp thin borders (`border border-white/10`), and subtle top-edge inner highlights (`hover:border-cyan-400/40 transition-all`).
  * **Text:** Crisp white (`#F8FAFC`) for headings, soft slate (`#94A3B8`) for body copy.
* **UI Details:**
  * Subtle dot-grid or mesh background overlay with low opacity (`opacity-20`).
  * Bento-grid layouts for services and features.
  * Smooth micro-interactions on buttons (glowing border effect or subtle shimmer).
  * Fully responsive, **mobile-first** design (most Iranian local business owners will open this link directly from `@byvexel` on Instagram or Telegram on their phones).

---

## 5. Page Architecture & Section Breakdown

### 1. Floating Glass Navbar

* Sticky top bar with `backdrop-blur-md` and rounded pill/container styling.
* **Right (Start):** Minimal geometric V-mark logo + **وکسل** (`Vexel`).
* **Center:** Smooth-scroll anchor links: `خدمات` (Services), `نمونه‌کارها` (Portfolio), `تعرفه‌ها` (Pricing), `سوالات متداول` (FAQ).
* **Left (End):** Primary CTA button: `مشاوره رایگان` (Free Consultation) with a subtle neon glow.
* Mobile: Clean slide-down glass menu.

### 2. Hero Section

* **Badge:** Glowing pill badge: `ویژه کسب‌وکارهای محلی و اینستاگرامی` (Built for local & Instagram businesses).
* **Headline (H1):** Bold, punchy Persian copy: `فروش شما فقط محدود به دایرکت اینستاگرام نباشد`
* **Subheadline:** Explain how **وکسل** builds fast, modern websites that create instant credibility, show up on Google, and take orders/bookings 24/7.
* **CTAs:**
  * Primary: `درخواست دمو رایگان` (Request a Free Demo) — scrolls to contact form.
  * Secondary (Glass button): `مشاهده نمونه‌کارها` (View Portfolio).
* **Visual Element:** A sleek, techy UI mockup built in pure CSS/Tailwind showing a glowing glass "Before vs. After" or a floating futuristic dashboard/mobile website preview card with live-looking metrics (e.g., `+۳۰۰٪ اعتماد مشتری`, `سفارش خودکار ۲۴ ساعته`, `رتبه برتر گوگل`).

### 3. Pain Points Section ("چرا فقط اینستاگرام کافی نیست؟")

* 3 or 4 glass cards comparing **Instagram-Only** vs. **Having a Professional Website**:
  1. **مالکیت کامل (Full Ownership):** No risk of losing your business to shadowbans, filtering, or hacked pages.
  2. **جستجو در گوگل (Google Visibility):** Capture local customers actively searching for your service on Google.
  3. **سفارش و نوبت‌دهی بدون دردسر (Automated Booking/Orders):** Stop answering the same "قیمت؟" (Price?) DMs at 2 AM.
  4. **اعتماد و پرستیژ برند (Brand Credibility):** Stand out from local competitors with a modern digital presence.

### 4. Services Bento Grid ("خدمات وکسل")

* Asymmetric modern Bento Grid using frosted glass cards:
  * **طراحی سایت شرکتی و خدماتی** (Service & Local Business Sites — clinics, salons, cafes).
  * **فروشگاه اینترنتی سریع** (Fast E-commerce — connected to Iranian payment gateways like ZarinPal).
  * **لندینگ‌پیج تبلیغاتی** (High-converting Landing Pages for Instagram ads).
  * **سئو محلی و گوگل مپ** (Local SEO & Google Maps optimization).
  * **طراحی اختصاصی و موبایل‌محور** (Mobile-first UI/UX tailored for Instagram traffic).

### 5. Portfolio / Concept Showcase ("نمونه‌کارها و دموها")

* Interactive category filter tabs: `همه` (All), `کافه و رستوران` (Cafe/Restaurant), `کلینیک و زیبایی` (Clinic/Beauty), `فروشگاهی` (Shop).
* 4–6 sleek glass project cards with placeholder preview frames, niche tags, key result badges (e.g., `سرعت لود زیر ۱ ثانیه`), and a `مشاهده دمو` (View Demo) button.

### 6. How It Works ("مراحل همکاری با وکسل")

* Clean 4-step horizontal/vertical timeline with glowing step numbers:
  1. **مشاوره و بررسی پیج شما** (Free consultation & Instagram audit).
  2. **طراحی پیش‌نمایش اختصاصی** (Custom UI/UX preview).
  3. **توسعه سریع و اتصال امکانات** (Fast development, mobile optimization, gateway/booking setup).
  4. **تحویل، آموزش و پشتیبانی** (Launch, training, and ongoing support).

### 7. Pricing Packages ("تعرفه‌های شفاف")

* 3 glass pricing tiers in **تومان (Toman)** with a highlighted "محبوب‌ترین" (Most Popular) middle card:
  * **پکیج استارت (Starter):** Ideal for getting off Instagram-only (1-page modern site, mobile-first, direct WhatsApp/Telegram/Call buttons, basic SEO).
  * **پکیج حرفه‌ای (Pro - Highlighted):** Multi-page business website or online menu/booking system, local SEO, admin panel, speed optimization, 3 months support.
  * **پکیج فروشگاهی / اختصاصی (Custom / E-commerce):** Full online store, ZarinPal/gateway integration, custom features, full SEO setup.
* Include a note below pricing: `امکان پرداخت مرحله‌ای و طراحی دمو اولیه قبل از شروع پروژه.` (Milestone payments and initial demo available).

### 8. FAQ Accordion ("سوالات متداول")

* Smooth Framer Motion accordion answering common local business owner objections:
  * How long does it take to build? (e.g., 7 to 14 days)
  * Do I need technical knowledge to manage it?
  * Can you connect my Instagram and online payment gateway?
  * What about domain (`.ir` / `.com`) and hosting?

### 9. Contact & Lead Capture Section ("شروع پروژه با وکسل")

* Split glass container:
  * **Right Side (Direct Contact):** Quick-action glass buttons for **Instagram DM (`@byvexel`)**, **Telegram**, **WhatsApp**, and **Phone Call** (crucial for Iranian users who prefer instant messaging over forms).
  * **Left Side (Quick Form):**
    * Name (`نام و نام خانوادگی`)
    * Phone Number or Telegram ID (`شماره تماس یا آیدی تلگرام`)
    * Instagram Page Handle (`آیدی پیج اینستاگرام شما - اختیاری`)
    * Business Type (`نوع کسب‌وکار`)
    * Submit Button: `دریافت مشاوره و دمو رایگان`

### 10. Footer

* Minimal dark glass footer with **Vexel (وکسل)** brand summary, quick links, social icons (Instagram `@byvexel`, Telegram, WhatsApp), and copyright notice: `© ۱۴۰۵ استودیو وب وکسل (Vexel) — تمامی حقوق محفوظ است. | Built @byvexel`

---

## 6. Project Structure & Code Quality Guidelines

Organize the codebase cleanly:

```text
src/
├── app/
│   ├── layout.tsx       # RTL setup, Vazirmatn font, dark background, Vexel metadata
│   ├── page.tsx         # Main landing page assembling all sections
│   └── globals.css      # Tailwind imports, custom glass utilities, scrollbars
├── config/
│   └── site.ts          # Brand info (Vexel / وکسل / @byvexel), links, pricing, and portfolio data
└── components/
    ├── Navbar.tsx
    ├── Hero.tsx
    ├── PainPoints.tsx
    ├── ServicesBento.tsx
    ├── Portfolio.tsx
    ├── Process.tsx
    ├── Pricing.tsx
    ├── FAQ.tsx
    ├── Contact.tsx
    └── Footer.tsx
```

* Keep all Persian copy natural, persuasive, and free of stiff machine-translated phrasing.
* Ensure zero hydration errors, clean TypeScript types, and smooth 60fps animations.
* Build the entire application now.