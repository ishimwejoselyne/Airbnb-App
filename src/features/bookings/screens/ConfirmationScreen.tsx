import { Link, useSearchParams } from "react-router-dom";

const ConfirmationScreen = () => {
  const [params] = useSearchParams();
  const bookingId = params.get("booking");

  return (
    <main className="notFoundPage">
      <section>
        <p className="eyebrow">Bookings</p>
        <h1>Booking confirmation</h1>
        <p>
          Your booking request is saved in this demo and starts as{" "}
          <strong>pending</strong> until a host or admin approves it.
          {bookingId ? (
            <>
              {" "}
              Reference: <strong>{bookingId}</strong>
            </>
          ) : null}
        </p>
        <Link className="primaryLink" to="/bookings">
          View your reservations
        </Link>
      </section>
    </main>
  );
};

export default ConfirmationScreen;
