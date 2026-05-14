import type { MockReview } from './types';

export const reviews: MockReview[] = [
  {
    id: 'review-001',
    rating: 5,
    comment:
      'Beautiful apartment with a perfect location. Check-in was smooth and the balcony view was a highlight.',
    createdAt: '2026-05-23T12:30:00.000Z',
    userId: 'user-guest-001',
    listingId: 'listing-002',
  },
  {
    id: 'review-002',
    rating: 5,
    comment:
      'The villa was spotless and peaceful. The pool and outdoor dining space made the whole trip feel special.',
    createdAt: '2026-04-05T18:45:00.000Z',
    userId: 'user-guest-002',
    listingId: 'listing-003',
  },
  {
    id: 'review-003',
    rating: 4,
    comment:
      'Warm cabin, great trails nearby, and a very responsive host. The hot tub was excellent after hiking.',
    createdAt: '2026-05-02T20:10:00.000Z',
    userId: 'user-guest-001',
    listingId: 'listing-004',
  },
  {
    id: 'review-004',
    rating: 5,
    comment:
      'Quiet countryside stay with a lovely kitchen and terrace. Exactly what we wanted for a slow weekend.',
    createdAt: '2026-04-19T10:00:00.000Z',
    userId: 'user-guest-002',
    listingId: 'listing-001',
  },
];
