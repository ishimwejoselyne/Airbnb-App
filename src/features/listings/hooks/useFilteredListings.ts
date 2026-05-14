import { useMemo } from "react";

import { useStore } from "../../../store";
import type { Listing } from "../types";

type UseFilteredListingsOptions = {
  categoryFilter: string;
  savedOnly: boolean;
};

export default function useFilteredListings({
  categoryFilter,
  savedOnly,
}: UseFilteredListingsOptions): Listing[] {
  const { state } = useStore();

  return useMemo(() => {
    const search = state.filter.trim().toLowerCase();

    return state.listings
      .filter((listing) => {
        if (!categoryFilter) return true;

        return listing.category === categoryFilter;
      })
      .filter((listing) => {
        if (!search) return true;

        return (
          listing.title.toLowerCase().includes(search) ||
          listing.location.toLowerCase().includes(search) ||
          listing.category.toLowerCase().includes(search) ||
          listing.host.name.toLowerCase().includes(search)
        );
      })
      .filter((listing) => {
        if (!savedOnly) return true;

        return state.saved.includes(listing.id);
      });
  }, [categoryFilter, savedOnly, state.filter, state.listings, state.saved]);
}
