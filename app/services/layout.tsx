import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Social media automation, CRM setup & automation, email & SMS marketing automation — enterprise-grade tools configured for your Arizona business.",
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
