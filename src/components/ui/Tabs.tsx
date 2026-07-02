import React from "react";

interface TabOption {
  id: string;
  label: string;
}

interface TabsProps {
  options: TabOption[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export default function Tabs({
  options,
  activeTab,
  onChange,
  className = "",
}: TabsProps) {
  return (
    <div className={`border-b border-[#8E897E]/12 ${className}`}>
      <div className="flex space-x-8 overflow-x-auto no-scrollbar">
        {options.map((option) => {
          const isActive = option.id === activeTab;
          return (
            <button
              key={linkKey(option.id)}
              onClick={() => onChange(option.id)}
              className={`relative pb-4 text-sm font-medium tracking-wide transition-all duration-300 focus:outline-none whitespace-nowrap ${
                isActive
                  ? "text-[#0E171B] font-semibold"
                  : "text-stone-500 hover:text-[#0E171B]"
              }`}
            >
              {linkText(option.label)}
              {/* Sliding underline element */}
              <span
                className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A880] transition-transform duration-300 ease-out origin-left ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Helpers for clean keys and rendering labels
function linkKey(id: string): string {
  return `tab-trigger-${id}`;
}

function linkText(label: string): string {
  return label;
}
