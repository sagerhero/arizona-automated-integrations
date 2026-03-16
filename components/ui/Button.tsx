"use client";

import { motion } from "framer-motion";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean;
  arrow?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  className = "",
  disabled = false,
  arrow = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-heading font-bold rounded-2xl transition-all duration-200 cursor-pointer";

  const variants = {
    primary:
      "bg-gradient-to-r from-primary-orange to-primary-orange-dark text-white shadow-lg shadow-primary-orange/25 hover:shadow-xl hover:shadow-primary-orange/40 hover:brightness-110",
    secondary:
      "bg-gradient-to-r from-accent-blue to-accent-blue-light text-white shadow-lg shadow-accent-blue/25 hover:shadow-xl hover:shadow-accent-blue/40",
    outline:
      "border-2 border-primary-orange text-primary-orange hover:bg-primary-orange hover:text-white",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-base",
    lg: "px-9 py-4.5 text-lg",
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`;

  const MotionComponent = href ? motion.a : motion.button;

  return (
    <MotionComponent
      href={href}
      onClick={onClick}
      type={href ? undefined : type}
      className={classes}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.03, y: disabled ? 0 : -1 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
    >
      {children}
      {arrow && (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      )}
    </MotionComponent>
  );
}
