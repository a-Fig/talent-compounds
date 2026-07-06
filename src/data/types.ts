// Shared mock-data types for Talent Compounds v0.
// Image fields hold paths under /photos/... served from the public/ dir
// (see photo contract in the build brief — never hardcode fallback logic here,
// that lives in the <Photo> component).

// Per-locale content field: everything that reads as prose or a label the
// user picks the language for (tags, service/product names, bios, activity
// titles/sources) carries both translations so `content-locale` data is a
// compile-time-checked pair, not a runtime lookup/fallback. Creator/city/
// studio names and USD prices are NOT wrapped in this — they stay
// untranslated per docs/design-language.md.
export interface Localized<T> {
  en: T;
  vi: T;
}

export interface Service {
  id: string;
  creatorId: string;
  name: Localized<string>;
  durationMin: number;
  price: number;
  photo: string;
}

export interface Product {
  id: string;
  creatorId: string;
  name: Localized<string>;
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
  role: Localized<string>;
  city: string;
  state: string;
  rating: number;
  reviewCount: number;
  followers: number;
  verified: boolean;
  bio: Localized<string>;
  tags: Localized<string>[];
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
  label: Localized<string>;
  amount: number;
  source: Localized<string>;
  photo: string;
  kind: "sale" | "booking" | "course" | "tip" | "product";
}

export interface EarningsPoint {
  date: Localized<string>; // e.g. "May 1" / "1 Th5"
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
  rangeLabel: Localized<string>;
}

export const PLATFORM_FEE_RATE = 0.1;
