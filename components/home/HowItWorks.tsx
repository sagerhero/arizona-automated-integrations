"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";

const steps = [
  {
    number: "01",
    title: "Book a Free Call",
    description:
      "We'll chat about your business and find the biggest automation opportunities. No sales pitch — just an honest conversation about what's possible.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "We Build Your System",
    description:
      "We design, configure, and test everything. You don't touch a thing — we handle all the technical setup and make sure it works perfectly for your workflow.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Watch It Work",
    description:
      "Sit back and watch your business run smoother than ever. We handle the ongoing maintenance too — if anything needs adjusting, we're on it.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <SectionWrapper secondary>
      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-heading font-black mb-4">
          How It <span className="text-primary-orange">Works</span>
        </h2>
        <p className="text-foreground-muted max-w-2xl mx-auto text-lg">
          Getting started is stupidly simple. Three steps and you&apos;re on your
          way to a business that runs itself.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 relative">
        {/* Connecting lines (desktop) */}
        <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-primary-orange/30 via-primary-orange to-primary-orange/30" />

        {steps.map((step, index) => (
          <motion.div
            key={step.number}
            className="relative text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            {/* Step circle */}
            <div className="relative mx-auto mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-orange to-primary-orange-dark text-white flex items-center justify-center mx-auto shadow-lg shadow-primary-orange/20 relative z-10">
                {step.icon}
              </div>
              <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent-blue text-white text-xs font-heading font-bold flex items-center justify-center z-20 shadow-md">
                {step.number}
              </span>
            </div>

            <h3 className="text-xl font-heading font-bold mb-3">{step.title}</h3>
            <p className="text-foreground-muted text-sm leading-relaxed max-w-xs mx-auto">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
