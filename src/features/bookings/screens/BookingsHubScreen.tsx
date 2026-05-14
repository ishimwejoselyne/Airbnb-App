import dayjs from "dayjs";
import { useMemo, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { useAuth } from "../../auth/hooks/useAuth";
import useListings from "../../listings/hooks/useListings";
import type { BookingStatus } from "../types";
import { useStore } from "../../../store";

import "../../listings/screens/ListingsScreen.css";

const guestStatusHelp = (status: BookingStatus): string => {
  switch (status) {
    case "PENDING":
      return "Awaiting host or admin approval.";
    case "CONFIRMED":
      return "Approved — your stay is confirmed for this demo.";
    case "CANCELLED":
      return "This stay was cancelled by the host or admin.";
    default:
      return "";
  }
};

const BookingsHubScreen = () => {
  useListings();

  const { isAuthenticated, hasPermission, user } = useAuth();
  const { state, dispatch } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const canManageGuestBookings = hasPermission("view-bookings");

  const activeTab =
    canManageGuestBookings && searchParams.get("tab") === "hosting"
      ? "hosting"
      : "trips";

  const tabParam = searchParams.get("tab");

  useEffect(() => {
    if (!canManageGuestBookings && tabParam === "hosting") {
      setSearchParams({}, { replace: true });
    }
  }, [canManageGuestBookings, tabParam, setSearchParams]);

  const myReservations = useMemo(() => {
    const email = user?.email?.trim().toLowerCase();
    if (!email) return [];

    return [...state.guestBookings]
      .filter((b) => b.guestEmail.trim().toLowerCase() === email)
      .sort((a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf());
  }, [state.guestBookings, user?.email]);

  const allGuestBookings = useMemo(
    () =>
      [...state.guestBookings].sort(
        (a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf()
      ),
    [state.guestBookings]
  );

  const pendingHostCount = useMemo(
    () => allGuestBookings.filter((b) => b.status === "PENDING").length,
    [allGuestBookings]
  );

  const setTab = (tab: "trips" | "hosting") => {
    if (tab === "hosting" && canManageGuestBookings) {
      setSearchParams({ tab: "hosting" }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    dispatch({ type: "UPDATE_GUEST_BOOKING_STATUS", payload: { id, status } });
  };

  if (!isAuthenticated) {
    return (
      <main className="listingsPage">
        <section className="listingsShell hubScreen">
          <header className="listingsHero">
            <p className="eyebrow">Trips</p>
            <h1>Your bookings</h1>
            <p className="heroCopy">Sign in to see reservations and trip details.</p>
            <p>
              <Link className="primaryLink" to="/login">
                Log in
              </Link>
            </p>
          </header>
        </section>
      </main>
    );
  }

  return (
    <main className="listingsPage">
      <section className="listingsShell hubScreen">
        <header className="listingsHero">
          <p className="eyebrow">Bookings</p>
          <h1>{activeTab === "hosting" ? "Guest reservations" : "Your trips"}</h1>
          {activeTab === "trips" ? (
            <>
              <p className="heroCopy">
                These are stays you booked with <strong>{user?.email}</strong>. New
                requests are <strong>pending</strong> until a host or admin approves
                them.
              </p>
              <p className="hubResultCount">
                {myReservations.length} reservation
                {myReservations.length !== 1 ? "s" : ""}
              </p>
            </>
          ) : (
            <>
              <p className="heroCopy">
                Every guest request appears here. New bookings start as{" "}
                <strong>Pending</strong> — choose <strong>Approve stay</strong> to
                confirm or <strong>Cancel stay</strong> to decline. Admins have the
                same controls.
              </p>
              {pendingHostCount > 0 && (
                <p className="hubHostPendingBanner">
                  <strong>{pendingHostCount}</strong> request
                  {pendingHostCount !== 1 ? "s" : ""} awaiting your decision
                </p>
              )}
            </>
          )}

          {canManageGuestBookings && (
            <div className="bookingHubTabs" role="tablist" aria-label="Booking views">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "trips"}
                className={[
                  "bookingHubTab",
                  activeTab === "trips" ? "bookingHubTabActive" : "",
                ].join(" ")}
                onClick={() => setTab("trips")}
              >
                My trips <span className="bookingHubTabHint">(guest)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "hosting"}
                className={[
                  "bookingHubTab",
                  activeTab === "hosting" ? "bookingHubTabActive" : "",
                ].join(" ")}
                onClick={() => setTab("hosting")}
              >
                Manage bookings <span className="bookingHubTabHint">(host)</span>
              </button>
            </div>
          )}
        </header>

        {activeTab === "trips" ? (
          myReservations.length === 0 ? (
            <div className="emptyState hubEmpty">
              <h2>No trips yet</h2>
              <p>
                Browse listings, choose dates, and tap Reserve while logged in to add a
                trip here.
              </p>
              <Link className="primaryLink" to="/listings">
                Explore listings
              </Link>
            </div>
          ) : (
            <ul className="hubBookingList">
              {myReservations.map((b) => (
                <li key={b.id} className="hubBookingCard">
                  <div className="hubBookingMain">
                    <Link className="hubListingTitle" to={`/listings/${b.listingId}`}>
                      {b.listingTitle}
                    </Link>
                    <span className="hubMuted">
                      {dayjs(b.checkIn).format("MMM D, YYYY")} –{" "}
                      {dayjs(b.checkOut).format("MMM D, YYYY")}
                      {" · "}
                      {b.guests} guest{b.guests !== 1 ? "s" : ""}
                    </span>
                    <span className="hubMuted hubBookingRef">
                      Booked {dayjs(b.createdAt).format("MMM D, YYYY h:mm A")} · Ref{" "}
                      {b.id}
                    </span>
                    <p className="hubGuestStatusHelp">{guestStatusHelp(b.status)}</p>
                  </div>
                  <div className="hubBookingMeta">
                    <span
                      className={`hubStatus hubStatus-${b.status.toLowerCase()}`}
                    >
                      {b.status}
                    </span>
                    <strong>${b.total}</strong>
                  </div>
                </li>
              ))}
            </ul>
          )
        ) : (
          <section className="hostBookingPanel">
            {allGuestBookings.length === 0 ? (
              <div className="emptyState hubEmpty">
                <h2>No guest reservations yet</h2>
                <p>
                  When a guest taps Reserve, their request appears here as{" "}
                  <strong>Pending</strong> for you to approve or cancel.
                </p>
                <Link className="primaryLink" to="/listings">
                  View listings
                </Link>
              </div>
            ) : (
              <div className="managementTable">
                {allGuestBookings.map((b) => (
                  <article className="managementRow" key={b.id}>
                    <div>
                      <strong>{b.guestEmail}</strong>
                      <span>
                        <Link to={`/listings/${b.listingId}`}>{b.listingTitle}</Link>
                        {" · "}
                        {b.guests} guest{b.guests !== 1 ? "s" : ""}
                      </span>
                      <span className="hostBookingMetaLine">
                        {dayjs(b.checkIn).format("MMM D, YYYY")} –{" "}
                        {dayjs(b.checkOut).format("MMM D, YYYY")} · Ref {b.id}
                      </span>
                    </div>
                    <div>
                      <strong>${b.total}</strong>
                      <span>
                        Booked {dayjs(b.createdAt).format("MMM D, YYYY")}
                      </span>
                    </div>
                    <select
                      aria-label={`Approve or cancel booking ${b.id}`}
                      value={b.status}
                      onChange={(e) =>
                        updateBookingStatus(b.id, e.target.value as BookingStatus)
                      }
                    >
                      <option value="PENDING">Pending (awaiting you)</option>
                      <option value="CONFIRMED">Approve stay</option>
                      <option value="CANCELLED">Cancel stay</option>
                    </select>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </section>
    </main>
  );
};

export default BookingsHubScreen;
