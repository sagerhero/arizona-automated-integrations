"use client";

import { motion } from "framer-motion";
import PageTransition from "@/components/layout/PageTransition";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Button from "@/components/ui/Button";
import { TEAM_MEMBERS, VALUES, CALENDLY_URL } from "@/lib/constants";

const avatarColors = ["from-primary-orange to-amber-400", "from-accent-blue to-blue-400", "from-emerald-500 to-teal-400"];

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-background grain-overlay relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.span
            className="inline-block px-5 py-2 rounded-full bg-primary-orange/10 text-primary-orange font-heading font-bold text-sm mb-6 border border-primary-orange/20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Our Story
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            We Believe Every Business Deserves{" "}
            <span className="text-primary-orange">Great Tools</span>
          </motion.h1>
          <motion.p
            className="text-lg text-foreground-muted leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Arizona Automated Integrations was born from a simple frustration:
            why do small businesses have to do everything the hard way?
          </motion.p>
        </div>
      </section>

      {/* Story with timeline */}
      <SectionWrapper secondary>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-heading font-black mb-8">How We Got Here</h2>

          <div className="relative pl-8 border-l-2 border-primary-orange/20 space-y-8">
            {[
              {
                year: "The Problem",
                text: "Our founder spent years working in the corporate tech world, building automation systems for companies you've definitely heard of. And something kept bugging them: these massive companies were using incredible tools to automate their operations — tools that saved them millions of dollars and thousands of hours every year.",
              },
              {
                year: "The Gap",
                text: "Meanwhile, the small businesses they grew up around — the local real estate agents, the family-owned plumbing companies, the neighborhood restaurants — were still doing everything by hand. Tracking leads on sticky notes. Sending follow-up emails one at a time. Posting on social media whenever they could find a spare moment.",
              },
              {
                year: "The Realization",
                text: "It didn't seem fair. These small business owners were working twice as hard as any corporate executive, but they didn't have access to the same tools. Not because the tools didn't exist — but because nobody had made them accessible. Nobody had translated them from \"enterprise speak\" into \"real business owner speak.\"",
              },
              {
                year: "The Solution",
                text: "That's why we started Arizona Automated Integrations. We take the same automation platforms, CRM systems, and marketing tools that Fortune 500 companies use — and we set them up, customize them, and manage them for local Arizona businesses. No six-figure consulting contracts. No confusing tech jargon. Just smart systems that let you compete with the big guys.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.year}
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="absolute -left-[41px] w-4 h-4 rounded-full bg-primary-orange border-4 border-background-secondary" />
                <div className="bg-card-bg border border-card-border rounded-2xl p-6">
                  <span className="text-xs font-heading font-bold text-primary-orange uppercase tracking-wider">{item.year}</span>
                  <p className="text-foreground-muted leading-relaxed mt-2 text-sm">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Values */}
      <SectionWrapper>
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-black mb-4">
            Our <span className="text-primary-orange">Values</span>
          </h2>
          <p className="text-foreground-muted max-w-2xl mx-auto text-lg">
            These aren&apos;t just words on a wall. They&apos;re the principles that guide every decision we make.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {VALUES.map((value, index) => (
            <motion.div
              key={value.title}
              className="bg-card-bg border border-card-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="font-heading font-bold text-lg mb-2 text-primary-orange">
                {value.title}
              </h3>
              <p className="text-foreground-muted text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Team */}
      <SectionWrapper secondary>
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-black mb-4">
            Meet the <span className="text-primary-orange">Team</span>
          </h2>
          <p className="text-foreground-muted max-w-2xl mx-auto text-lg">
            We&apos;re a small team with big expertise — and we genuinely care about
            helping your business grow.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.name}
              className="group bg-card-bg border border-card-border rounded-2xl p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Avatar — geometric style */}
              <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${avatarColors[index % avatarColors.length]} mx-auto mb-4 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}>
                <span className="text-3xl font-heading font-black text-white">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <h3 className="font-heading font-bold text-lg">{member.name}</h3>
              <p className="text-primary-orange text-sm font-semibold mb-3">
                {member.role}
              </p>
              <p className="text-foreground-muted text-sm leading-relaxed">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-heading font-black mb-4">
            Ready to <span className="text-primary-orange">Get Started?</span>
          </h2>
          <p className="text-foreground-muted text-lg mb-8">
            Book a free consultation and let&apos;s talk about how we can help your
            business work smarter. No pressure, no sales pitch — just an honest
            conversation about your needs.
          </p>
          <Button href={CALENDLY_URL} size="lg" arrow>
            Book a Free Consultation
          </Button>
        </div>
      </SectionWrapper>
    </PageTransition>
  );
}
