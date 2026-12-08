export type ServiceIcon =
  | "bus"
  | "plane"
  | "briefcase"
  | "users"
  | "school"
  | "party"
  | "map"
  | "landmark"
  | "crown";

export interface Service {
  slug: string;
  title: string;
  summary: string;
  description: string;
  features: string[];
  image: string;
  icon: ServiceIcon;
  featured: boolean;
}

export type VehicleCategory =
  | "luxury-bus"
  | "mini-bus"
  | "coaster"
  | "van"
  | "suv"
  | "luxury-car";

export interface Vehicle {
  slug: string;
  name: string;
  category: VehicleCategory;
  passengers: number;
  luggage: number;
  facilities: string[];
  description: string;
  image: string;
  featured: boolean;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}
