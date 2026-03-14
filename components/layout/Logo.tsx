"use client";

interface LogoProps {
  iconOnly?: boolean;
  className?: string;
}

export default function Logo({ iconOnly = false, className = "" }: LogoProps) {
  if (iconOnly) {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-8 h-8 ${className}`}
        aria-label="Arizona Automated Integrations logo"
      >
        {/* Desert horizon / sun */}
        <circle cx="24" cy="16" r="8" fill="#F97316" />
        <path
          d="M4 32 C8 24, 14 28, 18 22 C20 20, 22 26, 24 24 C26 22, 28 28, 32 20 C36 28, 40 24, 44 32"
          stroke="#1E3A5F"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Circuit/connection dots */}
        <circle cx="12" cy="28" r="2" fill="#F97316" />
        <circle cx="24" cy="24" r="2" fill="#F97316" />
        <circle cx="36" cy="26" r="2" fill="#F97316" />
        {/* Connection lines */}
        <path
          d="M14 28 L22 24 M26 24 L34 26"
          stroke="#F97316"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Cactus silhouette */}
        <path
          d="M38 32 L38 36 M36 34 L38 32 L40 34"
          stroke="#1E3A5F"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Base line */}
        <path
          d="M6 36 L42 36"
          stroke="#1E3A5F"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Gear teeth subtle */}
        <path
          d="M24 8 L24 6 M30 10 L32 8 M30 22 L32 24 M18 22 L16 24 M18 10 L16 8"
          stroke="#F97316"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10"
        aria-label="Arizona Automated Integrations logo"
      >
        <circle cx="24" cy="16" r="8" fill="#F97316" />
        <path
          d="M4 32 C8 24, 14 28, 18 22 C20 20, 22 26, 24 24 C26 22, 28 28, 32 20 C36 28, 40 24, 44 32"
          stroke="#1E3A5F"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="12" cy="28" r="2" fill="#F97316" />
        <circle cx="24" cy="24" r="2" fill="#F97316" />
        <circle cx="36" cy="26" r="2" fill="#F97316" />
        <path
          d="M14 28 L22 24 M26 24 L34 26"
          stroke="#F97316"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M38 32 L38 36 M36 34 L38 32 L40 34"
          stroke="#1E3A5F"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 36 L42 36"
          stroke="#1E3A5F"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M24 8 L24 6 M30 10 L32 8 M30 22 L32 24 M18 22 L16 24 M18 10 L16 8"
          stroke="#F97316"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="font-heading font-extrabold text-lg text-foreground">
          Arizona Automated
        </span>
        <span className="font-heading font-semibold text-xs text-primary-orange tracking-wide">
          INTEGRATIONS
        </span>
      </div>
    </div>
  );
}
