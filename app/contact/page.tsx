"use client";

import { motion } from "framer-motion";
import PageTransition from "@/components/layout/PageTransition";
import ContactForm from "@/components/contact/ContactForm";
import CalendlyEmbed from "@/components/contact/CalendlyEmbed";
import { CONTACT_EMAIL } from "@/lib/constants";

export default function ContactPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-background grain-overlay relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.span
            className="inline-block px-5 py-2 rounded-full bg-primary-orange/10 text-primary-orange font-heading font-bold text-sm mb-6 border border-primary-orange/20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Get In Touch
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Let&apos;s <span className="text-primary-orange">Talk</span>
          </motion.h1>
          <motion.p
            className="text-lg text-foreground-muted leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            We&apos;d love to hear from you. No pressure, no obligations — just a
            friendly conversation about how we can help your business run smarter.
          </motion.p>
        </div>
      </section>

      {/* Form + Calendly */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background-secondary">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <motion.div
            className="bg-card-bg border border-card-border rounded-2xl p-6 sm:p-8 shadow-sm"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-heading font-bold mb-2">Send Us a Message</h2>
            <p className="text-foreground-muted text-sm mb-6">
              Fill out the form and we&apos;ll get back to you within 24 hours.
            </p>
            <ContactForm />
          </motion.div>

          {/* Right column */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <CalendlyEmbed />

            <div className="bg-card-bg border border-card-border rounded-2xl p-6 sm:p-8 shadow-sm">
              <h3 className="text-xl font-heading font-bold mb-4">Other Ways to Reach Us</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-primary-orange/10 rounded-xl">
                  <svg className="w-5 h-5 text-primary-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground-muted hover:text-primary-orange transition-colors text-sm">
                  {CONTACT_EMAIL}
                </a>
              </div>

              {/* Friendly illustration area */}
              <div className="bg-gradient-to-br from-primary-orange/5 to-accent-blue/5 rounded-2xl p-6 text-center mt-4">
                <svg className="w-20 h-20 mx-auto mb-3 text-primary-orange/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
                <p className="text-sm text-foreground-muted italic">
                  &ldquo;We respond to every message personally — no bots, no
                  auto-replies. When you reach out, you&apos;re talking to a real
                  person who genuinely wants to help.&rdquo;
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
