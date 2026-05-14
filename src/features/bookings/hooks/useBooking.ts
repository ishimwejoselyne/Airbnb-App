import { useMemo, useState } from "react";
import dayjs from "dayjs";

import { useStore } from "../../../store";
import type { Listing } from "../../listings";
import type { Booking } from "../types";

type UseBookingOptions = {
  listing: Listing | null;
  guestEmail?: string;
};

const today = () => dayjs().format("YYYY-MM-DD");

export default function useBooking({ listing, guestEmail }: UseBookingOptions) {
  const { dispatch } = useStore();
  const [checkIn, setCheckIn] = useState(() =>
    dayjs().add(1, "day").format("YYYY-MM-DD")
  );
  const [checkOut, setCheckOut] = useState(() =>
    dayjs().add(4, "day").format("YYYY-MM-DD")
  );
  const [guests, setGuests] = useState(2);
  const [error, setError] = useState("");

  const nights = useMemo(() => {
    const start = dayjs(checkIn);
    const end = dayjs(checkOut);
    const count = end.diff(start, "day");

    return Number.isFinite(count) && count > 0 ? count : 1;
  }, [checkIn, checkOut]);

  const total = listing ? nights * listing.price : 0;

  const updateGuests = (value: number) => {
    setGuests(Math.min(16, Math.max(1, value || 1)));
  };

  const reserve = () => {
    setError("");

    if (!listing || !guestEmail) {
      setError("Log in as a guest to reserve this stay.");
      return null;
    }

    const start = dayjs(checkIn);
    const end = dayjs(checkOut);

    if (!end.isAfter(start)) {
      setError("Check-out must be after check-in.");
      return null;
    }

    const booking: Booking = {
      id: `guest-bk-${Date.now()}`,
      listingId: listing.id,
      listingTitle: listing.title,
      guestEmail,
      checkIn: start.format("YYYY-MM-DD"),
      checkOut: end.format("YYYY-MM-DD"),
      guests,
      total,
      status: "PENDING",
      createdAt: new Date().toISOString(),
    };

    dispatch({
      type: "ADD_GUEST_BOOKING",
      payload: booking,
    });

    return booking;
  };

  return {
    checkIn,
    checkOut,
    error,
    guests,
    minCheckIn: today(),
    minCheckOut: dayjs(checkIn).add(1, "day").format("YYYY-MM-DD"),
    nights,
    total,
    reserve,
    setCheckIn,
    setCheckOut,
    updateGuests,
  };
}
