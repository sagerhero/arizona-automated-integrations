"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { CALENDLY_URL } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background-secondary">
        <div className="absolute inset-0 opacity-30">
          {/* Floating orbs */}
          <motion.div
            className="absolute w-96 h-96 rounded-full bg-primary-orange/10 blur-3xl"
            animate={{
              x: [0, 100, -50, 0],
              y: [0, -80, 60, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            style={{ top: "10%", left: "10%" }}
          />
          <motion.div
            className="absolute w-80 h-80 rounded-full bg-accent-blue/10 blur-3xl"
            animate={{
              x: [0, -80, 50, 0],
              y: [0, 60, -40, 0],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            style={{ top: "40%", right: "10%" }}
          />
          <motion.div
            className="absolute w-64 h-64 rounded-full bg-primary-orange-light/10 blur-3xl"
            animate={{
              x: [0, 60, -30, 0],
              y: [0, -50, 30, 0],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            style={{ bottom: "10%", left: "40%" }}
          />
        </div>
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary-orange/10 text-primary-orange font-heading font-bold text-sm mb-6">
            Built for Arizona Businesses
          </span>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold leading-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Your Business Deserves the{" "}
          <span className="text-primary-orange">Same Automation</span> the Big
          Companies Use
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-foreground-muted max-w-3xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          We take the powerful tools that multi-billion dollar companies use to
          run their businesses — and make them work for yours. No tech degree
          required. No massive budget needed. Just smarter systems that save you
          time, money, and headaches.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button href={CALENDLY_URL} size="lg">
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
          className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-foreground-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-orange" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Free consultation
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-orange" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            No long-term contracts
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-orange" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Setup in 2–4 weeks
          </div>
        </motion.div>
      </div>
    </section>
  );
}
