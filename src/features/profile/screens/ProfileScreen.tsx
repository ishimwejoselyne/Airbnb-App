import dayjs from "dayjs";
import { Link } from "react-router-dom";

import { useAuth } from "../../auth/hooks/useAuth";
import ProfileCard from "../components/ProfileCard";
import ProfileDetailsForm from "../components/ProfileDetailsForm";
import { useStore } from "../../../store";

const ProfileScreen = () => {
  const { user, permissions } = useAuth();
  const { state } = useStore();

  const myBookings = state.guestBookings.filter(
    (booking) => booking.guestEmail === user?.email
  );

  if (!user) {
    return null;
  }

  return (
    <main className="accountPage profilePage">
      <section className="accountHero">
        <p className="eyebrow">Account</p>
        <h1>Profile</h1>
        <p>View your details, update your name and photo, and see your reservations.</p>
      </section>

      <section className="profilePageGrid">
        <ProfileDetailsForm user={user} permissions={permissions} />

        <ProfileCard title="Your reservations">
          {myBookings.length === 0 ? (
            <p className="accountMuted">
              No reservations yet.{" "}
              <Link to="/listings">Browse listings</Link> and book a stay.
            </p>
          ) : (
            <ul className="accountBookingList">
              {myBookings.map((booking) => (
                <li key={booking.id} className="accountBookingRow">
                  <div>
                    <strong>{booking.listingTitle}</strong>
                    <span className="accountMuted">
                      {dayjs(booking.checkIn).format("MMM D")} –{" "}
                      {dayjs(booking.checkOut).format("MMM D, YYYY")} · {booking.guests}{" "}
                      guests
                    </span>
                  </div>
                  <span className="accountBookingTotal">${booking.total}</span>
                </li>
              ))}
            </ul>
          )}
        </ProfileCard>
      </section>
    </main>
  );
};

export default ProfileScreen;
