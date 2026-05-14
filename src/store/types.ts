// src/store/types.ts

import type { Booking, BookingStatus } from "../features/bookings/types";
import type { Listing } from "../features/listings/types";

export type GuestBooking = Booking;

export interface State {
  listings: Listing[];
  loading: boolean;
  filter: string;
  saved: string[];
  guestBookings: GuestBooking[];
}

export type Action =
  | {
      type: "SET_LISTINGS";
      payload: Listing[];
    }
  | {
      type: "SET_LOADING";
      payload: boolean;
    }
  | {
      type: "SET_FILTER";
      payload: string;
    }
  | {
      type: "TOGGLE_FAVORITE";
      payload: string;
    }
  | {
      type: "ADD_LISTING";
      payload: Listing;
    }
  | {
      type: "REMOVE_LISTING";
      payload: string;
    }
  | {
      type: "TOGGLE_LISTING_AVAILABILITY";
      payload: string;
    }
  | {
      type: "RESET";
    }
  | {
      type: "ADD_GUEST_BOOKING";
      payload: GuestBooking;
    }
  | {
      type: "UPDATE_GUEST_BOOKING_STATUS";
      payload: { id: string; status: BookingStatus };
    };
