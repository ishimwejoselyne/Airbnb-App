import type { MockProfile } from './types';

export const profiles: MockProfile[] = [
  {
    id: 'profile-001',
    bio: 'Platform administrator focused on guest safety and host quality.',
    website: 'https://example.com/amara',
    country: 'United States',
    userId: 'user-admin-001',
  },
  {
    id: 'profile-002',
    bio: 'Italian host sharing countryside houses with character and good kitchens.',
    website: 'https://example.com/mateo-stays',
    country: 'Italy',
    userId: 'user-host-001',
  },
  {
    id: 'profile-003',
    bio: 'Design-minded host with city apartments and beach villas.',
    website: 'https://example.com/nadia-stays',
    country: 'United Kingdom',
    userId: 'user-host-002',
  },
  {
    id: 'profile-004',
    bio: 'Remote worker who books walkable homes with strong coffee nearby.',
    country: 'United States',
    userId: 'user-guest-001',
  },
  {
    id: 'profile-005',
    bio: 'Frequent traveler looking for calm stays and memorable views.',
    country: 'United Arab Emirates',
    userId: 'user-guest-002',
  },
];
