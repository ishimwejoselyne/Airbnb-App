import {
  useCallback,
  useEffect,
  useState,
  type CSSProperties,
} from "react";
import { FaCalendarCheck } from "react-icons/fa";
import { List } from "react-window";
import { Link, useSearchParams } from "react-router-dom";

import Spinner from "../../../shared/components/Spinner";
import { useAuth } from "../../auth/hooks/useAuth";
import { useStore } from "../../../store";
import ListingCard from "../components/ListingCard";
import SavedListings from "../components/SavedListings";
import SearchBar from "../components/SearchBar";
import useFavorites from "../hooks/useFavorites";
import useFilteredListings from "../hooks/useFilteredListings";
import useListings from "../hooks/useListings";
import type { Listing } from "../types";

import "./ListingsScreen.css";

type ListingRowOwnProps = {
  listings: Listing[];
  columns: number;
  savedIds: string[];
  onToggleSave: (listing: Listing) => void;
};

type ListingRowProps = ListingRowOwnProps & {
  ariaAttributes: {
    "aria-posinset": number;
    "aria-setsize": number;
    role: "listitem";
  };
  index: number;
  style: CSSProperties;
};

const ListingRow = ({
  ariaAttributes,
  index,
  style,
  listings,
  columns,
  savedIds,
  onToggleSave,
}: ListingRowProps) => {
  const start = index * columns;
  const rowListings = listings.slice(start, start + columns);

  return (
    <div {...ariaAttributes} className="virtualRow" style={style}>
      <div
        className="virtualRowGrid"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {rowListings.map((listing) => (
          <ListingCard
            key={listing.id}
            listing={listing}
            saved={savedIds.includes(listing.id)}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </div>
  );
};

const useResponsiveColumns = () => {
  const getColumns = () => {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 980) return 2;
    return 3;
  };

  const [columns, setColumns] = useState(getColumns);

  useEffect(() => {
    const handleResize = () => setColumns(getColumns());

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return columns;
};

const ListingsScreen = () => {
  useListings();

  const { hasPermission } = useAuth();
  const { state, dispatch } = useStore();
  const { toggle } = useFavorites();
  const [savedOnly, setSavedOnly] = useState(false);
  const [searchBarKey, setSearchBarKey] = useState(0);
  const [searchParams] = useSearchParams();
  const columns = useResponsiveColumns();
  const categoryFilter = searchParams.get("category")?.toLowerCase() || "";

  const filteredListings = useFilteredListings({
    categoryFilter,
    savedOnly,
  });

  const handleToggleSave = useCallback(
    (listing: Listing) => {
      toggle(listing.id, listing.title);
    },
    [toggle]
  );

  const handleClearAll = () => {
    setSavedOnly(false);
    dispatch({ type: "RESET" });
    setSearchBarKey((key) => key + 1);
  };

  const rowHeight = columns === 1 ? 620 : 560;
  const rowCount = Math.ceil(filteredListings.length / columns);
  const listHeight = Math.min(760, Math.max(rowHeight, rowCount * rowHeight));

  return (
    <main className="listingsPage">
      <section className="listingsShell">
        <header className="listingsHero">
          <div>
            <p className="eyebrow">Explore stays</p>
            <h1>Find your next stay</h1>
            <p className="heroCopy">
              Browse every home from the local listings data, save favorites,
              and filter the collection in one clean view.
            </p>
          </div>

          <SearchBar
            key={searchBarKey}
            savedCount={state.saved.length}
            savedOnly={savedOnly}
            onSavedOnlyChange={setSavedOnly}
          />
        </header>

        {hasPermission("view-bookings") && (
          <div className="hostListingsBanner">
            <FaCalendarCheck className="hostListingsBannerIcon" aria-hidden="true" />
            <div className="hostListingsBannerText">
              <strong>Host:</strong> guest reservations are not on this page — open{" "}
              <strong>Bookings</strong> in the top menu, then choose{" "}
              <strong>Manage bookings (host)</strong>.
              <span className="hostListingsBannerCount">
                {state.guestBookings.length} reservation
                {state.guestBookings.length !== 1 ? "s" : ""} right now
              </span>
            </div>
            <Link className="hostListingsBannerCta" to="/bookings?tab=hosting">
              Open reservations
            </Link>
          </div>
        )}

        <SavedListings />

        <div className="listingsToolbar">
          <div>
            <h2>Available listings</h2>
            <p>
              {categoryFilter
                ? `${categoryFilter} listings`
                : state.filter || savedOnly
                  ? "Filtered results"
                  : "All 50 listings from data/listings"}
            </p>
          </div>

          <div className="toolbarActions">
            <span className="resultCount">
              {filteredListings.length} result
              {filteredListings.length !== 1 ? "s" : ""}
            </span>
            <button type="button" onClick={handleClearAll}>
              Clear All
            </button>
          </div>
        </div>

        {state.loading ? (
          <div className="loadingState">
            <Spinner />
          </div>
        ) : filteredListings.length === 0 ? (
          <div className="emptyState">
            <h2>No listings found</h2>
            <p>Try changing your search or turn off saved-only filtering.</p>
          </div>
        ) : (
          <List<ListingRowOwnProps>
            className="virtualListings"
            defaultHeight={listHeight}
            overscanCount={1}
            rowComponent={ListingRow}
            rowCount={rowCount}
            rowHeight={rowHeight}
            rowProps={{
              listings: filteredListings,
              columns,
              savedIds: state.saved,
              onToggleSave: handleToggleSave,
            }}
            style={{ height: listHeight }}
          />
        )}
      </section>
    </main>
  );
};

export default ListingsScreen;
