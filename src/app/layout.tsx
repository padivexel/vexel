import type { Metadata } from "next";
import "@fontsource/vazirmatn/300.css";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";
import "@fontsource/vazirmatn/900.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "وکسل (Vexel) | طراحی سایت مدرن برای کسب‌وکارهای محلی و اینستاگرامی",
  description:
    "استودیو طراحی وب وکسل؛ تبدیل پیج اینستاگرام شما به یک وب‌سایت سریع، مدرن و موبایل‌محور برای افزایش فروش و اعتماد مشتریان.",
  keywords: [
    "طراحی سایت",
    "طراحی وب‌سایت فروشگاهی",
    "طراحی سایت برای پیج اینستاگرام",
    "وکسل",
    "Vexel",
    "سئو محلی",
  ],
  openGraph: {
    title: "وکسل (Vexel) | طراحی سایت مدرن برای کسب‌وکارهای محلی و اینستاگرامی",
    description:
      "فروش شما فقط محدود به دایرکت اینستاگرام نباشد. تبدیل پیج اینستاگرام به وب‌سایت سریع، مدرن و ۲۴ ساعته.",
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="dark scroll-smooth">
      <body className="min-h-screen bg-[#050816] text-[#F8FAFC] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
