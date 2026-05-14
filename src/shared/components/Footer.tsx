import { Link } from "react-router-dom";
import { FaHeart, FaSearch, FaUserCircle } from "react-icons/fa";

import { useAuth } from "../../features/auth/hooks/useAuth";
import { useStore } from "../../store";

const Footer = () => {
  const { isAuthenticated, hasPermission, user } = useAuth();
  const { state } = useStore();

  const year = new Date().getFullYear();

  return (
    <footer className="siteFooter">
      <div className="siteFooterInner">
        <div className="siteFooterBrand">
          <Link className="siteFooterLogo" to="/home">
            Air<span>bnb</span>
          </Link>
          <p className="siteFooterTagline">
            Demo frontend: browse stays, save favorites, book as a guest, or host
            listings — all in the browser.
          </p>
        </div>

        <nav className="siteFooterNav" aria-label="Footer">
          <div className="siteFooterCol">
            <h2 className="siteFooterHeading">Discover</h2>
            <ul>
              <li>
                <Link to="/home">Home</Link>
              </li>
              <li>
                <Link to="/listings">
                  <FaSearch aria-hidden="true" /> Browse stays
                </Link>
              </li>
              <li>
                <Link to="/saved">
                  <FaHeart aria-hidden="true" /> Saved
                  {state.saved.length > 0 && (
                    <span className="siteFooterBadge">{state.saved.length}</span>
                  )}
                </Link>
              </li>
            </ul>
          </div>

          <div className="siteFooterCol">
            <h2 className="siteFooterHeading">Hosting</h2>
            <ul>
              {hasPermission("upload-listings") && (
                <li>
                  <Link to="/listings/new">Add a listing</Link>
                </li>
              )}
              {hasPermission("upload-listings") && (
                <li>
                  <Link to="/dashboard/listings">Manage listings</Link>
                </li>
              )}
              {hasPermission("view-bookings") && (
                <li>
                  <Link to="/dashboard/bookings">Host bookings</Link>
                </li>
              )}
              {!hasPermission("upload-listings") && !hasPermission("view-bookings") && (
                <li>
                  <span className="siteFooterMuted">Log in as a host to manage stays.</span>
                </li>
              )}
            </ul>
          </div>

          <div className="siteFooterCol">
            <h2 className="siteFooterHeading">Account</h2>
            <ul>
              {isAuthenticated ? (
                <>
                  <li>
                    <Link to="/dashboard">Dashboard</Link>
                  </li>
                  {hasPermission("manage-profile") && (
                    <li>
                      <Link to="/account">
                        <FaUserCircle aria-hidden="true" /> Profile
                      </Link>
                    </li>
                  )}
                  {hasPermission("save-listings") && (
                    <li>
                      <Link to="/dashboard/likes">Liked stays</Link>
                    </li>
                  )}
                </>
              ) : (
                <>
                  <li>
                    <Link to="/login">Log in</Link>
                  </li>
                  <li>
                    <Link to="/register">Create account</Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </nav>
      </div>

      <div className="siteFooterBottom">
        <p>
          {isAuthenticated && user ? (
            <>
              Signed in as <strong>{user.email}</strong> ·{" "}
            </>
          ) : null}
          © {year} Airbnb-style demo · Not affiliated with Airbnb, Inc.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
