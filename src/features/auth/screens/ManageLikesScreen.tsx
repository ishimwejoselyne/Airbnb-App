import { Link } from "react-router-dom";

import Spinner from "../../../shared/components/Spinner";
import { useStore } from "../../../store";
import useFavorites from "../../listings/hooks/useFavorites";
import useListings from "../../listings/hooks/useListings";

const ManageLikesScreen = () => {
  useListings();

  const { state } = useStore();
  const { toggle } = useFavorites();
  const savedListings = state.listings.filter((listing) =>
    state.saved.includes(listing.id)
  );

  return (
    <main className="dashboardPage">
      <section className="dashboardHero">
        <p className="eyebrow">Likes management</p>
        <h1>Manage saved listings</h1>
        <p>Review the listings you liked and remove homes you no longer need.</p>
      </section>

      <section className="managementPanel">
        {state.loading ? (
          <Spinner />
        ) : savedListings.length === 0 ? (
          <div className="emptyState">
            <h2>No liked listings yet</h2>
            <p>Like a listing from the listings page and it will appear here.</p>
            <Link className="primaryLink" to="/listings">
              Browse listings
            </Link>
          </div>
        ) : (
          <div className="managementTable">
            {savedListings.map((listing) => (
              <article className="managementRow" key={listing.id}>
                <img src={listing.img} alt={listing.title} />
                <div>
                  <strong>{listing.title}</strong>
                  <span>{listing.location}</span>
                </div>
                <div>
                  <strong>${listing.price}</strong>
                  <span>{listing.category}</span>
                </div>
                <button type="button" onClick={() => toggle(listing.id, listing.title)}>
                  Remove like
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default ManageLikesScreen;
