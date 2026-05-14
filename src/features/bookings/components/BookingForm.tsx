import type { FormEvent } from "react";

import type { Listing } from "../../listings";
import type { Booking } from "../types";
import useBooking from "../hooks/useBooking";

type BookingFormProps = {
  listing: Listing;
  guestEmail?: string;
  disabled?: boolean;
  onBooked?: (booking: Booking) => void;
};

const BookingForm = ({
  listing,
  guestEmail,
  disabled = false,
  onBooked,
}: BookingFormProps) => {
  const booking = useBooking({ listing, guestEmail });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (disabled) return;

    const confirmedBooking = booking.reserve();

    if (confirmedBooking) {
      onBooked?.(confirmedBooking);
    }
  };

  return (
    <form className="detailBookingForm" aria-label="Booking form" onSubmit={handleSubmit}>
      <div className="detailBookingFields">
        <label>
          Check-in
          <input
            type="date"
            value={booking.checkIn}
            min={booking.minCheckIn}
            onChange={(event) => booking.setCheckIn(event.target.value)}
            disabled={disabled}
          />
        </label>
        <label>
          Check-out
          <input
            type="date"
            value={booking.checkOut}
            min={booking.minCheckOut}
            onChange={(event) => booking.setCheckOut(event.target.value)}
            disabled={disabled}
          />
        </label>
        <label>
          Guests
          <input
            type="number"
            min={1}
            max={16}
            value={booking.guests}
            onChange={(event) => booking.updateGuests(Number(event.target.value))}
            disabled={disabled}
          />
        </label>
      </div>

      <div className="detailBookingSummary">
        <span>
          ${listing.price} x {booking.nights} nights
        </span>
        <span>${booking.total}</span>
      </div>

      {booking.error ? <p className="detailBookingError">{booking.error}</p> : null}

      <button type="submit" className="detailReserveButton" disabled={disabled}>
        Reserve
      </button>
      <p className="detailBookingFootnote">
        You will not be charged yet (demo). Your request starts as{" "}
        <strong>pending</strong> until a host or admin approves it.
      </p>
    </form>
  );
};

export default BookingForm;
