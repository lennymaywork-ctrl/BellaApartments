import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "obsidian" | "champagne" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
}

export default function Button({
  children,
  variant = "obsidian",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  // Base classes for a premium button with sleek micro-interactions
  const baseStyles =
    "inline-flex items-center justify-center font-sans font-semibold rounded-full tracking-wide transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-[#C5A880]/50 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none hover:scale-[1.01]";

  // Style variants
  const variants = {
    obsidian:
      "bg-[#0E171B] text-white hover:bg-[#C5A880] hover:text-[#0E171B] border border-[#0E171B]",
    champagne:
      "bg-[#C5A880] text-[#0E171B] hover:bg-[#b0936f] hover:text-white border border-[#C5A880]/20",
    outline:
      "border border-[#8E897E]/30 bg-transparent text-[#0E171B] hover:bg-[#0E171B]/5 hover:border-[#0E171B]",
    ghost:
      "bg-transparent text-stone-600 hover:text-[#0E171B] hover:bg-stone-100",
  };

  // Size configurations
  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

// Ensure Tailwind-friendly classes resolve gracefully
const baseStyles = "inline-flex items-center justify-center font-sans font-semibold rounded-full tracking-wide transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-[#C5A880]/50 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none hover:scale-[1.01]";
const variants = {
  obsidian: "bg-[#0E171B] text-white hover:bg-[#C5A880] hover:text-[#0E171B] border border-[#0E171B]",
  champagne: "bg-[#C5A880] text-[#0E171B] hover:bg-[#b0936f] hover:text-white border border-[#C5A880]/20",
  outline: "border border-[#8E897E]/30 bg-transparent text-[#0E171B] hover:bg-[#0E171B]/5 hover:border-[#0E171B]",
  ghost: "bg-transparent text-stone-600 hover:text-[#0E171B] hover:bg-stone-100"
};
const sizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base"
};
