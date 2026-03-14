"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Input from "@/components/ui/Input";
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
    // Simulate form submission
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
          Thanks for reaching out! We&apos;ll get back to you within 24 hours. In the meantime,
          feel free to book a consultation directly on our calendar.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-1" noValidate>
      <Input
        label="Full Name"
        name="fullName"
        placeholder="John Smith"
        value={form.fullName}
        onChange={handleChange}
        required
        error={errors.fullName}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        placeholder="john@example.com"
        value={form.email}
        onChange={handleChange}
        required
        error={errors.email}
      />
      <Input
        label="Phone Number"
        name="phone"
        type="tel"
        placeholder="(555) 123-4567"
        value={form.phone}
        onChange={handleChange}
      />
      <Input
        label="Service Interested In"
        name="service"
        value={form.service}
        onChange={handleChange}
        options={[
          { value: "social-media", label: "Social Media Automation" },
          { value: "crm", label: "CRM Setup & Automation" },
          { value: "email-sms", label: "Email/SMS Marketing Automation" },
          { value: "other", label: "Not Sure / Other" },
        ]}
      />
      <Input
        label="Message"
        name="message"
        placeholder="Tell us a little about your business and what you're looking for..."
        value={form.message}
        onChange={handleChange}
        textarea
      />
      <Button type="submit" className="w-full mt-2" disabled={loading}>
        {loading ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
