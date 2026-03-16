"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-20 sm:bottom-0 left-0 right-0 z-40 p-4 cookie-slide-up">
      <div className="max-w-3xl mx-auto bg-card-bg border border-card-border rounded-2xl p-4 sm:p-5 shadow-2xl flex flex-col sm:flex-row items-center gap-4">
        <p className="text-sm text-foreground-muted flex-1">
          We use cookies to improve your experience. By continuing to browse, you agree to our use of cookies.{" "}
          <Link href="/privacy" className="text-primary-orange underline hover:no-underline">
            Learn More
          </Link>
        </p>
        <div className="flex gap-3 flex-shrink-0">
          <button
            onClick={accept}
            className="px-5 py-2 text-sm font-heading font-bold bg-gradient-to-r from-primary-orange to-primary-orange-dark text-white rounded-xl hover:brightness-110 transition-all cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
