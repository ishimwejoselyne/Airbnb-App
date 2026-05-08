import { Link } from "react-router-dom";

import { useStore } from "../../../store/StoreContext";
import { useAuth } from "../hooks/useAuth";

const DashboardPage = () => {
  const { user } = useAuth();
  const { state } = useStore();

  return (
    <main className="dashboardPage">
      <section className="dashboardHero">
        <p className="eyebrow">Dashboard</p>
        <h1>Hello, {user?.name}</h1>
        <p>
          Track your saved homes, jump back into browsing, and open listing
          details from the multi-page app.
        </p>
      </section>

      <section className="dashboardStats" aria-label="Account summary">
        <article>
          <strong>{state.saved.length}</strong>
          <span>Saved listings</span>
        </article>
        <article>
          <strong>{state.listings.length}</strong>
          <span>Loaded homes</span>
        </article>
      </section>

      <Link className="primaryLink" to="/listings">
        Browse listings
      </Link>
    </main>
  );
};

export default DashboardPage;
