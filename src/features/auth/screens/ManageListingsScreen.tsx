import { Link } from "react-router-dom";

import Spinner from "../../../shared/components/Spinner";
import { useStore } from "../../../store";
import useListings from "../../listings/hooks/useListings";

const ManageListingsScreen = () => {
  useListings();

  const { state, dispatch } = useStore();

  return (
    <main className="dashboardPage">
      <section className="dashboardHero managementHero">
        <div>
          <p className="eyebrow">Listing management</p>
          <h1>Manage listings</h1>
          <p>Create, review, hide, or remove homes from your listings data.</p>
        </div>
        <Link className="primaryLink" to="/listings/new">
          Upload listing
        </Link>
      </section>

      <section className="managementPanel">
        {state.loading ? (
          <Spinner />
        ) : (
          <div className="managementTable">
            {state.listings.map((listing) => (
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
                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: "TOGGLE_LISTING_AVAILABILITY",
                      payload: listing.id,
                    })
                  }
                >
                  {listing.available ? "Hide" : "Publish"}
                </button>
                <button
                  className="dangerButton"
                  type="button"
                  onClick={() =>
                    dispatch({ type: "REMOVE_LISTING", payload: listing.id })
                  }
                >
                  Remove
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default ManageListingsScreen;
