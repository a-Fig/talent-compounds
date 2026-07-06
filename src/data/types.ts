// Shared mock-data types for Talent Compounds v0.
// Image fields hold paths under /photos/... served from the public/ dir
// (see photo contract in the build brief — never hardcode fallback logic here,
// that lives in the <Photo> component).

export interface Service {
  id: string;
  creatorId: string;
  name: string;
  durationMin: number;
  price: number;
  photo: string;
}

export interface Product {
  id: string;
  creatorId: string;
  name: string;
  price: number;
  photo: string;
  kind: "press-ons" | "course" | "collection";
}

export interface Studio {
  id: string;
  name: string;
  area: string;
  city: string;
  photo?: string;
}

export interface Creator {
  id: string;
  name: string;
  role: string;
  city: string;
  state: string;
  rating: number;
  reviewCount: number;
  followers: number;
  verified: boolean;
  bio: string;
  tags: string[];
  avatar: string;
  coverPhotos: string[];
  portfolio: string[];
  services: Service[];
  products: Product[];
  studioIds: string[];
  featured: boolean;
  priceFrom: number;
  durationFromMin: number;
}

export interface ActivityRow {
  id: string;
  label: string;
  amount: number;
  source: string;
  photo: string;
  kind: "sale" | "booking" | "course" | "tip" | "product";
}

export interface EarningsPoint {
  date: string; // e.g. "May 1"
  value: number;
}

export interface DashboardData {
  creatorId: string;
  totalEarnings: number;
  followers: number;
  designSales: number;
  teachingRevenue: number;
  deltas: {
    totalEarnings: number;
    followers: number;
    designSales: number;
    teachingRevenue: number;
  };
  earningsSeries: EarningsPoint[];
  recentActivity: ActivityRow[];
  rangeLabel: string;
}

export const PLATFORM_FEE_RATE = 0.1;
