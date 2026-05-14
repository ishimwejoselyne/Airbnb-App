export type AppReview = {
  id: string;
  listingId: string;
  author: string;
  avatar: string;
  rating: number;
  comment: string;
  createdAt: string;
};

const AVA_LEILA =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80";
const AVA_ETHAN =
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=128&q=80";

const bank: Record<string, AppReview[]> = {
  "1": [
    {
      id: "ar-1a",
      listingId: "1",
      author: "Leila Hassan",
      avatar: AVA_LEILA,
      rating: 5,
      comment:
        "The villa was spotless and peaceful. The pool and outdoor dining space made the whole trip feel special.",
      createdAt: "2026-04-05T18:45:00.000Z",
    },
    {
      id: "ar-1b",
      listingId: "1",
      author: "Ethan Miller",
      avatar: AVA_ETHAN,
      rating: 5,
      comment:
        "Sunsets from the terrace were unreal. Host was responsive and check-in took two minutes.",
      createdAt: "2026-05-12T09:10:00.000Z",
    },
  ],
  "2": [
    {
      id: "ar-2a",
      listingId: "2",
      author: "Ethan Miller",
      avatar: AVA_ETHAN,
      rating: 4,
      comment:
        "Warm cabin, great trails nearby, and a very responsive host. Would love a slightly faster Wi‑Fi.",
      createdAt: "2026-05-02T20:10:00.000Z",
    },
    {
      id: "ar-2b",
      listingId: "2",
      author: "Leila Hassan",
      avatar: AVA_LEILA,
      rating: 5,
      comment: "Perfect for a quiet week. The wood stove and deck coffee routine was everything.",
      createdAt: "2026-04-28T11:00:00.000Z",
    },
  ],
  "3": [
    {
      id: "ar-3a",
      listingId: "3",
      author: "Leila Hassan",
      avatar: AVA_LEILA,
      rating: 5,
      comment:
        "Beautiful apartment with a perfect location. Check-in was smooth and the balcony view was a highlight.",
      createdAt: "2026-05-23T12:30:00.000Z",
    },
    {
      id: "ar-3b",
      listingId: "3",
      author: "Ethan Miller",
      avatar: AVA_ETHAN,
      rating: 4,
      comment: "Stylish space in the heart of the city. Slight street noise but worth it for the walkability.",
      createdAt: "2026-05-01T08:20:00.000Z",
    },
  ],
  "4": [
    {
      id: "ar-4a",
      listingId: "4",
      author: "Ethan Miller",
      avatar: AVA_ETHAN,
      rating: 5,
      comment:
        "Quiet countryside stay with a lovely kitchen and terrace. Exactly what we wanted for a slow weekend.",
      createdAt: "2026-04-19T10:00:00.000Z",
    },
    {
      id: "ar-4b",
      listingId: "4",
      author: "Leila Hassan",
      avatar: AVA_LEILA,
      rating: 5,
      comment: "The vineyard views at golden hour were magical. Kitchen had everything we needed.",
      createdAt: "2026-05-08T16:40:00.000Z",
    },
  ],
  "5": [
    {
      id: "ar-5a",
      listingId: "5",
      author: "Leila Hassan",
      avatar: AVA_LEILA,
      rating: 5,
      comment: "Crystal-clear water steps away. The team helped arrange transfers without a hitch.",
      createdAt: "2026-03-30T14:15:00.000Z",
    },
  ],
  "6": [
    {
      id: "ar-6a",
      listingId: "6",
      author: "Ethan Miller",
      avatar: AVA_ETHAN,
      rating: 5,
      comment: "Alpine views from every window. Cozy after skiing and the heating worked great.",
      createdAt: "2026-04-11T19:00:00.000Z",
    },
    {
      id: "ar-6b",
      listingId: "6",
      author: "Leila Hassan",
      avatar: AVA_LEILA,
      rating: 5,
      comment: "Superhost-level touches throughout. We would book again in a heartbeat.",
      createdAt: "2026-05-04T10:22:00.000Z",
    },
  ],
};

export function getReviewsForListing(listingId: string): AppReview[] {
  if (bank[listingId]) {
    return bank[listingId];
  }

  const n = Number(listingId);

  if (!Number.isFinite(n) || n < 1) {
    return [];
  }

  const key = String(((n - 1) % 6) + 1);

  return bank[key] ?? [];
}
