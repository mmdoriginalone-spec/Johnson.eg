import type { Metadata } from "next";
import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import Intro from "@/components/Intro";
import SmoothScroll from "@/components/SmoothScroll";
import Motion from "@/components/Motion";
import "./globals.css";

const display = Alexandria({ subsets: ["arabic", "latin"], weight: ["600", "700", "800"], variable: "--font-display" });
const body = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

export const metadata: Metadata = {
  title: { default: "جونسون | حماية وعناية العربيات", template: "%s | جونسون" },
  description:
    "جونسون — الوكيل المعتمد لأفلام حماية الطلاء PPF والعازل الحراري الأصلي. ضمان لحد 10 سنين.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar-EG" dir="rtl" suppressHydrationWarning>
      <head>
        {/* بيعرّف الـ CSS إن الجافاسكريبت شغال، عشان العناصر اللي هتتحرك تستخبى لحد ما الحركة تبدأ */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className={`${display.variable} ${body.variable}`}>
        <Intro />
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
        <Motion />
      </body>
    </html>
  );
}
