import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
}

export default function Input({
  label,
  error,
  className = "",
  type = "text",
  ...props
}: InputProps) {
  return (
    <div className="flex flex-col space-y-1.5 w-full">
      {label && (
        <label className="font-sans text-xs uppercase tracking-wider font-semibold text-stone-500">
          {label}
        </label>
      )}
      <input
        type={type}
        className={`w-full bg-transparent border-b border-[#8E897E]/20 py-3 text-stone-900 placeholder-stone-400 focus:border-[#C5A880] focus:outline-none transition-colors duration-300 font-light text-base ${
          error ? "border-[#A85244] focus:border-[#A85244]" : ""
        } ${className}`}
        {...props}
      />
      {error && (
        <span className="font-sans text-xs text-[#A85244] font-medium mt-1">
          {error}
        </span>
      )}
    </div>
  );
}
