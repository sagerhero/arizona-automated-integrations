"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import Accordion from "@/components/ui/Accordion";
import { FAQS } from "@/lib/constants";

export default function FAQSection() {
  return (
    <SectionWrapper>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold mb-4">
            Got <span className="text-primary-orange">Questions?</span>
          </h2>
          <p className="text-foreground-muted text-lg">
            We get it — automation sounds techy and maybe a little intimidating.
            Here are answers to the things people ask us most.
          </p>
        </div>
        <Accordion items={FAQS} />
      </div>
    </SectionWrapper>
  );
}
