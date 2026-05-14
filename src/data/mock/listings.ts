import type { MockListing } from './types';

export const listings: MockListing[] = [
  {
    id: 'listing-001',
    title: 'Tuscan Hilltop House',
    description:
      'A quiet stone house with vineyard views, a chef-ready kitchen, and a shaded terrace for long dinners.',
    location: 'Tuscany, Italy',
    pricePerNight: 185,
    guests: 6,
    type: 'HOUSE',
    amenities: ['Wifi', 'Kitchen', 'Pool', 'Free parking', 'Washer'],
    rating: 4.8,
    createdAt: '2026-02-10T10:30:00.000Z',
    updatedAt: '2026-04-18T15:45:00.000Z',
    hostId: 'user-host-001',
  },
  {
    id: 'listing-002',
    title: 'Canal View Apartment',
    description:
      'Bright apartment near the old town with a balcony, dedicated workspace, and easy walking access to cafes.',
    location: 'Amsterdam, Netherlands',
    pricePerNight: 220,
    guests: 3,
    type: 'APARTMENT',
    amenities: ['Wifi', 'Workspace', 'Balcony', 'Heating'],
    rating: 4.7,
    createdAt: '2026-02-18T13:00:00.000Z',
    updatedAt: '2026-04-22T09:25:00.000Z',
    hostId: 'user-host-002',
  },
  {
    id: 'listing-003',
    title: 'Ocean Breeze Villa',
    description:
      'Modern villa steps from the water with an infinity pool, outdoor dining, and sunset views from every bedroom.',
    location: 'Bali, Indonesia',
    pricePerNight: 410,
    guests: 8,
    type: 'VILLA',
    amenities: ['Wifi', 'Pool', 'Air conditioning', 'Beach access', 'Breakfast'],
    rating: 4.9,
    createdAt: '2026-03-01T08:15:00.000Z',
    updatedAt: '2026-04-30T11:10:00.000Z',
    hostId: 'user-host-002',
  },
  {
    id: 'listing-004',
    title: 'Pine Ridge Cabin',
    description:
      'Cozy cabin with a wood stove, mountain trail access, and a deck made for morning coffee.',
    location: 'Aspen, Colorado',
    pricePerNight: 165,
    guests: 4,
    type: 'CABIN',
    amenities: ['Wifi', 'Fireplace', 'Hot tub', 'Mountain view', 'Free parking'],
    rating: 4.6,
    createdAt: '2026-03-12T17:35:00.000Z',
    updatedAt: '2026-05-01T18:20:00.000Z',
    hostId: 'user-host-001',
  },
];
