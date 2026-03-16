"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/Button";
import { CALENDLY_URL } from "@/lib/constants";

const rotatingWords = [
  "Social Media",
  "Lead Follow-ups",
  "Email Campaigns",
  "Customer Outreach",
  "Appointment Reminders",
  "Invoice Processing",
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay">
      {/* Animated gradient background with morphing blobs */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-warm-glow" />
        {/* Floating orbs */}
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.3) 0%, transparent 70%)", top: "5%", left: "5%" }}
          animate={{ x: [0, 120, -60, 0], y: [0, -100, 80, 0], scale: [1, 1.2, 0.9, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, rgba(30,58,95,0.3) 0%, transparent 70%)", top: "35%", right: "5%" }}
          animate={{ x: [0, -90, 60, 0], y: [0, 70, -50, 0], scale: [1, 0.8, 1.1, 1] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[350px] h-[350px] rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, rgba(251,191,36,0.25) 0%, transparent 70%)", bottom: "10%", left: "35%" }}
          animate={{ x: [0, 70, -40, 0], y: [0, -60, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(249,115,22,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.4) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Decorative shapes */}
        <svg className="absolute top-20 right-10 w-20 h-20 opacity-10 text-primary-orange" viewBox="0 0 80 80" fill="currentColor">
          <circle cx="40" cy="40" r="3" /><circle cx="20" cy="20" r="2" /><circle cx="60" cy="20" r="2" /><circle cx="20" cy="60" r="2" /><circle cx="60" cy="60" r="2" />
          <line x1="20" y1="20" x2="40" y2="40" stroke="currentColor" strokeWidth="1" /><line x1="60" y1="20" x2="40" y2="40" stroke="currentColor" strokeWidth="1" />
          <line x1="20" y1="60" x2="40" y2="40" stroke="currentColor" strokeWidth="1" /><line x1="60" y1="60" x2="40" y2="40" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg className="absolute bottom-32 left-8 w-16 h-16 opacity-10 text-accent-blue" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 32 Q32 8 56 32 Q32 56 8 32Z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-5 py-2 rounded-full bg-primary-orange/10 text-primary-orange font-heading font-bold text-sm mb-8 border border-primary-orange/20">
            Built for Arizona Businesses
          </span>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-black leading-[1.1] mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Stop Doing{" "}
          <span className="relative inline-block">
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIndex}
                className="inline-block text-primary-orange"
                initial={{ y: 20, opacity: 0, rotateX: -40 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                exit={{ y: -20, opacity: 0, rotateX: 40 }}
                transition={{ duration: 0.35 }}
              >
                {rotatingWords[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
          <br />
          By Hand
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-foreground-muted max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          We bring the same automation tools that power billion-dollar companies to your
          Arizona business. No tech degree needed. No massive budget. Just smarter
          systems that work while you sleep.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button href={CALENDLY_URL} size="lg" arrow>
            Get a Free Consultation
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            What We Offer
          </Button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          className="mt-12 flex flex-wrap justify-center gap-6 sm:gap-8 text-sm text-foreground-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {[
            { icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", text: "Free consultation" },
            { icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z", text: "No long-term contracts" },
            { icon: "M13 10V3L4 14h7v7l9-11h-7z", text: "Setup in 2\u20134 weeks" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 bg-card-bg px-4 py-2 rounded-full border border-card-border">
              <svg className="w-4 h-4 text-primary-orange flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              {item.text}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Animated workflow visualization at bottom */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none overflow-hidden opacity-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <svg className="w-full h-full" viewBox="0 0 1200 100" preserveAspectRatio="none">
          <motion.path
            d="M0 80 Q150 20, 300 60 Q450 100, 600 40 Q750 -20, 900 60 Q1050 100, 1200 30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-primary-orange"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut", delay: 0.5 }}
          />
          {[150, 300, 450, 600, 750, 900, 1050].map((x, i) => (
            <motion.circle
              key={x}
              cx={x}
              cy={50}
              r="4"
              className="fill-primary-orange"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.2, duration: 0.3 }}
            />
          ))}
        </svg>
      </motion.div>
    </section>
  );
}
