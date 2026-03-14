"use client";

import PageTransition from "@/components/layout/PageTransition";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import ServicesPreview from "@/components/home/ServicesPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ROICalculator from "@/components/home/ROICalculator";
import FAQSection from "@/components/home/FAQSection";
import NewsletterCTA from "@/components/home/NewsletterCTA";

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Stats />
      <ServicesPreview />
      <WhyChooseUs />
      <ROICalculator />
      <FAQSection />
      <NewsletterCTA />
    </PageTransition>
  );
}
