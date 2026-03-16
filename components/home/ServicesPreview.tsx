"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { SERVICES } from "@/lib/constants";

function ServiceIcon({ type }: { type: string }) {
  const iconClass = "w-10 h-10 text-primary-orange";
  switch (type) {
    case "social":
      return (
        <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
        </svg>
      );
    case "crm":
      return (
        <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    case "email":
      return (
        <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function ServicesPreview() {
  return (
    <SectionWrapper id="services">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-heading font-black mb-4">
          What We Can Do for <span className="text-primary-orange">Your Business</span>
        </h2>
        <p className="text-foreground-muted max-w-2xl mx-auto text-lg">
          Enterprise-level automation, tailored for businesses your size. Here
          are the three core ways we help you work smarter, not harder.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {SERVICES.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={`/services#${service.id}`}>
              <div className="group relative bg-card-bg border border-card-border rounded-2xl p-8 h-full shadow-[0_2px_8px_rgba(0,0,0,0.04),0_8px_32px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08),0_16px_48px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                {/* Hover accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-orange to-primary-orange-light scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div className="mb-5 p-3 bg-primary-orange/10 rounded-2xl w-fit group-hover:bg-primary-orange/20 transition-colors">
                  <ServiceIcon type={service.icon} />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-primary-orange transition-colors">
                  {service.title}
                </h3>
                <p className="text-foreground-muted leading-relaxed text-sm">
                  {service.shortDescription}
                </p>
                <div className="mt-5 inline-flex items-center text-primary-orange font-heading font-bold text-sm group-hover:gap-3 gap-2 transition-all">
                  Learn more
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
