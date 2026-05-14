export type ListingCategory =
  | 'beach'
  | 'mountain'
  | 'city'
  | 'countryside';

export interface ListingHost {
  name: string;
  avatar: string;
}

export interface Listing {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  superhost: boolean;
  available: boolean;
  availableFrom: string; // ISO date string
  img: string;
  /** When set, used for gallery and detail; first entry should match hero `img`. */
  images?: string[];
  category: ListingCategory;
  host: ListingHost;
}