"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ExitIntentPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const shown = sessionStorage.getItem("exit-popup-shown");
    if (shown) return;

    let timer: NodeJS.Timeout;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 5) {
        setVisible(true);
        sessionStorage.setItem("exit-popup-shown", "true");
        document.removeEventListener("mouseout", handleMouseLeave);
        clearTimeout(timer);
      }
    };

    // Also show after 45 seconds as fallback
    timer = setTimeout(() => {
      if (!sessionStorage.getItem("exit-popup-shown")) {
        setVisible(true);
        sessionStorage.setItem("exit-popup-shown", "true");
        document.removeEventListener("mouseout", handleMouseLeave);
      }
    }, 45000);

    document.addEventListener("mouseout", handleMouseLeave);

    return () => {
      document.removeEventListener("mouseout", handleMouseLeave);
      clearTimeout(timer);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log("Exit intent lead:", email);
      setSubmitted(true);
    }
  };

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setVisible(false)}
        />

        {/* Popup */}
        <motion.div
          className="relative bg-card-bg rounded-2xl shadow-2xl max-w-md w-full p-8 border border-card-border"
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", duration: 0.4 }}
        >
          <button
            onClick={() => setVisible(false)}
            className="absolute top-4 right-4 p-1 text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
            aria-label="Close popup"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary-orange/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>

            <h3 className="text-2xl font-heading font-black mb-2">Before you go...</h3>
            <p className="text-foreground-muted text-sm mb-6">
              Grab our free guide: <strong>&ldquo;5 Automations Every Small Business Should Set Up Today&rdquo;</strong> — quick wins you can start using this week.
            </p>

            {submitted ? (
              <div className="bg-primary-orange/10 rounded-xl p-4">
                <p className="text-primary-orange font-heading font-bold">
                  Check your inbox! The guide is on its way.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-input-border bg-input-bg text-foreground placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-primary-orange text-sm"
                  aria-label="Email for free guide"
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-primary-orange to-primary-orange-dark text-white font-heading font-bold rounded-xl hover:brightness-110 transition-all cursor-pointer"
                >
                  Send Me the Guide
                </button>
              </form>
            )}

            <p className="text-xs text-foreground-muted mt-4">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
