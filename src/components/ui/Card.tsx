import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export default function Card({
  children,
  className = "",
  hoverEffect = false,
  ...props
}: CardProps) {
  // Premium, ultra-soft diffused ambient shadow for a high-end physical/architectural appearance
  const shadowStyle = {
    boxShadow:
      "0 10px 40px rgba(14, 23, 27, 0.02), 0 1px 3px rgba(142, 137, 126, 0.05)",
  };

  const baseStyles =
    "bg-white rounded-2xl border border-[#8E897E]/12 p-6 transition-all duration-500 ease-out";
  const hoverStyles = hoverEffect
    ? "hover:translate-y-[-4px] hover:border-[#C5A880]/30 hover:shadow-[0_20px_50px_rgba(197,168,128,0.06)]"
    : "";

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${className}`}
      style={shadowStyle}
      {...props}
    >
      {children}
    </div>
  );
}

// Subcomponents for structured Card layout
export function CardHeader({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`mb-4 flex flex-col space-y-1.5 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={`font-serif text-2xl font-normal leading-none tracking-tight text-[#0E171B] ${className}`}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={`text-sm text-stone-500 font-light ${className}`} {...props}>
      {children}
    </p>
  );
}

export function CardContent({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`py-2 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`mt-4 flex items-center pt-4 border-t border-[#8E897E]/10 ${className}`} {...props}>
      {children}
    </div>
  );
}
