"use client";

import PageTransition from "@/components/layout/PageTransition";
import Hero from "@/components/home/Hero";
import TrustedBy from "@/components/home/TrustedBy";
import Stats from "@/components/home/Stats";
import CaseStudies from "@/components/home/CaseStudies";
import ServicesPreview from "@/components/home/ServicesPreview";
import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ROICalculator from "@/components/home/ROICalculator";
import FAQSection from "@/components/home/FAQSection";
import NewsletterCTA from "@/components/home/NewsletterCTA";

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <TrustedBy />
      <Stats />
      <CaseStudies />
      <ServicesPreview />
      <HowItWorks />
      <WhyChooseUs />
      <ROICalculator />
      <FAQSection />
      <NewsletterCTA />
    </PageTransition>
  );
}
