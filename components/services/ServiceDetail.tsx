"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { CALENDLY_URL } from "@/lib/constants";
import type { Service } from "@/lib/types";

export default function ServiceDetail({ service, index }: { service: Service; index: number }) {
  return (
    <section
      id={service.id}
      className={`py-20 px-4 sm:px-6 lg:px-8 ${index % 2 === 1 ? "bg-background-secondary" : "bg-background"}`}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold mb-6">
            {service.title}
          </h2>

          {/* Description paragraphs */}
          <div className="prose max-w-none mb-10">
            {service.description.split("\n\n").map((paragraph, i) => (
              <p key={i} className="text-foreground-muted leading-relaxed mb-4 text-base">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Before/After */}
          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            <div className="bg-red-500/5 border border-red-500/10 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <h3 className="font-heading font-bold text-red-500">Before Automation</h3>
              </div>
              <p className="text-foreground-muted text-sm">{service.beforeAfter.before}</p>
            </div>
            <div className="bg-green-500/5 border border-green-500/10 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <h3 className="font-heading font-bold text-green-500">After Automation</h3>
              </div>
              <p className="text-foreground-muted text-sm">{service.beforeAfter.after}</p>
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-10">
            <h3 className="text-xl font-heading font-bold mb-4">Key Benefits</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {service.benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary-orange flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-foreground-muted text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button href={CALENDLY_URL}>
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
