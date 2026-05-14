export type Role = 'ADMIN' | 'HOST' | 'GUEST';

export type ListingType = 'APARTMENT' | 'HOUSE' | 'VILLA' | 'CABIN';

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED';

export interface MockUser {
  id: string;
  name: string;
  email: string;
  username: string;
  password: string;
  phone: string;
  role: Role;
  avatar?: string;
  avatarPublicId?: string;
  createdAt: string;
  updatedAt: string;
  resetToken?: string;
  resetTokenExpiry?: string;
}

export interface MockListing {
  id: string;
  title: string;
  description: string;
  location: string;
  pricePerNight: number;
  guests: number;
  type: ListingType;
  amenities: string[];
  rating?: number;
  createdAt: string;
  updatedAt: string;
  hostId: string;
}

export interface MockBooking {
  id: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  total: number;
  status: BookingStatus;
  createdAt: string;
  userId: string;
  listingId: string;
}

export interface MockReview {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  userId: string;
  listingId: string;
}

export interface MockProfile {
  id: string;
  bio?: string;
  website?: string;
  country?: string;
  userId: string;
}

export interface MockListingPhoto {
  id: string;
  url: string;
  publicId?: string;
  createdAt: string;
  listingId: string;
}
