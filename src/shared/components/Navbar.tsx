import { FaHeart, FaMoon, FaPlus, FaUserPlus } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

import { useAuth } from "../../features/auth/hooks/useAuth";
import { useStore } from "../../store/StoreContext";

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const { state } = useStore();

  return (
    <header className="navbar">
      <Link className="brand brandListOn" to="/">
        List<span>On.</span>
      </Link>

      <nav aria-label="Primary navigation">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/listings">Listings</NavLink>
        <NavLink to="/saved">Saved</NavLink>
      </nav>

      <div className="navAccount">
        <Link className="navIconLink" to="/saved" aria-label="Saved listings">
          <FaHeart aria-hidden="true" />
          {state.saved.length > 0 && (
            <span className="navCount">{state.saved.length}</span>
          )}
        </Link>

        <Link className="navIconLink" to="/dashboard" aria-label="Dashboard">
          <FaUserPlus aria-hidden="true" />
        </Link>

        <button className="navIconButton" type="button" aria-label="Theme mode">
          <FaMoon aria-hidden="true" />
        </button>

        {isAuthenticated ? (
          <>
            <span>{user?.email}</span>
            <button type="button" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <Link className="loginLink" to="/login">
            Login
          </Link>
        )}

        <Link className="addListingButton" to="/listings">
          <FaPlus aria-hidden="true" />
          Add Listing
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
