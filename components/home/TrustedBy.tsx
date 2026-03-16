"use client";

const logos = [
  { name: "Desert Ridge Realty", initials: "DR" },
  { name: "Copper State Plumbing", initials: "CS" },
  { name: "Valley Pro Landscaping", initials: "VP" },
  { name: "Sonoran Solar Solutions", initials: "SS" },
  { name: "Mesa Home Services", initials: "MH" },
  { name: "Cactus & Co Real Estate", initials: "CC" },
];

function LogoPlaceholder({ name, initials }: { name: string; initials: string }) {
  return (
    <div className="flex items-center gap-2 px-6 py-3 opacity-50 hover:opacity-80 transition-opacity flex-shrink-0" title={name}>
      <div className="w-8 h-8 rounded-lg bg-accent-blue/10 flex items-center justify-center">
        <span className="text-xs font-heading font-bold text-accent-blue">{initials}</span>
      </div>
      <span className="text-sm font-heading font-semibold text-foreground-muted whitespace-nowrap">{name}</span>
    </div>
  );
}

export default function TrustedBy() {
  return (
    <section className="py-8 border-y border-card-border bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-heading font-bold uppercase tracking-widest text-foreground-muted mb-6">
          Trusted by 50+ Arizona businesses
        </p>
      </div>
      <div className="relative">
        <div className="flex animate-marquee" style={{ width: "max-content" }}>
          {[...logos, ...logos, ...logos, ...logos].map((logo, i) => (
            <LogoPlaceholder key={`${logo.initials}-${i}`} name={logo.name} initials={logo.initials} />
          ))}
        </div>
      </div>
    </section>
  );
}
