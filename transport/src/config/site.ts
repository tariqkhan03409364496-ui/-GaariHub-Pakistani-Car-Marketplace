/**
 * Brand and contact details used across the whole website.
 * Replace these sample values with your real company details before launch.
 */
export const siteConfig = {
  name: "AzureLine Transport",
  shortName: "AzureLine",
  legalName: "AzureLine Passenger Transport L.L.C.",
  tagline: "Premium passenger transport across the UAE",
  description:
    "Luxury bus rental, airport transfers, corporate and staff transportation, school transport, event shuttles and private tours across Dubai and the UAE.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  foundedYear: 2009,
  contact: {
    phone: "+971 4 555 0199",
    phoneHref: "tel:+97145550199",
    whatsapp: "971505550199", // international format, digits only (used for wa.me links)
    email: "bookings@azureline.ae",
    address: "Office 1204, Business Bay Tower, Business Bay, Dubai, UAE",
    mapQuery: "Business Bay, Dubai, United Arab Emirates",
    hours: [
      { days: "Operations desk", time: "24 hours, 7 days" },
      { days: "Office (Mon – Sat)", time: "8:00 AM – 7:00 PM" },
      { days: "Sunday", time: "10:00 AM – 4:00 PM" },
    ],
  },
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    x: "https://x.com/",
  },
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Fleet", href: "/fleet" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function whatsappLink(message = "Hello AzureLine, I would like a transport quote.") {
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
