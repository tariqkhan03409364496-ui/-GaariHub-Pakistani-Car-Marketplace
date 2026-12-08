import type { Stat, Testimonial } from "@/types";

/**
 * Home page content.
 * IMPORTANT: the figures and testimonials below are SAMPLE CONTENT for the design.
 * Replace them with your company's real numbers and real client reviews before launch
 * (from Phase 5 they are editable in the admin dashboard).
 */
export const stats: Stat[] = [
  { value: 15, suffix: "+", label: "Years of service" },
  { value: 120, suffix: "+", label: "Vehicles in our fleet" },
  { value: 850, suffix: "k", label: "Passengers moved yearly" },
  { value: 98, suffix: "%", label: "On-time performance" },
];

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Mitchell",
    role: "Head of Events",
    company: "Global Expo Partners",
    quote:
      "They moved more than 3,000 delegates over four days without a single missed pickup. The on-site coordinator was outstanding and the coaches were immaculate.",
    rating: 5,
  },
  {
    name: "Omar Al Hashimi",
    role: "HR Director",
    company: "Gulf Logistics Group",
    quote:
      "Our staff transport used to be a daily headache. Since switching, attendance is up and complaints have disappeared. Reporting every month is a real bonus.",
    rating: 5,
  },
  {
    name: "Priya Raman",
    role: "Travel Coordinator",
    company: "Horizon Tech",
    quote:
      "Airport transfers for our visiting teams are now completely hands-off. Flights are tracked, drivers are always waiting and the invoicing is clean.",
    rating: 5,
  },
];

export const whyChooseUs = [
  {
    title: "Safety, certified",
    body: "RTA-licensed vehicles, fully insured trips and drivers trained in defensive driving and first aid.",
    icon: "shield",
  },
  {
    title: "Always on time",
    body: "GPS-tracked fleet, live flight monitoring and a 24/7 operations desk that plans for the unexpected.",
    icon: "clock",
  },
  {
    title: "Professional chauffeurs",
    body: "Uniformed, multilingual and courteous drivers with an average of eight years on UAE roads.",
    icon: "badge",
  },
  {
    title: "Transparent pricing",
    body: "All-inclusive quotes with fuel, tolls, parking and driver allowances built in. No surprises.",
    icon: "receipt",
  },
] as const;

export const processSteps = [
  { title: "Tell us your plans", body: "Share pickup, destination, date and group size online, by phone or on WhatsApp." },
  { title: "Receive your quote", body: "Our team confirms availability and sends a clear, all-inclusive quote within the hour." },
  { title: "Travel in comfort", body: "Your chauffeur arrives early, your route is tracked and our desk is on call 24/7." },
] as const;
