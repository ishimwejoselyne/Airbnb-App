export type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED";

export type Booking = {
  id: string;
  listingId: string;
  listingTitle: string;
  guestEmail: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  guests: number;
  total: number;
  status: BookingStatus;
  createdAt: string; // ISO
};

