"use client";

import { useState, useEffect } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 cookie-slide-up">
      <div className="max-w-4xl mx-auto bg-card-bg border border-card-border rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col sm:flex-row items-center gap-4">
        <p className="text-sm text-foreground-muted flex-1">
          We use cookies to improve your experience on our site. By continuing to browse, you agree to our use of cookies.
        </p>
        <div className="flex gap-3 flex-shrink-0">
          <button
            onClick={decline}
            className="px-4 py-2 text-sm font-heading font-bold text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="px-4 py-2 text-sm font-heading font-bold bg-primary-orange text-white rounded-xl hover:bg-primary-orange-dark transition-colors cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
