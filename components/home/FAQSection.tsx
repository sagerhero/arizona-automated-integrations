"use client";

import { useState, useMemo } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Accordion from "@/components/ui/Accordion";
import { FAQS } from "@/lib/constants";

export default function FAQSection() {
  const [search, setSearch] = useState("");

  const filteredFaqs = useMemo(() => {
    if (!search.trim()) return FAQS;
    const lower = search.toLowerCase();
    return FAQS.filter(
      (faq) =>
        faq.question.toLowerCase().includes(lower) ||
        faq.answer.toLowerCase().includes(lower)
    );
  }, [search]);

  return (
    <SectionWrapper>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-heading font-black mb-4">
            Got <span className="text-primary-orange">Questions?</span>
          </h2>
          <p className="text-foreground-muted text-lg mb-6">
            We get it — automation sounds techy and maybe a little intimidating.
            Here are answers to the things people ask us most.
          </p>
          <div className="relative max-w-md mx-auto">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-input-border bg-input-bg text-foreground placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-primary-orange text-sm"
              aria-label="Search frequently asked questions"
            />
          </div>
        </div>

        {filteredFaqs.length === 0 ? (
          <p className="text-center text-foreground-muted py-8">
            No questions match your search. Try a different term or{" "}
            <button
              onClick={() => {
                const chatBtn = document.querySelector("[aria-label='Open chat']") as HTMLButtonElement;
                chatBtn?.click();
              }}
              className="text-primary-orange font-semibold underline cursor-pointer"
            >
              chat with us directly
            </button>.
          </p>
        ) : (
          <Accordion items={filteredFaqs} />
        )}

        <div className="mt-8 text-center">
          <p className="text-foreground-muted text-sm">
            Still have questions?{" "}
            <button
              onClick={() => {
                const chatBtn = document.querySelector("[aria-label='Open chat']") as HTMLButtonElement;
                chatBtn?.click();
              }}
              className="text-primary-orange font-semibold underline cursor-pointer"
            >
              Chat with us
            </button>{" "}
            — we&apos;re happy to help.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
