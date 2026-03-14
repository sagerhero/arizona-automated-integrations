"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default function ROICalculator() {
  const [socialHours, setSocialHours] = useState(5);
  const [leadsPerMonth, setLeadsPerMonth] = useState(20);
  const [hourlyRate, setHourlyRate] = useState(50);
  const [showResults, setShowResults] = useState(false);

  const socialTimeSaved = socialHours * 0.8; // 80% time savings
  const leadConversionImprovement = Math.round(leadsPerMonth * 0.25); // 25% more conversions
  const monthlySavings = Math.round(socialTimeSaved * 4 * hourlyRate); // weekly savings * 4 weeks
  const yearlyRevenue = Math.round(leadConversionImprovement * 12 * hourlyRate * 3); // rough estimate

  return (
    <SectionWrapper>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold mb-4">
            See What Automation Could{" "}
            <span className="text-primary-orange">Save You</span>
          </h2>
          <p className="text-foreground-muted text-lg">
            Play around with the sliders below to get a rough idea of how much
            time and money automation could put back in your pocket. These are
            conservative estimates based on what our clients typically see.
          </p>
        </div>

        <div className="bg-card-bg border border-card-border rounded-2xl p-6 sm:p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Inputs */}
            <div className="space-y-8">
              <div>
                <label className="block font-heading font-bold text-sm mb-3">
                  Hours spent on social media per week:{" "}
                  <span className="text-primary-orange">{socialHours} hours</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={socialHours}
                  onChange={(e) => setSocialHours(Number(e.target.value))}
                  className="w-full accent-primary-orange cursor-pointer"
                  aria-label="Hours spent on social media per week"
                />
                <div className="flex justify-between text-xs text-foreground-muted mt-1">
                  <span>1 hour</span>
                  <span>20 hours</span>
                </div>
              </div>

              <div>
                <label className="block font-heading font-bold text-sm mb-3">
                  Leads per month:{" "}
                  <span className="text-primary-orange">{leadsPerMonth}</span>
                </label>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={leadsPerMonth}
                  onChange={(e) => setLeadsPerMonth(Number(e.target.value))}
                  className="w-full accent-primary-orange cursor-pointer"
                  aria-label="Number of leads per month"
                />
                <div className="flex justify-between text-xs text-foreground-muted mt-1">
                  <span>5 leads</span>
                  <span>100 leads</span>
                </div>
              </div>

              <div>
                <label className="block font-heading font-bold text-sm mb-3">
                  Your hourly rate (or value of your time):{" "}
                  <span className="text-primary-orange">${hourlyRate}/hr</span>
                </label>
                <input
                  type="range"
                  min="25"
                  max="200"
                  step="5"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="w-full accent-primary-orange cursor-pointer"
                  aria-label="Your hourly rate"
                />
                <div className="flex justify-between text-xs text-foreground-muted mt-1">
                  <span>$25/hr</span>
                  <span>$200/hr</span>
                </div>
              </div>

              <button
                onClick={() => setShowResults(true)}
                className="w-full py-3 bg-primary-orange text-white font-heading font-bold rounded-xl hover:bg-primary-orange-dark transition-colors shadow-lg shadow-primary-orange/25 cursor-pointer"
              >
                Calculate My Savings
              </button>
            </div>

            {/* Results */}
            <div className="flex items-center">
              {showResults ? (
                <motion.div
                  className="w-full space-y-6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="bg-primary-orange/10 rounded-2xl p-6 text-center">
                    <p className="text-sm text-foreground-muted mb-1">
                      Estimated monthly time savings
                    </p>
                    <p className="text-4xl font-heading font-extrabold text-primary-orange">
                      {Math.round(socialTimeSaved * 4)} hours
                    </p>
                    <p className="text-sm text-foreground-muted mt-1">
                      That&apos;s about {Math.round((socialTimeSaved * 4) / 8)} full work days every month
                    </p>
                  </div>

                  <div className="bg-accent-blue/10 rounded-2xl p-6 text-center">
                    <p className="text-sm text-foreground-muted mb-1">
                      Estimated monthly dollar savings
                    </p>
                    <p className="text-4xl font-heading font-extrabold text-accent-blue">
                      ${monthlySavings.toLocaleString()}
                    </p>
                    <p className="text-sm text-foreground-muted mt-1">
                      Based on the value of your reclaimed time
                    </p>
                  </div>

                  <div className="bg-card-bg border border-card-border rounded-2xl p-6 text-center">
                    <p className="text-sm text-foreground-muted mb-1">
                      Potential additional yearly revenue from better lead conversion
                    </p>
                    <p className="text-3xl font-heading font-extrabold text-foreground">
                      ${yearlyRevenue.toLocaleString()}
                    </p>
                    <p className="text-sm text-foreground-muted mt-1">
                      From converting {leadConversionImprovement} more leads/month
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div className="w-full text-center text-foreground-muted">
                  <svg className="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <p className="text-sm">
                    Adjust the sliders and hit &quot;Calculate&quot; to see your estimated savings
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
