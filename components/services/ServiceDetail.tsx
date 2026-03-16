"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { CALENDLY_URL } from "@/lib/constants";
import type { Service } from "@/lib/types";

export default function ServiceDetail({ service, index }: { service: Service; index: number }) {
  return (
    <section
      id={service.id}
      className={`py-20 px-4 sm:px-6 lg:px-8 ${index % 2 === 1 ? "bg-background-secondary" : "bg-background"} grain-overlay relative`}
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-heading font-black mb-8">
            {service.title}
          </h2>

          {/* Description with pull quotes */}
          <div className="mb-12">
            {service.description.split("\n\n").map((paragraph, i) => (
              <p key={i} className="text-foreground-muted leading-relaxed mb-4 text-base">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Before/After — visual comparison */}
          <div className="mb-12">
            <h3 className="text-xl font-heading font-bold mb-6 text-center">The Transformation</h3>
            <div className="grid sm:grid-cols-2 gap-0 sm:gap-0 rounded-2xl overflow-hidden border border-card-border shadow-lg">
              {/* Before */}
              <div className="bg-red-500/5 p-8 relative">
                <div className="absolute top-4 left-4 px-3 py-1 bg-red-500/10 rounded-full">
                  <span className="text-xs font-heading font-bold text-red-500 uppercase tracking-wider">Before</span>
                </div>
                <div className="mt-8">
                  <svg className="w-12 h-12 text-red-400/50 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-foreground-muted text-sm leading-relaxed">{service.beforeAfter.before}</p>
                </div>
              </div>
              {/* Arrow divider */}
              <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="w-12 h-12 rounded-full bg-primary-orange text-white flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>
              {/* Mobile arrow */}
              <div className="sm:hidden flex justify-center py-2 bg-gradient-to-b from-red-500/5 to-green-500/5">
                <div className="w-10 h-10 rounded-full bg-primary-orange text-white flex items-center justify-center shadow-lg">
                  <svg className="w-4 h-4 rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>
              {/* After */}
              <div className="bg-green-500/5 p-8 relative">
                <div className="absolute top-4 left-4 px-3 py-1 bg-green-500/10 rounded-full">
                  <span className="text-xs font-heading font-bold text-green-600 uppercase tracking-wider">After</span>
                </div>
                <div className="mt-8">
                  <svg className="w-12 h-12 text-green-400/50 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-foreground-muted text-sm leading-relaxed">{service.beforeAfter.after}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-10">
            <h3 className="text-xl font-heading font-bold mb-6">Key Benefits</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {service.benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3 bg-card-bg border border-card-border rounded-xl p-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-orange/10 flex items-center justify-center mt-0.5">
                    <svg className="w-3.5 h-3.5 text-primary-orange" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-foreground text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button href={CALENDLY_URL} arrow>
              Book a Free Consultation
            </Button>
            <Button href="/contact" variant="outline">
              Send Us a Message
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
