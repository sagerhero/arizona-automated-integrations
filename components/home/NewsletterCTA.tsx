"use client";

import { useState } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log("Newsletter signup:", email);
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <SectionWrapper secondary>
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-gradient-to-br from-primary-orange/10 to-accent-blue/5 rounded-3xl p-8 sm:p-12 border border-primary-orange/10">
          <h2 className="text-3xl sm:text-4xl font-heading font-black mb-4">
            Stay in the <span className="text-primary-orange">Loop</span>
          </h2>
          <p className="text-foreground-muted text-lg mb-8">
            Get automation tips, industry insights, and behind-the-scenes looks at
            how we help Arizona businesses grow — delivered straight to your inbox.
            No spam, no fluff, just useful stuff.
          </p>

          {submitted ? (
            <div className="bg-card-bg border border-primary-orange/20 rounded-2xl p-6">
              <p className="text-primary-orange font-heading font-bold text-lg">
                You&apos;re in! Check your inbox for a welcome message.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 px-5 py-3.5 rounded-2xl border border-input-border bg-input-bg text-foreground placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-primary-orange"
                aria-label="Email address for newsletter"
              />
              <button
                type="submit"
                className="px-7 py-3.5 bg-gradient-to-r from-primary-orange to-primary-orange-dark text-white font-heading font-bold rounded-2xl hover:brightness-110 transition-all shadow-lg shadow-primary-orange/25 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}
