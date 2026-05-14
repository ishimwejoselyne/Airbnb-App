// src/store/reducer.ts

import type { Action, State } from "./types";

export const initialState: State = {
  listings: [],
  loading: false,
  filter: "",
  saved: [],
  guestBookings: [],
};

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_LISTINGS":
      return {
        ...state,
        listings: action.payload,
      };

    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };

    case "SET_FILTER":
      return {
        ...state,
        filter: action.payload,
      };

    case "TOGGLE_FAVORITE":
      return {
        ...state,
        saved: state.saved.includes(action.payload)
          ? state.saved.filter((id) => id !== action.payload)
          : [...state.saved, action.payload],
      };

    case "ADD_LISTING":
      return {
        ...state,
        listings: [action.payload, ...state.listings],
      };

    case "REMOVE_LISTING":
      return {
        ...state,
        listings: state.listings.filter((listing) => listing.id !== action.payload),
        saved: state.saved.filter((id) => id !== action.payload),
      };

    case "TOGGLE_LISTING_AVAILABILITY":
      return {
        ...state,
        listings: state.listings.map((listing) =>
          listing.id === action.payload
            ? { ...listing, available: !listing.available }
            : listing
        ),
      };

    case "RESET":
      return {
        ...state,
        filter: initialState.filter,
        saved: initialState.saved,
      };

    case "ADD_GUEST_BOOKING":
      return {
        ...state,
        guestBookings: [action.payload, ...state.guestBookings],
      };

    case "UPDATE_GUEST_BOOKING_STATUS":
      return {
        ...state,
        guestBookings: state.guestBookings.map((booking) =>
          booking.id === action.payload.id
            ? { ...booking, status: action.payload.status }
            : booking
        ),
      };

    default:
      return state;
  }
};
