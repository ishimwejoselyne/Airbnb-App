import { FaArrowLeft, FaHeart, FaMapMarkerAlt, FaStar } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";

import { listingsdata } from "../../../data/listings";
import Spinner from "../../../shared/components/Spinner";
import { useStore } from "../../../store/StoreContext";
import useFavorites from "../hooks/useFavorites";
import useListings from "../hooks/useListings";

import "./ListingsPage.css";

const ListingDetail = () => {
  const { id } = useParams();
  useListings();

  const { state } = useStore();
  const { toggle, isSaved } = useFavorites();

  const listing =
    state.listings.find((item) => item.id === id) ||
    listingsdata.find((item) => item.id === id);

  if (state.loading && !listing) {
    return (
      <main className="listingsPage">
        <section className="listingsShell">
          <div className="loadingState">
            <Spinner />
          </div>
        </section>
      </main>
    );
  }

  if (!listing) {
    return (
      <main className="notFoundPage">
        <section>
          <p className="eyebrow">Missing listing</p>
          <h1>Listing not found</h1>
          <p>This stay is not available in data/listings.</p>
          <Link className="primaryLink" to="/listings">
            Back to listings
          </Link>
        </section>
      </main>
    );
  }

  const saved = isSaved(listing.id);

  return (
    <main className="listingDetailPage">
      <section className="listingDetailShell">
        <Link className="backLink" to="/listings">
          <FaArrowLeft aria-hidden="true" />
          Back to listings
        </Link>

        <article className="detailLayout">
          <div className="detailMedia">
            <img src={listing.img} alt={listing.title} />
          </div>

          <div className="detailPanel">
            <div className="detailTitleRow">
              <div>
                <p className="eyebrow">{listing.category}</p>
                <h1>{listing.title}</h1>
              </div>

              <button
                type="button"
                className="detailSaveButton"
                onClick={() => toggle(listing.id, listing.title)}
                aria-pressed={saved}
              >
                <FaHeart aria-hidden="true" />
                {saved ? "Saved" : "Save"}
              </button>
            </div>

            <p className="detailLocation">
              <FaMapMarkerAlt aria-hidden="true" />
              {listing.location}
            </p>

            <div className="detailFacts">
              <span>
                <FaStar aria-hidden="true" />
                {listing.rating.toFixed(1)} rating
              </span>
              <span>{listing.superhost ? "Superhost" : "Host"}</span>
              <span>
                {listing.available
                  ? "Available now"
                  : `Available from ${listing.availableFrom}`}
              </span>
            </div>

            <div className="detailPrice">
              <strong>${listing.price}</strong>
              <span>per night</span>
            </div>

            <p className="detailCopy">
              A polished {listing.category} stay in {listing.location}, ready
              for guests who want comfort, location, and an easy booking flow.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
};

export default ListingDetail;
