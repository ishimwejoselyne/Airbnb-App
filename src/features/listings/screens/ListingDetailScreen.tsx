import { useMemo, useState } from "react";
import dayjs from "dayjs";
import {
  FaArrowLeft,
  FaHeart,
  FaMapMarkerAlt,
  FaRegHeart,
  FaShare,
  FaStar,
} from "react-icons/fa";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { getReviewsForListing } from "../../../data/appReviews";
import { listingsdata } from "../../../data/listings";
import Spinner from "../../../shared/components/Spinner";
import { useStore } from "../../../store";
import { useAuth } from "../../auth/hooks/useAuth";
import { BookingForm, type Booking } from "../../bookings";
import ListingPhotoGallery from "../components/ListingPhotoGallery";
import ListingPhotoModal from "../components/ListingPhotoModal";
import useFavorites from "../hooks/useFavorites";
import useListings from "../hooks/useListings";
import {
  getAllListingPhotos,
  getListingGalleryUrls,
} from "../utils/buildListingGallery";

import "./ListingsScreen.css";

const ListingDetailScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  useListings();

  const { state } = useStore();
  const { toggle, isSaved } = useFavorites();
  const { user, hasPermission } = useAuth();

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryStart, setGalleryStart] = useState(0);

  const listing =
    state.listings.find((item) => item.id === id) ||
    listingsdata.find((item) => item.id === id);

  const gridPhotos = useMemo(
    () => (listing ? getListingGalleryUrls(listing) : []),
    [listing]
  );

  const allPhotos = useMemo(
    () => (listing ? getAllListingPhotos(listing) : []),
    [listing]
  );

  const reviews = useMemo(
    () => (listing ? getReviewsForListing(listing.id) : []),
    [listing]
  );

  const reviewAverage = useMemo(() => {
    if (!reviews.length) return listing?.rating ?? 0;

    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);

    return sum / reviews.length;
  }, [listing?.rating, reviews]);

  const canBook = hasPermission("book-listings");

  const openGallery = (startIndex: number) => {
    setGalleryStart(startIndex);
    setGalleryOpen(true);
  };

  const handleShare = async () => {
    const url = window.location.href;

    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard");
    } catch {
      toast.error("Could not copy link");
    }
  };

  const handleBooked = (booking: Booking) => {
    toast.success(
      "Request sent — your stay is pending host approval. Track it under Bookings."
    );
    navigate(`/bookings/confirmation?booking=${encodeURIComponent(booking.id)}`);
  };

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
          <Link className="primaryLink" to="/">
            Back to home
          </Link>
        </section>
      </main>
    );
  }

  const saved = isSaved(listing.id);
  const formattedDate = dayjs(listing.availableFrom).format("MMMM D, YYYY");

  return (
    <main className="listingDetailPage">
      <ListingPhotoModal
        key={
          galleryOpen
            ? `gallery-${listing.id}-${galleryStart}-${allPhotos.length}`
            : "gallery-closed"
        }
        open={galleryOpen}
        title={listing.title}
        images={allPhotos}
        startIndex={galleryStart}
        onClose={() => setGalleryOpen(false)}
      />

      <section className="listingDetailShell">
        <button
          className="backLink backButton"
          type="button"
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft aria-hidden="true" />
          Back
        </button>

        <header className="detailPageHeader">
          <h1 className="detailPageTitle">{listing.title}</h1>
          <div className="detailPageHeaderActions">
            <button type="button" className="detailHeaderGhostBtn" onClick={handleShare}>
              <FaShare aria-hidden="true" />
              Share
            </button>
            <button
              type="button"
              className="detailHeaderGhostBtn"
              onClick={() => toggle(listing.id, listing.title)}
              aria-pressed={saved}
            >
              {saved ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
              {saved ? "Saved" : "Save"}
            </button>
          </div>
        </header>

        <ListingPhotoGallery
          images={gridPhotos}
          title={listing.title}
          onOpenGallery={openGallery}
        />

        <div className="detailBodyGrid">
          <div className="detailMainColumn">
            <p className="eyebrow">{listing.category}</p>

            <p className="detailLocation detailLocationLarge">
              <FaMapMarkerAlt aria-hidden="true" />
              {listing.location}
            </p>

            <div className="detailFacts detailFactsRow">
              <span>
                <FaStar aria-hidden="true" />
                {listing.rating.toFixed(1)} · {reviews.length} reviews
              </span>
              <span>{listing.superhost ? "Superhost" : "Host"}</span>
              <span>
                {listing.available
                  ? `Available now · from ${formattedDate}`
                  : `Available from ${formattedDate}`}
              </span>
            </div>

            <div className="detailHostCard">
              <img
                src={listing.host.avatar}
                alt=""
                width={56}
                height={56}
                className="detailHostAvatar"
              />
              <div>
                <p className="detailHostLabel">Hosted by</p>
                <p className="detailHostName">{listing.host.name}</p>
              </div>
            </div>

            <p className="detailCopy detailCopyLead">
              A polished {listing.category} stay in {listing.location}, ready for
              guests who want comfort, location, and an easy booking flow.
            </p>

            <section className="detailReviews" aria-labelledby="detail-reviews-heading">
              <div className="detailReviewsHeader">
                <h2 id="detail-reviews-heading">
                  <FaStar aria-hidden="true" /> {reviewAverage.toFixed(2)} ·{" "}
                  {reviews.length} reviews
                </h2>
              </div>

              {reviews.length === 0 ? (
                <p className="detailMuted">No reviews yet for this stay.</p>
              ) : (
                <ul className="detailReviewList">
                  {reviews.map((review) => (
                    <li key={review.id} className="detailReviewCard">
                      <div className="detailReviewAuthor">
                        <img src={review.avatar} alt="" width={48} height={48} />
                        <div>
                          <strong>{review.author}</strong>
                          <span className="detailMuted">
                            {dayjs(review.createdAt).format("MMMM YYYY")}
                          </span>
                        </div>
                      </div>
                      <p className="detailReviewStars" aria-label={`${review.rating} out of 5`}>
                        {"★".repeat(review.rating)}
                        {"☆".repeat(5 - review.rating)}
                      </p>
                      <p className="detailReviewComment">{review.comment}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          <aside className="detailBookingAside" aria-label="Booking">
            <div className="detailBookingCard">
              <div className="detailBookingPriceRow">
                <strong>${listing.price}</strong>
                <span>night</span>
              </div>

              {canBook ? (
                <BookingForm
                  listing={listing}
                  guestEmail={user?.email}
                  onBooked={handleBooked}
                />
              ) : (
                <div className="detailBookingGuestHint">
                  <p>Booking is available for guest accounts.</p>
                  <Link className="primaryLink" to="/login">
                    Log in to reserve
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default ListingDetailScreen;
