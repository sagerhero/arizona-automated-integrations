"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import PageTransition from "@/components/layout/PageTransition";
import ServiceDetail from "@/components/services/ServiceDetail";
import { SERVICES, CALENDLY_URL } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState("");

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) setActiveTab(hash);

    const handleScroll = () => {
      for (const service of SERVICES) {
        const el = document.getElementById(service.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom > 150) {
            setActiveTab(service.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-background grain-overlay relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.span
            className="inline-block px-5 py-2 rounded-full bg-primary-orange/10 text-primary-orange font-heading font-bold text-sm mb-6 border border-primary-orange/20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            What We Do
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Our <span className="text-primary-orange">Services</span>
          </motion.h1>
          <motion.p
            className="text-lg text-foreground-muted leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Three core services that cover the biggest automation opportunities
            for small and medium businesses. Each one is fully customized for
            your business, your industry, and your goals.
          </motion.p>
        </div>
      </section>

      {/* Sticky Tab Nav */}
      <div className="sticky top-16 sm:top-20 z-40 bg-background/90 backdrop-blur-md border-b border-card-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-2 overflow-x-auto">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              onClick={() => {
                setActiveTab(service.id);
                document.getElementById(service.id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`relative whitespace-nowrap text-sm font-heading font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === service.id
                  ? "text-primary-orange bg-primary-orange/10"
                  : "text-foreground-muted hover:text-primary-orange hover:bg-primary-orange/5"
              }`}
            >
              {service.title}
            </button>
          ))}
        </div>
      </div>

      {/* Service Details */}
      {SERVICES.map((service, index) => (
        <ServiceDetail key={service.id} service={service} index={index} />
      ))}

      {/* Pricing hint */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background-secondary">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-card-bg border border-card-border rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-heading font-black mb-3">
              Transparent, Fair Pricing
            </h3>
            <p className="text-foreground-muted mb-4">
              Every business is different, so our pricing is customized to match your
              needs and budget. Most of our automation packages start at around{" "}
              <strong className="text-foreground">$500/month</strong>, and our clients typically
              see a positive ROI within the first 30-60 days.
            </p>
            <p className="text-sm text-foreground-muted">
              No hidden fees. No long-term contracts. Just results.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-heading font-black mb-4">
            Not Sure Which Service Is{" "}
            <span className="text-primary-orange">Right for You?</span>
          </h2>
          <p className="text-foreground-muted text-lg mb-8">
            No worries — that&apos;s exactly what the free consultation is for. We&apos;ll
            learn about your business, identify the biggest opportunities, and
            recommend a plan that makes sense for your budget.
          </p>
          <Button href={CALENDLY_URL} size="lg" arrow>
            Book a Free Consultation
          </Button>
        </div>
      </section>
    </PageTransition>
  );
}
