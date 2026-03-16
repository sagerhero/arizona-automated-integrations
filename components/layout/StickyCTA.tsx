"use client";

import { useState, useEffect } from "react";
import { CALENDLY_URL } from "@/lib/constants";

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (dismissed || !visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sticky-cta-enter">
      <div className="bg-accent-blue/95 backdrop-blur-md text-white py-3 px-4 flex items-center justify-center gap-4 shadow-xl">
        <p className="text-sm font-heading font-semibold hidden sm:block">
          Ready to automate your business?
        </p>
        <a
          href={CALENDLY_URL}
          className="inline-flex items-center gap-2 px-5 py-2 bg-primary-orange text-white font-heading font-bold text-sm rounded-xl hover:bg-primary-orange-dark transition-colors"
        >
          Get a Free Consultation
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </a>
        <button
          onClick={() => setDismissed(true)}
          className="absolute right-3 p-1.5 text-white/60 hover:text-white transition-colors cursor-pointer"
          aria-label="Dismiss"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
