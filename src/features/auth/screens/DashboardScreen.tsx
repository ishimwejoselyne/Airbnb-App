import { useMemo, useState } from "react";
import { FaCalendarAlt, FaHeart, FaRegHeart, FaSearch, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

import { useStore } from "../../../store";
import type { ListingCategory } from "../../listings";
import useFavorites from "../../listings/hooks/useFavorites";
import useListings from "../../listings/hooks/useListings";
import DashboardHostProfile from "../components/DashboardHostProfile";
import { PERMISSION_LABELS, ROLE_LABELS } from "../permissions";
import { useAuth } from "../hooks/useAuth";

const categories: Array<"all" | ListingCategory> = [
  "all",
  "countryside",
  "city",
  "beach",
  "mountain",
];

const ratingFilters = [
  { label: "Any", value: 0 },
  { label: "3+ star", value: 3 },
  { label: "4+ star", value: 4 },
  { label: "4.5+ star", value: 4.5 },
];

const DashboardScreen = () => {
  useListings();

  const { user, permissions, hasPermission } = useAuth();
  const { state } = useStore();
  const { toggle } = useFavorites();
  const [category, setCategory] = useState<"all" | ListingCategory>("all");
  const [minimumRating, setMinimumRating] = useState(0);
  const [savedOnly, setSavedOnly] = useState(false);
  const [search, setSearch] = useState("");
  const roleLabel = user ? ROLE_LABELS[user.role] : "Guest";

  const managementLinks = [
    {
      title: "Guest reservations",
      to: "/bookings?tab=hosting",
      visible: hasPermission("view-bookings"),
    },
    {
      title: "Listings",
      to: "/dashboard/listings",
      visible: hasPermission("upload-listings"),
    },
    {
      title: "Likes",
      to: "/dashboard/likes",
      visible: hasPermission("save-listings"),
    },
  ].filter((link) => link.visible);

  const filteredListings = useMemo(() => {
    const query = search.trim().toLowerCase();

    return state.listings
      .filter((listing) => category === "all" || listing.category === category)
      .filter((listing) => listing.rating >= minimumRating)
      .filter((listing) => !savedOnly || state.saved.includes(listing.id))
      .filter((listing) => {
        if (!query) return true;

        return (
          listing.title.toLowerCase().includes(query) ||
          listing.location.toLowerCase().includes(query) ||
          listing.host.name.toLowerCase().includes(query)
        );
      })
      .slice(0, 12);
  }, [category, minimumRating, savedOnly, search, state.listings, state.saved]);

  return (
    <main className="airDashboard">
      <aside className="airSidebar" aria-label="Dashboard filters">
        <div className="airSidebarSection">
          <h2>Filters</h2>
          <button
            className={savedOnly ? "airSidebarLink active" : "airSidebarLink"}
            type="button"
            onClick={() => setSavedOnly((value) => !value)}
          >
            Saved
          </button>
        </div>

        <div className="airSidebarSection">
          <h3>Category</h3>
          <div className="airFilterStack">
            {categories.map((item) => (
              <button
                className={category === item ? "active" : ""}
                key={item}
                type="button"
                onClick={() => setCategory(item)}
              >
                {item === "all" ? "All stays" : item}
              </button>
            ))}
          </div>
        </div>

        <div className="airSidebarSection">
          <h3>Min rating</h3>
          <div className="airRatingPills">
            {ratingFilters.map((filter) => (
              <button
                className={minimumRating === filter.value ? "active" : ""}
                key={filter.label}
                type="button"
                onClick={() => setMinimumRating(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="airSidebarSection">
          <h3>{roleLabel} management</h3>
          <div className="airFilterStack">
            {managementLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.title}
              </Link>
            ))}
          </div>
        </div>
      </aside>

      <section className="airContent">
        {user && (user.role === "HOST" || user.role === "ADMIN") && (
          <DashboardHostProfile user={user} />
        )}

        {hasPermission("view-bookings") && (
          <div className="hostReservationsCard">
            <div className="hostReservationsCardIcon" aria-hidden="true">
              <FaCalendarAlt />
            </div>
            <div className="hostReservationsCardBody">
              <h2 className="hostReservationsCardTitle">Guest reservations</h2>
              <p className="hostReservationsCardCopy">
                {state.guestBookings.length === 0
                  ? "No reservations yet. When guests book a stay, they appear here so you can confirm or cancel."
                  : `${state.guestBookings.length} reservation${state.guestBookings.length !== 1 ? "s" : ""} from guests in this demo browser.`}
              </p>
            </div>
            <Link className="hostReservationsCardCta" to="/bookings?tab=hosting">
              Manage reservations
            </Link>
          </div>
        )}

        <div className="airDashboardToolbar">
          <div className="airSearchBox">
            <FaSearch aria-hidden="true" />
            <input
              aria-label="Search dashboard listings"
              placeholder="Anywhere"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <div className="airRoleSummary">
            <strong>{roleLabel}</strong>
            <span>{state.saved.length} saved</span>
            <span>{state.listings.length} homes</span>
          </div>
        </div>

        <div className="airPermissionStrip">
          {permissions.map((permission) => (
            <span key={permission}>{PERMISSION_LABELS[permission]}</span>
          ))}
        </div>

        <div className="airListingGrid">
          {filteredListings.map((listing) => {
            const saved = state.saved.includes(listing.id);

            return (
              <article className="airListingCard" key={listing.id}>
                <Link to={`/listings/${listing.id}`}>
                  <img src={listing.img} alt={listing.title} />
                </Link>
                <button
                  className="airLikeButton"
                  type="button"
                  aria-label={saved ? "Remove from saved" : "Save listing"}
                  onClick={() => toggle(listing.id, listing.title)}
                >
                  {saved ? <FaHeart /> : <FaRegHeart />}
                </button>
                <div className="airListingMeta">
                  <div>
                    <span>
                      <FaStar aria-hidden="true" /> {listing.rating.toFixed(2)}
                    </span>
                    <strong>{listing.title}</strong>
                  </div>
                </div>
                <p>{listing.location}</p>
                <strong className="airPrice">${listing.price}</strong>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};

export default DashboardScreen;
