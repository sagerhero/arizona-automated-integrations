"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { SERVICES } from "@/lib/constants";

function ServiceIcon({ type }: { type: string }) {
  const iconClass = "w-7 h-7";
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
              <div className="group relative bg-card-bg rounded-2xl p-8 h-full hover:-translate-y-1 transition-all duration-300 overflow-hidden border-l-4 border-l-primary-orange border border-card-border">
                <div className="mb-5 w-12 h-12 rounded-xl bg-primary-orange/10 flex items-center justify-center group-hover:bg-primary-orange group-hover:text-white transition-colors text-primary-orange">
                  <ServiceIcon type={service.icon} />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">
                  {service.title}
                </h3>
                <p className="text-foreground-muted leading-relaxed text-sm mb-5">
                  {service.shortDescription}
                </p>
                <span className="text-accent-blue font-heading font-semibold text-sm border-b border-accent-blue/30 pb-0.5 group-hover:border-accent-blue transition-colors">
                  Learn more
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
