"use client";

import { CALENDLY_URL } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function CalendlyEmbed() {
  return (
    <div className="bg-card-bg border border-card-border rounded-2xl p-8 text-center">
      <svg className="w-16 h-16 mx-auto mb-4 text-primary-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <h3 className="text-2xl font-heading font-bold mb-3">
        Prefer to Talk Live?
      </h3>
      <p className="text-foreground-muted mb-6 max-w-md mx-auto">
        Skip the form and book a free 30-minute consultation directly on our
        calendar. No pressure, no obligations — just a friendly conversation
        about how we can help your business.
      </p>
      <Button href={CALENDLY_URL} size="lg">
        Book a Free Consultation
      </Button>
    </div>
  );
}
