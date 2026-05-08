export type ListingCategory =
  | 'beach'
  | 'mountain'
  | 'city'
  | 'countryside';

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
  category: ListingCategory;
}