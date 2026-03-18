"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";

const differentiators = [
  {
    title: "Enterprise Tools, Local Prices",
    description:
      "The same automation platforms used by Fortune 500 companies — but configured and priced for your small or medium business. No six-figure contracts here.",
  },
  {
    title: "Actually Local (Not Just a Name)",
    description:
      "We're based right here in Arizona. We know the local market, we know local businesses, and we're a phone call away — not a ticket in some support queue.",
  },
  {
    title: "White-Glove Setup",
    description:
      "We don't hand you a login and wish you luck. We build, configure, test, and launch everything for you. Then we stick around to make sure it's working perfectly.",
  },
  {
    title: "Proven Results, Not Promises",
    description:
      "Our clients see an average 3x return on their investment. We track real numbers — hours saved, leads captured, deals closed — so you can see the impact for yourself.",
  },
];

export default function WhyChooseUs() {
  return (
    <SectionWrapper secondary>
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-heading font-black mb-4">
          Why Arizona Businesses <span className="text-primary-orange">Choose Us</span>
        </h2>
        <p className="text-foreground-muted max-w-2xl mx-auto text-lg">
          We&apos;re not just another tech company. We&apos;re your neighbors, and we&apos;re
          here to make sure your business has every advantage the big guys have.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-0">
        {differentiators.map((item, index) => (
          <motion.div
            key={item.title}
            className="group flex gap-5 py-6 border-b border-card-border last:border-b-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <span className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-orange text-white flex items-center justify-center font-heading font-bold text-sm">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="font-heading font-bold text-lg mb-1">{item.title}</h3>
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
