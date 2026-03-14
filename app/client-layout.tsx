"use client";

import { ThemeProvider } from "@/lib/theme-context";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import CookieBanner from "@/components/layout/CookieBanner";
import ChatWidget from "@/components/chat/ChatWidget";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ScrollProgress />
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <ChatWidget />
      <CookieBanner />
    </ThemeProvider>
  );
}
