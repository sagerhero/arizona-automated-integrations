"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof FormErrors]) {
      setErrors({ ...errors, [e.target.name]: undefined });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      console.log("Contact form submitted:", form);
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <motion.div
        className="bg-primary-orange/10 border border-primary-orange/20 rounded-2xl p-8 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <svg className="w-16 h-16 mx-auto mb-4 text-primary-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="text-2xl font-heading font-bold mb-2">Message Sent!</h3>
        <p className="text-foreground-muted">
          Thanks for reaching out! We&apos;ll get back to you within 24 hours.
        </p>
      </motion.div>
    );
  }

  const inputClass =
    "w-full px-4 py-3 rounded-2xl border border-input-border bg-input-bg text-foreground placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent transition-all duration-200 text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* 2-column row */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className="block font-heading font-bold text-sm mb-2">
            Full Name <span className="text-primary-orange">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            placeholder="John Smith"
            value={form.fullName}
            onChange={handleChange}
            required
            className={inputClass}
            aria-invalid={!!errors.fullName}
          />
          {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block font-heading font-bold text-sm mb-2">
            Email <span className="text-primary-orange">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="john@example.com"
            value={form.email}
            onChange={handleChange}
            required
            className={inputClass}
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
      </div>

      {/* 2-column row */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="block font-heading font-bold text-sm mb-2">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="(555) 123-4567"
            value={form.phone}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="service" className="block font-heading font-bold text-sm mb-2">
            Service Interested In
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={handleChange}
            className={`${inputClass} cursor-pointer`}
          >
            <option value="">Select an option...</option>
            <option value="social-media">Social Media Automation</option>
            <option value="crm">CRM Setup & Automation</option>
            <option value="email-sms">Email/SMS Marketing Automation</option>
            <option value="other">Not Sure / Other</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block font-heading font-bold text-sm mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="Tell us a little about your business and what you're looking for..."
          value={form.message}
          onChange={handleChange}
          rows={4}
          className={`${inputClass} resize-vertical`}
        />
      </div>

      <Button type="submit" className="w-full" disabled={loading} arrow>
        {loading ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
