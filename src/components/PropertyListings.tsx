"use client";

import { useMemo } from "react";
import { properties, searchProperties } from "@/lib/properties";
import type { SearchFilters } from "./SearchBar";

interface PropertyListingsProps {
  filters: SearchFilters;
}

export default function PropertyListings({ filters }: PropertyListingsProps) {
  const filtered = useMemo(() => {
    return searchProperties({
      guests: filters.guests,
      amenities:
        filters.amenities.length > 0 ? filters.amenities : undefined,
      checkIn: filters.checkIn || undefined,
      checkOut: filters.checkOut || undefined,
    });
  }, [filters]);

  return (
    <div className="mx-auto mt-10 max-w-4xl px-6 pb-24">
      <h3 className="text-xl font-semibold text-stone-700 mb-2 text-center">
        {filtered.length > 0 ? "Available Properties" : "No Properties Match"}
      </h3>
      <p className="text-center text-stone-500 mb-8">
        Obala kralja Tomislava 15, 21217 Kaštel Štafilić, Croatia
      </p>

      {filtered.length === 0 && (
        <div className="text-center py-12 bg-stone-50 rounded-2xl border border-stone-200">
          <div className="text-4xl mb-4">🏖️</div>
          <p className="text-stone-500">
            No properties match your current filters.
          </p>
          <p className="text-sm text-stone-400 mt-1">
            Try adjusting your dates, guest count, or amenity selections.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {filtered.map((prop) => (
          <div
            key={prop.id}
            className="rounded-2xl bg-white border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="aspect-[4/3] bg-gradient-to-br from-teal-200 to-amber-100 flex items-center justify-center relative">
              <span className="text-6xl opacity-40">
                {prop.id === "prop-sunset-studio" ? "🌅" : "⛵"}
              </span>
              <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-teal-800">
                {prop.city}
              </span>
              <span className="absolute top-3 right-3 rounded-full bg-teal-700 px-3 py-1 text-xs font-semibold text-white">
                ★ {prop.id === "prop-sunset-studio" ? "4.9" : "4.8"}
              </span>
            </div>
            <div className="p-5">
              <h4 className="font-semibold text-stone-900 text-lg">
                {prop.name}
              </h4>
              <p className="mt-1 text-sm text-stone-500">
                Up to {prop.maxGuests} guests · {prop.bedrooms} bedroom ·{" "}
                {prop.bathrooms} bath
              </p>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed line-clamp-2">
                {prop.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1">
                {prop.amenities.slice(0, 5).map((a) => (
                  <span
                    key={a}
                    className="rounded-full bg-teal-50 text-teal-700 px-2.5 py-0.5 text-xs font-medium"
                  >
                    {a}
                  </span>
                ))}
                {prop.amenities.length > 5 && (
                  <span className="rounded-full bg-stone-100 text-stone-500 px-2.5 py-0.5 text-xs font-medium">
                    +{prop.amenities.length - 5}
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-teal-700">
                  €{prop.basePricePerNight}
                  <span className="text-sm font-normal text-stone-400">
                    /night
                  </span>
                </span>
                <span className="text-xs text-stone-400">{prop.currency}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}