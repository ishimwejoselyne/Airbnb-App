import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import Spinner from "../../../shared/components/Spinner";
import { useStore } from "../../../store/StoreContext";
import ListingCard from "../components/ListingCard";
import SearchBar from "../components/SearchBar";
import useListings from "../hooks/useListings";

import "./ListingsPage.css";

const ListingsPage = () => {
  useListings();

  const { state } = useStore();
  const [savedOnly, setSavedOnly] = useState(false);
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get("category")?.toLowerCase() || "";

  const filteredListings = useMemo(() => {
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
          listing.category.toLowerCase().includes(search)
        );
      })
      .filter((listing) => {
        if (!savedOnly) return true;

        return state.saved.includes(listing.id);
      });
  }, [state.listings, state.filter, state.saved, savedOnly, categoryFilter]);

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
            savedCount={state.saved.length}
            savedOnly={savedOnly}
            onSavedOnlyChange={setSavedOnly}
          />
        </header>

        <div className="listingsToolbar">
          <div>
            <h2>Available listings</h2>
            <p>
              {categoryFilter
                ? `${categoryFilter} listings`
                : state.filter || savedOnly
                  ? "Filtered results"
                : "All listings from data/listings"}
            </p>
          </div>

          <span className="resultCount">
            {filteredListings.length} result
            {filteredListings.length !== 1 ? "s" : ""}
          </span>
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
          <div className="listingsGrid">
            {filteredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default ListingsPage;
