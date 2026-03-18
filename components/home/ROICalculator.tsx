"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Button from "@/components/ui/Button";
import { CALENDLY_URL } from "@/lib/constants";

export default function ROICalculator() {
  const [socialHours, setSocialHours] = useState(5);
  const [leadsPerMonth, setLeadsPerMonth] = useState(20);
  const [hourlyRate, setHourlyRate] = useState(50);

  const socialTimeSaved = socialHours * 0.8;
  const leadConversionImprovement = Math.round(leadsPerMonth * 0.25);
  const monthlySavings = Math.round(socialTimeSaved * 4 * hourlyRate);
  const yearlyRevenue = Math.round(leadConversionImprovement * 12 * hourlyRate * 3);
  const totalHoursSaved = Math.round(socialTimeSaved * 4);
  const workDaysSaved = (totalHoursSaved / 8).toFixed(1);

  return (
    <SectionWrapper>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-black mb-4">
            See What Automation Could{" "}
            <span className="text-primary-orange">Save You</span>
          </h2>
          <p className="text-foreground-muted text-lg max-w-2xl mx-auto">
            Drag the sliders and watch the numbers update in real-time. These
            are conservative estimates based on what our clients typically see.
          </p>
        </div>

        <div className="bg-card-bg border border-card-border rounded-2xl p-6 sm:p-8 shadow-lg">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Inputs */}
            <div className="space-y-8">
              <div>
                <label className="flex justify-between items-center font-heading font-bold text-sm mb-3">
                  <span>Hours on social media per week</span>
                  <span className="text-primary-orange text-lg">{socialHours} hrs</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={socialHours}
                  onChange={(e) => setSocialHours(Number(e.target.value))}
                  className="w-full"
                  aria-label="Hours spent on social media per week"
                />
                <div className="flex justify-between text-xs text-foreground-muted mt-1">
                  <span>1 hr</span>
                  <span>20 hrs</span>
                </div>
              </div>

              <div>
                <label className="flex justify-between items-center font-heading font-bold text-sm mb-3">
                  <span>Leads per month</span>
                  <span className="text-primary-orange text-lg">{leadsPerMonth}</span>
                </label>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={leadsPerMonth}
                  onChange={(e) => setLeadsPerMonth(Number(e.target.value))}
                  className="w-full"
                  aria-label="Number of leads per month"
                />
                <div className="flex justify-between text-xs text-foreground-muted mt-1">
                  <span>5</span>
                  <span>100</span>
                </div>
              </div>

              <div>
                <label className="flex justify-between items-center font-heading font-bold text-sm mb-3">
                  <span>Value of your time</span>
                  <span className="text-primary-orange text-lg">${hourlyRate}/hr</span>
                </label>
                <input
                  type="range"
                  min="25"
                  max="200"
                  step="5"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="w-full"
                  aria-label="Your hourly rate"
                />
                <div className="flex justify-between text-xs text-foreground-muted mt-1">
                  <span>$25/hr</span>
                  <span>$200/hr</span>
                </div>
              </div>
            </div>

            {/* Live Results */}
            <div className="space-y-4">
              <motion.div
                className="bg-gradient-to-br from-primary-orange/10 to-primary-orange/5 rounded-2xl p-6 border border-primary-orange/10"
                key={`time-${totalHoursSaved}`}
                initial={{ scale: 0.98 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-sm text-foreground-muted mb-1 font-semibold">Monthly time savings</p>
                <p className="text-4xl font-heading font-black text-primary-orange">
                  {totalHoursSaved} hours
                </p>
                <p className="text-sm text-foreground-muted mt-1">
                  That&apos;s about <strong>{workDaysSaved} full work days</strong> every month
                </p>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-accent-blue/10 to-accent-blue/5 rounded-2xl p-6 border border-accent-blue/10"
                key={`money-${monthlySavings}`}
                initial={{ scale: 0.98 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-sm text-foreground-muted mb-1 font-semibold">Monthly dollar savings</p>
                <p className="text-4xl font-heading font-black text-accent-blue">
                  ${monthlySavings.toLocaleString()}
                </p>
                <p className="text-sm text-foreground-muted mt-1">
                  Based on the value of your reclaimed time
                </p>
              </motion.div>

              <motion.div
                className="bg-card-bg border border-card-border rounded-2xl p-6"
                key={`revenue-${yearlyRevenue}`}
                initial={{ scale: 0.98 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-sm text-foreground-muted mb-1 font-semibold">Potential added yearly revenue</p>
                <p className="text-3xl font-heading font-black text-foreground">
                  ${yearlyRevenue.toLocaleString()}
                </p>
                <p className="text-sm text-foreground-muted mt-1">
                  From converting {leadConversionImprovement} more leads/month
                </p>
              </motion.div>

              <div className="pt-2 text-center">
                <p className="text-sm text-foreground-muted mb-3">
                  Want to see exactly how much YOUR business could save?
                </p>
                <Button href={CALENDLY_URL} size="sm" variant="secondary">
                  Book a Free Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
