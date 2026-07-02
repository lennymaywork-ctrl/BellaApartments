"use client";

import { useState, useMemo } from "react";
import { properties, searchProperties } from "@/lib/properties";

export interface SearchFilters {
  checkIn: string;
  checkOut: string;
  guests: number;
  amenities: string[];
}

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
}

const amenityOptions = [
  "WLAN",
  "Klimaanlage",
  "Meerblick",
  "Balkon",
  "Küchenzeile",
  "Smart-TV",
  "Kostenloser Parkplatz",
  "Voll ausgestattete Küche",
  "Grill",
  "Gartenzugang",
];

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    checkIn: "",
    checkOut: "",
    guests: 1,
    amenities: [],
  });
  const [showFilters, setShowFilters] = useState(false);

  const toggleAmenity = (amenity: string) => {
    setFilters((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  const clearFilters = () => {
    const cleared = {
      checkIn: "",
      checkOut: "",
      guests: 1,
      amenities: [],
    };
    setFilters(cleared);
    onSearch(cleared);
  };

  const availableProperties = useMemo(
    () => searchProperties(filters),
    [filters]
  );

  return (
    <div className="mx-auto max-w-4xl -mt-10 relative z-10 px-6">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white border border-stone-200 shadow-lg p-6 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label
              htmlFor="checkIn"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1"
            >
              Check-in
            </label>
            <input
              type="date"
              id="checkIn"
              value={filters.checkIn}
              onChange={(e) =>
                setFilters({ ...filters, checkIn: e.target.value })
              }
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <div>
            <label
              htmlFor="checkOut"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1"
            >
              Check-out
            </label>
            <input
              type="date"
              id="checkOut"
              value={filters.checkOut}
              onChange={(e) =>
                setFilters({ ...filters, checkOut: e.target.value })
              }
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <div>
            <label
              htmlFor="guests"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1"
            >
              Gäste
            </label>
            <select
              id="guests"
              value={filters.guests}
              onChange={(e) =>
                setFilters({ ...filters, guests: Number(e.target.value) })
              }
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "Gast" : "Gäste"}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end gap-2">
            <button
              type="submit"
              className="flex-1 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
            >
              Suchen
            </button>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="rounded-lg border border-stone-300 px-3 py-2.5 text-sm text-stone-600 hover:bg-stone-50 transition-colors"
              title="Ausstattungsfilter umschalten"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z"
                />
              </svg>
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="border-t border-stone-100 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">
              Ausstattung
            </p>
            <div className="flex flex-wrap gap-2">
              {amenityOptions.map((amenity) => (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => toggleAmenity(amenity)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${
                    filters.amenities.includes(amenity)
                      ? "bg-teal-100 text-teal-800 border-teal-300"
                      : "bg-white text-stone-600 border-stone-300 hover:border-teal-300 hover:text-teal-700"
                  }`}
                >
                  {amenity}
                </button>
              ))}
            </div>
            <div className="mt-3 flex justify-between items-center">
              <span className="text-xs text-stone-400">
                {filters.amenities.length > 0
                  ? `${filters.amenities.length} ausgewählt`
                  : "Keine Ausstattung ausgewählt"}
              </span>
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-medium text-teal-700 hover:text-teal-800 transition-colors"
              >
                Filter zurücksetzen
              </button>
            </div>
          </div>
        )}

        <div className="border-t border-stone-100 pt-3 text-xs text-stone-500 text-center">
          {filters.checkIn && filters.checkOut
            ? `${availableProperties.length} von ${properties.length} Unterkünften für die gewählten Daten verfügbar`
            : `${properties.length} Unterkünfte in Kaštel Štafilić, Kroatien verfügbar`}
        </div>
      </form>
    </div>
  );
}