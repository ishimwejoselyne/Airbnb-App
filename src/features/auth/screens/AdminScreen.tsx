import { FaListUl, FaUserFriends } from "react-icons/fa";
import { Link } from "react-router-dom";

import { useStore } from "../../../store";
import useListings from "../../listings/hooks/useListings";
import { useAuth } from "../hooks/useAuth";

import "../../listings/screens/ListingsScreen.css";

const AdminScreen = () => {
  useListings();

  const { user } = useAuth();
  const { state } = useStore();
  const hostCount = new Set(state.listings.map((l) => l.host.name)).size;

  return (
    <main className="listingsPage">
      <section className="listingsShell">
        <header className="listingsHero">
          <div>
            <p className="eyebrow">Administration</p>
            <h1>Admin overview</h1>
            <p className="heroCopy">
              Quick snapshot of the catalog. Sign in as{" "}
              <strong>admin@demo.airbnb</strong> (password <strong>demo</strong>) on
              the login screen to access
              this area.
              {user?.email ? ` Currently: ${user.email}.` : ""}
            </p>
          </div>
        </header>

        <div className="adminStatsGrid">
          <div className="adminStatCard">
            <FaListUl aria-hidden="true" />
            <strong>{state.listings.length}</strong>
            <span>Published listings</span>
          </div>
          <div className="adminStatCard">
            <FaUserFriends aria-hidden="true" />
            <strong>{hostCount}</strong>
            <span>Unique hosts (sample data)</span>
          </div>
        </div>

        <p className="adminActions">
          <Link className="primaryLink" to="/listings">
            Browse all listings
          </Link>
          <Link className="adminSecondaryLink" to="/dashboard">
            Back to dashboard
          </Link>
        </p>
      </section>
    </main>
  );
};

export default AdminScreen;
