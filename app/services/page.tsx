"use client";

import { motion } from "framer-motion";
import PageTransition from "@/components/layout/PageTransition";
import ServiceDetail from "@/components/services/ServiceDetail";
import { SERVICES, CALENDLY_URL } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function ServicesPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-background grain-overlay relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-primary-orange/10 text-primary-orange font-heading font-bold text-sm mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            What We Do
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl font-heading font-extrabold mb-6"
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
            We offer three core services that cover the biggest automation
            opportunities for small and medium businesses. Each one is fully
            customized for your business, your industry, and your goals.
          </motion.p>
        </div>
      </section>

      {/* Quick Nav */}
      <div className="sticky top-16 sm:top-20 z-40 bg-background/90 backdrop-blur-md border-b border-card-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-4 overflow-x-auto">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              onClick={() =>
                document
                  .getElementById(service.id)
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="whitespace-nowrap text-sm font-heading font-semibold text-foreground-muted hover:text-primary-orange transition-colors cursor-pointer"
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

      {/* Bottom CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold mb-4">
            Not Sure Which Service Is{" "}
            <span className="text-primary-orange">Right for You?</span>
          </h2>
          <p className="text-foreground-muted text-lg mb-8">
            No worries — that&apos;s exactly what the free consultation is for. We&apos;ll
            learn about your business, identify the biggest opportunities for
            automation, and recommend a plan that makes sense for your budget and
            goals.
          </p>
          <Button href={CALENDLY_URL} size="lg">
            Book a Free Consultation
          </Button>
        </div>
      </section>
    </PageTransition>
  );
}
