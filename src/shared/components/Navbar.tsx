import { useEffect, useRef, useState } from "react";
import {
  FaChevronDown,
  FaMoon,
  FaPlus,
  FaSun,
  FaUserCircle,
} from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

import { useAuth } from "../../features/auth/hooks/useAuth";
import { defaultAvatarForRole } from "../../features/auth/utils/defaultAvatars";

const THEME_KEY = "airbnb-theme";

const readStoredDarkMode = () => {
  try {
    return localStorage.getItem(THEME_KEY) === "dark";
  } catch {
    return false;
  }
};

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  ["navMainLink", isActive ? "navMainLinkActive" : ""].filter(Boolean).join(" ");

const Navbar = () => {
  const { hasPermission, isAuthenticated, logout, user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const profileWrapRef = useRef<HTMLDivElement>(null);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof document !== "undefined" && document.documentElement.dataset.theme === "dark") {
      return true;
    }

    return readStoredDarkMode();
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.dataset.theme = "dark";
    } else {
      delete document.documentElement.dataset.theme;
    }
  }, [darkMode]);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const el = profileWrapRef.current;
      if (el && !el.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [menuOpen]);

  const toggleTheme = () => {
    setDarkMode((prev) => {
      const next = !prev;

      if (next) {
        document.documentElement.dataset.theme = "dark";
        localStorage.setItem(THEME_KEY, "dark");
      } else {
        delete document.documentElement.dataset.theme;
        localStorage.setItem(THEME_KEY, "light");
      }

      return next;
    });
  };

  const displayName = user
    ? user.name.trim() || user.email.split("@")[0] || "Account"
    : "Sign in";

  return (
    <header className="navbar">
      <Link className="brand brandWithMark" to="/home">
        <span className="brandMark" aria-hidden="true">
          A
        </span>
        <span className="brandWordmark">
          <span className="brandAir">air</span>
          <span className="brandBnb">bnb</span>
        </span>
      </Link>

      <nav className="navMainLinks" aria-label="Primary navigation">
        <NavLink to="/home" className={navLinkClass} end>
          Home
        </NavLink>
        <NavLink to="/listings" className={navLinkClass}>
          Listings
        </NavLink>
        <NavLink to="/saved" className={navLinkClass}>
          Saved
        </NavLink>
        <NavLink to="/bookings" className={navLinkClass}>
          Bookings
        </NavLink>
        <NavLink to="/messages" className={navLinkClass}>
          Messages
        </NavLink>
      </nav>

      <div className="navAccount">
        <div className="navProfileWrap" ref={profileWrapRef}>
          <button
            type="button"
            className="navProfilePill"
            aria-expanded={menuOpen}
            aria-haspopup="true"
            aria-label={isAuthenticated ? "Account menu" : "Sign in menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {isAuthenticated && user ? (
              <img
                className="navProfileAvatar"
                src={user.avatar ?? defaultAvatarForRole(user.role)}
                alt=""
                width={36}
                height={36}
              />
            ) : (
              <FaUserCircle className="navProfileAvatarFallback" aria-hidden="true" />
            )}
            <span className="navProfileName">{displayName}</span>
            <FaChevronDown
              className={["navProfileChevron", menuOpen ? "navProfileChevronOpen" : ""].join(" ")}
              aria-hidden="true"
            />
          </button>

          {menuOpen && (
            <div className="accountDropdown">
              {isAuthenticated ? (
                <>
                  {user && (
                    <div className="accountDropdownProfile">
                      <img
                        className="accountDropdownProfileAvatar"
                        src={user.avatar ?? defaultAvatarForRole(user.role)}
                        alt=""
                        width={48}
                        height={48}
                      />
                      <div className="accountDropdownProfileText">
                        <strong className="accountDropdownProfileName">
                          {user.name.trim() || user.email.split("@")[0]}
                        </strong>
                        <span className="accountDropdownProfileEmail">{user.email}</span>
                      </div>
                    </div>
                  )}
                  <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
                    Dashboard
                  </Link>
                  {hasPermission("view-admin-reports") && (
                    <Link to="/admin" onClick={() => setMenuOpen(false)}>
                      Admin
                    </Link>
                  )}
                  {user?.role === "HOST" && (
                    <Link
                      className="accountDropdownWithIcon"
                      to="/listings/new"
                      onClick={() => setMenuOpen(false)}
                    >
                      <FaPlus aria-hidden="true" />
                      Add listing
                    </Link>
                  )}
                  {hasPermission("manage-profile") && (
                    <>
                      <Link to="/account" onClick={() => setMenuOpen(false)}>
                        Profile
                      </Link>
                      <Link to="/account/edit" onClick={() => setMenuOpen(false)}>
                        Edit profile
                      </Link>
                    </>
                  )}
                  <Link to="/dashboard/likes" onClick={() => setMenuOpen(false)}>
                    Likes
                  </Link>
                  <button type="button" className="accountDropdownTheme" onClick={toggleTheme}>
                    {darkMode ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
                    {darkMode ? "Light mode" : "Dark mode"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMenuOpen(false)}>
                    Log in
                  </Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)}>
                    Create account
                  </Link>
                  <button type="button" className="accountDropdownTheme" onClick={toggleTheme}>
                    {darkMode ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
                    {darkMode ? "Light mode" : "Dark mode"}
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
