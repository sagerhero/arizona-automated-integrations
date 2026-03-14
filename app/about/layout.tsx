import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Arizona Automated Integrations — our mission to bring enterprise-grade automation tools to small and medium businesses in Arizona.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
