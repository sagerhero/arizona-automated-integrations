"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { CALENDLY_URL } from "@/lib/constants";
import type { Service } from "@/lib/types";

export default function ServiceDetail({ service, index }: { service: Service; index: number }) {
  return (
    <section
      id={service.id}
      className={`py-14 px-4 sm:px-6 lg:px-8 ${index % 2 === 1 ? "bg-background-secondary" : "bg-background"}`}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-heading font-black mb-4">
            {service.title}
          </h2>

          {/* Description — single paragraph */}
          <p className="text-foreground-muted leading-relaxed text-base mb-8 max-w-3xl">
            {service.description.split("\n\n")[0]}
          </p>

          {/* Compact grid: Before/After + Benefits side by side */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Before / After stacked */}
            <div className="space-y-3">
              <div className="flex gap-3 items-start bg-red-500/5 rounded-xl p-4 border border-red-500/10">
                <span className="flex-shrink-0 px-2 py-0.5 bg-red-500/10 rounded text-[11px] font-heading font-bold text-red-500 uppercase tracking-wider mt-0.5">Before</span>
                <p className="text-foreground-muted text-sm leading-relaxed">{service.beforeAfter.before}</p>
              </div>
              <div className="flex gap-3 items-start bg-green-500/5 rounded-xl p-4 border border-green-500/10">
                <span className="flex-shrink-0 px-2 py-0.5 bg-green-500/10 rounded text-[11px] font-heading font-bold text-green-600 uppercase tracking-wider mt-0.5">After</span>
                <p className="text-foreground-muted text-sm leading-relaxed">{service.beforeAfter.after}</p>
              </div>
            </div>

            {/* Benefits as a compact list */}
            <div className="space-y-2">
              {service.benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3 py-2">
                  <svg className="w-4 h-4 text-primary-orange flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-foreground text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button href={CALENDLY_URL} size="sm">
              Book a Free Consultation
            </Button>
            <Button href="/contact" variant="secondary" size="sm">
              Send Us a Message
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
