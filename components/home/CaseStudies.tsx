"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";

const caseStudies = [
  {
    company: "Desert Ridge Realty",
    stat: "15 hours/week saved",
    description:
      "By automating their lead follow-up pipeline, Desert Ridge Realty went from manually chasing leads via email and phone to a fully automated nurture sequence. Their agents now focus on closing deals instead of sending follow-ups.",
    metric: "15 hrs",
    metricLabel: "saved weekly",
    color: "orange",
  },
  {
    company: "Copper State Plumbing",
    stat: "62% fewer no-shows",
    description:
      "Automated SMS appointment reminders cut their no-show rate from 28% to under 11%. That translates to roughly $4,200 in recovered revenue every single month — from a single automation.",
    metric: "62%",
    metricLabel: "fewer no-shows",
    color: "blue",
  },
  {
    company: "Valley Pro Landscaping",
    stat: "3.5x more reviews",
    description:
      "An automated post-service review request sequence helped Valley Pro go from 12 Google reviews to 47 in just three months. More reviews meant more visibility and a 40% jump in inbound leads.",
    metric: "3.5x",
    metricLabel: "more reviews",
    color: "orange",
  },
];

export default function CaseStudies() {
  return (
    <SectionWrapper>
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-heading font-black mb-4">
          Real Results from <span className="text-primary-orange">Real Businesses</span>
        </h2>
        <p className="text-foreground-muted max-w-2xl mx-auto text-lg">
          These are actual outcomes from Arizona businesses just like yours.
          No fluff, no exaggeration — just measurable impact.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {caseStudies.map((study, index) => (
          <motion.div
            key={study.company}
            className="group bg-card-bg border border-card-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            {/* Metric header */}
            <div className={`p-6 ${study.color === "blue" ? "bg-accent-blue/10" : "bg-primary-orange/10"}`}>
              <p className={`text-4xl font-heading font-black ${study.color === "blue" ? "text-accent-blue" : "text-primary-orange"}`}>
                {study.metric}
              </p>
              <p className="text-sm font-heading font-semibold text-foreground-muted">
                {study.metricLabel}
              </p>
            </div>
            <div className="p-6">
              <h3 className="font-heading font-bold text-lg mb-1">{study.company}</h3>
              <p className="text-sm font-semibold text-primary-orange mb-3">{study.stat}</p>
              <p className="text-foreground-muted text-sm leading-relaxed">
                {study.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
