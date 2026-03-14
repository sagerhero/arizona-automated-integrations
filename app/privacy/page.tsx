import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Arizona Automated Integrations.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-heading font-extrabold mb-8">Privacy Policy</h1>
      <div className="space-y-6 text-foreground-muted leading-relaxed">
        <p>
          <strong className="text-foreground">Last updated:</strong> January 1, 2026
        </p>

        <h2 className="text-2xl font-heading font-bold text-foreground mt-8">Information We Collect</h2>
        <p>
          When you use our website, we may collect information you provide directly to us,
          such as your name, email address, phone number, and any messages you send through
          our contact form. We also collect certain information automatically, including your
          IP address, browser type, and pages visited.
        </p>

        <h2 className="text-2xl font-heading font-bold text-foreground mt-8">How We Use Your Information</h2>
        <p>
          We use the information we collect to respond to your inquiries, provide our services,
          send you marketing communications (only if you opt in), improve our website, and
          comply with legal obligations.
        </p>

        <h2 className="text-2xl font-heading font-bold text-foreground mt-8">Information Sharing</h2>
        <p>
          We do not sell, trade, or otherwise transfer your personal information to outside
          parties. This does not include trusted third parties who assist us in operating our
          website, conducting our business, or serving you, as long as those parties agree to
          keep this information confidential.
        </p>

        <h2 className="text-2xl font-heading font-bold text-foreground mt-8">Cookies</h2>
        <p>
          Our website uses cookies to enhance your experience. You can choose to disable
          cookies through your browser settings, but this may affect some features of the site.
        </p>

        <h2 className="text-2xl font-heading font-bold text-foreground mt-8">Your Rights</h2>
        <p>
          You have the right to access, correct, or delete your personal information at any time.
          To exercise these rights, please contact us at admin@arizonaautomatedintegrations.com.
        </p>

        <h2 className="text-2xl font-heading font-bold text-foreground mt-8">Contact Us</h2>
        <p>
          If you have questions about this privacy policy, please contact us at{" "}
          <a href="mailto:admin@arizonaautomatedintegrations.com" className="text-primary-orange hover:underline">
            admin@arizonaautomatedintegrations.com
          </a>.
        </p>
      </div>
    </div>
  );
}
