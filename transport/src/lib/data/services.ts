import type { Service } from "@/types";
import { images } from "./images";

/**
 * Service catalogue. In Phase 4 this becomes the seed data for the
 * Supabase `services` table and a fallback when the database is not configured.
 */
export const services: Service[] = [
  {
    slug: "bus-rental",
    title: "Bus Rental",
    summary: "Chauffeur-driven coaches from 14 to 60 seats for any group, any distance.",
    description:
      "Hire a modern, fully insured coach with a professional driver for day trips, intercity travel, pilgrimages or multi-day itineraries. Hourly, daily and monthly rates with transparent, all-inclusive pricing.",
    features: ["14 – 60 seat coaches", "Hourly, daily & monthly hire", "Fuel, tolls & driver included", "GPS-tracked vehicles"],
    image: images.coachSunset,
    icon: "bus",
    featured: true,
  },
  {
    slug: "airport-transfers",
    title: "Airport Transfers",
    summary: "On-time pickups at DXB, DWC, AUH and SHJ with live flight monitoring.",
    description:
      "Arrive relaxed. We track your flight in real time, adjust for delays and meet you in the arrivals hall with a name board. Ideal for individuals, families, delegations and airline crews.",
    features: ["Live flight tracking", "Meet & greet in arrivals", "60 min free waiting", "Child seats on request"],
    image: images.airportApron,
    icon: "plane",
    featured: true,
  },
  {
    slug: "corporate-transportation",
    title: "Corporate Transportation",
    summary: "Reliable executive travel for meetings, roadshows and visiting delegations.",
    description:
      "Dedicated account management, monthly invoicing and a fleet that reflects your brand. From board-member chauffeuring to conference shuttles, every trip is planned to the minute.",
    features: ["Dedicated account manager", "Monthly consolidated invoicing", "Executive-trained chauffeurs", "Confidentiality assured"],
    image: images.corporateTeam,
    icon: "briefcase",
    featured: true,
  },
  {
    slug: "staff-transportation",
    title: "Staff Transportation",
    summary: "Daily employee shuttles with optimised routes and shift-based schedules.",
    description:
      "Keep your workforce moving with punctual, comfortable daily transport. We design routes around your shift patterns, report on attendance and scale capacity as your team grows.",
    features: ["Route planning & optimisation", "Shift-based scheduling", "Back-up vehicles on standby", "Monthly performance reports"],
    image: images.busPassengers,
    icon: "users",
    featured: true,
  },
  {
    slug: "school-transportation",
    title: "School Transportation",
    summary: "Safe, supervised school runs with trained drivers and attendants.",
    description:
      "Peace of mind for parents and schools: RTA-compliant buses, trained female attendants, CCTV and live tracking so families know exactly when to expect pickup and drop-off.",
    features: ["Trained bus attendants", "CCTV & live GPS tracking", "Seat belts on every seat", "Parent notifications"],
    image: images.busInterior,
    icon: "school",
    featured: false,
  },
  {
    slug: "event-transportation",
    title: "Event Transportation",
    summary: "Guest shuttles and logistics for conferences, weddings and exhibitions.",
    description:
      "From a 50-guest wedding to a 5,000-delegate exhibition, we plan shuttle loops, staff a transport desk on site and coordinate every arrival so your guests never wait.",
    features: ["On-site transport coordinator", "Shuttle loop planning", "Branded vehicles available", "VIP & guest manifests"],
    image: images.conference,
    icon: "party",
    featured: true,
  },
  {
    slug: "private-tours",
    title: "Private Tours",
    summary: "Tailor-made day trips across the Emirates with a private driver.",
    description:
      "Explore Abu Dhabi, Al Ain, Hatta, Fujairah and the desert at your own pace. Choose your stops, set your schedule and travel in a private vehicle with a knowledgeable driver.",
    features: ["Fully customisable itinerary", "Multilingual drivers", "Hotel pickup & drop-off", "Desert & mountain routes"],
    image: images.desertSuv,
    icon: "map",
    featured: false,
  },
  {
    slug: "city-tours",
    title: "City Tours",
    summary: "Discover Dubai's landmarks in comfort, from Old Dubai to the Marina.",
    description:
      "Half-day and full-day sightseeing tours covering Burj Khalifa, the souks, Jumeirah, Palm Jumeirah and Dubai Marina. Perfect for tourists, school trips and corporate guests.",
    features: ["Half-day & full-day options", "Iconic landmark stops", "Photo stops included", "Group & private formats"],
    image: images.dubaiBurjKhalifa,
    icon: "landmark",
    featured: false,
  },
  {
    slug: "luxury-transportation",
    title: "Luxury Transportation",
    summary: "First-class chauffeur service in premium sedans and SUVs.",
    description:
      "For VIPs, executives and special occasions: immaculate luxury vehicles, discreet chauffeurs in uniform and white-glove service from the moment the door opens.",
    features: ["Mercedes, BMW & Range Rover fleet", "Uniformed chauffeurs", "Complimentary water & Wi-Fi", "Discreet VIP protocol"],
    image: images.executiveSedan,
    icon: "crown",
    featured: true,
  },
];

export const featuredServices = services.filter((s) => s.featured);
