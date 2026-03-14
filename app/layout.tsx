import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "./client-layout";

export const metadata: Metadata = {
  title: {
    default: "Arizona Automated Integrations | AI & Business Automation for Local Businesses",
    template: "%s | Arizona Automated Integrations",
  },
  description:
    "We bring enterprise-grade automation tools to small and medium Arizona businesses. Social media automation, CRM setup, email & SMS marketing — all configured for you.",
  keywords: [
    "business automation",
    "Arizona",
    "CRM setup",
    "social media automation",
    "email marketing",
    "SMS marketing",
    "small business automation",
    "AI automation",
    "Phoenix",
    "lead management",
  ],
  openGraph: {
    title: "Arizona Automated Integrations",
    description:
      "Empowering Arizona businesses with the same automation tools multi-billion dollar companies use.",
    url: "https://arizonaautomatedintegrations.com",
    siteName: "Arizona Automated Integrations",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arizona Automated Integrations",
    description:
      "Enterprise-grade automation for small & medium businesses in Arizona.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Arizona Automated Integrations",
              description:
                "AI & business automation agency serving small and medium businesses in Arizona.",
              email: "admin@arizonaautomatedintegrations.com",
              url: "https://arizonaautomatedintegrations.com",
              areaServed: {
                "@type": "State",
                name: "Arizona",
              },
              serviceType: [
                "Social Media Automation",
                "CRM Setup & Automation",
                "Email & SMS Marketing Automation",
              ],
            }),
          }}
        />
      </head>
      <body className="font-body antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
