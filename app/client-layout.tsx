"use client";

import { ThemeProvider } from "@/lib/theme-context";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import CookieBanner from "@/components/layout/CookieBanner";
import ChatWidget from "@/components/chat/ChatWidget";
import StickyCTA from "@/components/layout/StickyCTA";
import ExitIntentPopup from "@/components/layout/ExitIntentPopup";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="min-h-screen">
        {children}
      </main>
      <Footer />
      <StickyCTA />
      <ChatWidget />
      <CookieBanner />
      <ExitIntentPopup />
    </ThemeProvider>
  );
}
