import { useEffect, useReducer, type ReactNode } from "react";

import { initialState, reducer } from "./reducer";
import { StoreContext } from "./store-context";
import type { State } from "./types";

const GUEST_BOOKINGS_KEY = "airbnb-guest-bookings";

const loadGuestBookings = (): State["guestBookings"] => {
  try {
    const raw = localStorage.getItem(GUEST_BOOKINGS_KEY);

    if (!raw) return [];

    const parsed = JSON.parse(raw) as unknown;

    return Array.isArray(parsed) ? (parsed as State["guestBookings"]) : [];
  } catch {
    return [];
  }
};

type StoreProviderProps = {
  children: ReactNode;
};

export const StoreProvider = ({ children }: StoreProviderProps) => {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    ...initialState,
    guestBookings: loadGuestBookings(),
  }));

  useEffect(() => {
    localStorage.setItem(
      GUEST_BOOKINGS_KEY,
      JSON.stringify(state.guestBookings)
    );
  }, [state.guestBookings]);

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
};
