// Real property data from NestReady Booking Engine schema (seed data)
// Two premium studio apartments in Kaštel Štafilić, Croatia

export interface PropertyData {
  id: string;
  name: string;
  description: string;
  locationRegion: string;
  city: string;
  address: string;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  basePricePerNight: number;
  currency: string;
  amenities: string[];
  images: string[];
}

export interface AvailabilityBlock {
  id: string;
  propertyId: string;
  startDate: string;
  endDate: string;
  status: "available" | "blocked" | "booked";
}

export const properties: PropertyData[] = [
  {
    id: "prop-sunset-studio",
    name: "Sunset Studio",
    description:
      "Ein charmantes Studio-Apartment mit atemberaubendem Sonnenuntergangsblick auf die Adria. Ruhig gelegen in Kaštel Štafilić, nur 10 Autominuten von Trogir und 20 Minuten vom Flughafen Split entfernt. Mit privatem Balkon, voll ausgestatteter Küchenzeile und modernem Badezimmer.",
    locationRegion: "adria-croatia",
    city: "Kaštel Štafilić",
    address: "Obala kralja Tomislava 15, 21218 Kaštel Štafilić, Kroatien",
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    basePricePerNight: 120,
    currency: "EUR",
    amenities: [
      "WLAN",
      "Klimaanlage",
      "Meerblick",
      "Balkon",
      "Küchenzeile",
      "Smart-TV",
      "Kostenloser Parkplatz",
      "Waschmaschine",
    ],
    images: [],
  },
  {
    id: "prop-marina-view",
    name: "Marina View Apartment",
    description:
      "Modernes Ein-Schlafzimmer-Apartment mit Blick auf die Marina der Kaštela-Bucht. Hell und luftig mit bodentiefen Fenstern. In fußläufiger Entfernung zu Restaurants, Cafés und der Uferpromenade. Ideal für Paare oder kleine Familien, die die dalmatinische Küste erkunden.",
    locationRegion: "adria-croatia",
    city: "Kaštel Štafilić",
    address: "Obala kralja Tomislava 15, 21218 Kaštel Štafilić, Kroatien",
    maxGuests: 3,
    bedrooms: 1,
    bathrooms: 1,
    basePricePerNight: 150,
    currency: "EUR",
    amenities: [
      "WLAN",
      "Klimaanlage",
      "Marina-Blick",
      "Voll ausgestattete Küche",
      "Smart-TV",
      "Kostenloser Parkplatz",
      "Grill",
      "Gartenzugang",
    ],
    images: [],
  },
];

// Initial availability blocks for peak season 2026
export const availabilityBlocks: AvailabilityBlock[] = [
  {
    id: "avail-sunset-jul",
    propertyId: "prop-sunset-studio",
    startDate: "2026-07-01",
    endDate: "2026-07-31",
    status: "available",
  },
  {
    id: "avail-sunset-aug",
    propertyId: "prop-sunset-studio",
    startDate: "2026-08-01",
    endDate: "2026-08-31",
    status: "available",
  },
  {
    id: "avail-marina-jul",
    propertyId: "prop-marina-view",
    startDate: "2026-07-01",
    endDate: "2026-07-31",
    status: "available",
  },
  {
    id: "avail-marina-aug",
    propertyId: "prop-marina-view",
    startDate: "2026-08-01",
    endDate: "2026-08-31",
    status: "available",
  },
];

/**
 * Check if a property is available for a given date range.
 * Uses the same logic as the NestReady BookingEngine AvailabilityService.
 */
export function isPropertyAvailable(
  propertyId: string,
  checkIn: string,
  checkOut: string
): boolean {
  // If no dates selected, assume available
  if (!checkIn || !checkOut) return true;

  // Check that an available block covers the requested range
  const coveringBlock = availabilityBlocks.find(
    (block) =>
      block.propertyId === propertyId &&
      block.status === "available" &&
      block.startDate <= checkIn &&
      block.endDate >= checkOut
  );

  return !!coveringBlock;
}

/**
 * Get all properties that match search filters + are available for date range.
 */
export function searchProperties(
  filters: {
    checkIn?: string;
    checkOut?: string;
    guests?: number;
    amenities?: string[];
  } = {}
) {
  return properties.filter((prop) => {
    // Filter by guest count
    if (filters.guests && prop.maxGuests < filters.guests) return false;

    // Filter by amenities (if any selected, property must have all)
    if (filters.amenities && filters.amenities.length > 0) {
      const hasAll = filters.amenities.every((a) => prop.amenities.includes(a));
      if (!hasAll) return false;
    }

    // Filter by date availability
    if (filters.checkIn && filters.checkOut) {
      if (!isPropertyAvailable(prop.id, filters.checkIn, filters.checkOut)) {
        return false;
      }
    }

    return true;
  });
}