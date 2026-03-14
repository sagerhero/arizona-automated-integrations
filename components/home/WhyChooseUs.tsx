"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";

const differentiators = [
  {
    title: "Enterprise Tools, Local Prices",
    description:
      "The same automation platforms used by Fortune 500 companies — but configured and priced for your small or medium business. No six-figure contracts here.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Actually Local (Not Just a Name)",
    description:
      "We're based right here in Arizona. We know the local market, we know local businesses, and we're a phone call away — not a ticket in some support queue.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "White-Glove Setup",
    description:
      "We don't hand you a login and wish you luck. We build, configure, test, and launch everything for you. Then we stick around to make sure it's working perfectly.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Proven Results, Not Promises",
    description:
      "Our clients see an average 3x return on their investment. We track real numbers — hours saved, leads captured, deals closed — so you can see the impact for yourself.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  return (
    <SectionWrapper secondary>
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-heading font-extrabold mb-4">
          Why Arizona Businesses <span className="text-primary-orange">Choose Us</span>
        </h2>
        <p className="text-foreground-muted max-w-2xl mx-auto text-lg">
          We&apos;re not just another tech company. We&apos;re your neighbors, and we&apos;re
          here to make sure your business has every advantage the big guys have.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {differentiators.map((item, index) => (
          <motion.div
            key={item.title}
            className="bg-card-bg border border-card-border rounded-2xl p-6 flex gap-4"
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="flex-shrink-0 p-3 bg-primary-orange/10 rounded-xl h-fit text-primary-orange">
              {item.icon}
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-foreground-muted leading-relaxed text-sm">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
