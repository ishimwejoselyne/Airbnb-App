import { useCallback } from "react";
import { Link } from "react-router-dom";

import Spinner from "../../../shared/components/Spinner";
import { useStore } from "../../../store";
import ListingCard from "../components/ListingCard";
import useFavorites from "../hooks/useFavorites";
import useListings from "../hooks/useListings";
import type { Listing } from "../types";

import "./ListingsScreen.css";

const SavedListingsScreen = () => {
  useListings();

  const { state } = useStore();
  const { toggle } = useFavorites();
  const savedListings = state.listings.filter((listing) =>
    state.saved.includes(listing.id)
  );
  const handleToggleSave = useCallback(
    (listing: Listing) => {
      toggle(listing.id, listing.title);
    },
    [toggle]
  );

  return (
    <main className="listingsPage">
      <section className="listingsShell">
        <header className="savedHero">
          <div>
            <p className="eyebrow">Saved stays</p>
            <h1>Your saved listings</h1>
            <p>
              Keep track of the homes you love and open their details whenever
              you are ready.
            </p>
          </div>

          <span className="savedHeroCount">
            {savedListings.length} saved
          </span>
        </header>

        {state.loading ? (
          <div className="loadingState">
            <Spinner />
          </div>
        ) : savedListings.length === 0 ? (
          <div className="emptyState">
            <h2>No saved listings yet</h2>
            <p>Save a home from the listings page and it will appear here.</p>
            <Link className="primaryLink" to="/listings">
              Browse listings
            </Link>
          </div>
        ) : (
          <div className="listingsGrid">
            {savedListings.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                saved={state.saved.includes(listing.id)}
                onToggleSave={handleToggleSave}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default SavedListingsScreen;
