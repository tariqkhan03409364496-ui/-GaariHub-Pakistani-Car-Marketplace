import type { Vehicle, VehicleCategory } from "@/types";
import { images } from "./images";

export const vehicleCategories: Record<VehicleCategory, string> = {
  "luxury-bus": "Luxury Buses",
  "mini-bus": "Mini Buses",
  coaster: "Coasters",
  van: "Vans",
  suv: "SUVs",
  "luxury-car": "Luxury Cars",
};

/**
 * Fleet catalogue. Seed data for the Supabase `vehicles` table (Phase 4).
 * Replace images with photos of your own vehicles for best results.
 */
export const fleet: Vehicle[] = [
  {
    slug: "luxury-coach-50",
    name: "Luxury Coach 50-Seater",
    category: "luxury-bus",
    passengers: 50,
    luggage: 50,
    facilities: ["Reclining leather seats", "Climate control", "Wi-Fi", "USB charging", "PA system", "Large luggage hold"],
    description:
      "Our flagship touring coach for large groups, intercity travel and events. Smooth air suspension and panoramic windows make long journeys effortless.",
    image: images.heroCoach,
    featured: true,
  },
  {
    slug: "executive-coach-35",
    name: "Executive Coach 35-Seater",
    category: "luxury-bus",
    passengers: 35,
    luggage: 35,
    facilities: ["Extra legroom", "Climate control", "Wi-Fi", "Reading lights", "Curtains"],
    description:
      "A spacious mid-size coach for corporate groups and delegations who want premium comfort with a smaller footprint.",
    image: images.coachSunset,
    featured: false,
  },
  {
    slug: "mini-bus-22",
    name: "Mini Bus 22-Seater",
    category: "mini-bus",
    passengers: 22,
    luggage: 15,
    facilities: ["Air conditioning", "Comfort seats", "USB charging", "Luggage rack"],
    description:
      "Agile and economical for staff shuttles, school trips and mid-size groups moving around the city.",
    image: images.busInterior,
    featured: true,
  },
  {
    slug: "coaster-30",
    name: "Coaster 30-Seater",
    category: "coaster",
    passengers: 30,
    luggage: 20,
    facilities: ["Air conditioning", "High-back seats", "PA system", "Rear luggage area"],
    description:
      "The reliable workhorse of UAE group transport, ideal for staff transportation, events and airport group transfers.",
    image: images.coachDetail,
    featured: true,
  },
  {
    slug: "executive-van-12",
    name: "Executive Van 12-Seater",
    category: "van",
    passengers: 12,
    luggage: 10,
    facilities: ["Leather captain seats", "Climate control", "Wi-Fi", "Ambient lighting"],
    description:
      "A premium high-roof van for small delegations, family airport transfers and VIP group movements.",
    image: images.busPassengers,
    featured: false,
  },
  {
    slug: "premium-suv",
    name: "Premium SUV",
    category: "suv",
    passengers: 6,
    luggage: 4,
    facilities: ["Leather interior", "Climate control", "Wi-Fi", "Bottled water", "Phone chargers"],
    description:
      "Range Rover and Chevrolet Tahoe class SUVs for executives, families and desert routes that call for presence and space.",
    image: images.rangeRover,
    featured: true,
  },
  {
    slug: "executive-sedan",
    name: "Executive Sedan",
    category: "luxury-car",
    passengers: 3,
    luggage: 2,
    facilities: ["Rear climate control", "Massage seats", "Wi-Fi", "Privacy glass", "Uniformed chauffeur"],
    description:
      "Mercedes S-Class and BMW 7 Series class sedans for board members, VIP guests and special occasions.",
    image: images.executiveSedan,
    featured: true,
  },
  {
    slug: "luxury-coupe-chauffeur",
    name: "Prestige Chauffeur Car",
    category: "luxury-car",
    passengers: 3,
    luggage: 2,
    facilities: ["Premium sound", "Ambient lighting", "Wi-Fi", "Uniformed chauffeur"],
    description:
      "Arrive with distinction at weddings, galas and red-carpet events in our prestige chauffeur-driven cars.",
    image: images.luxurySedanNight,
    featured: false,
  },
];

export const featuredFleet = fleet.filter((v) => v.featured);
