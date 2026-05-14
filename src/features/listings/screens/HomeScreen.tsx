import {
  FaBriefcase,
  FaHeart,
  FaMoon,
  FaMountain,
  FaPlus,
  FaSearch,
  FaTree,
  FaUmbrellaBeach,
  FaUserPlus,
} from "react-icons/fa";
import { Link } from "react-router-dom";

import { listingsdata } from "../../../data/listings";
import { useStore } from "../../../store";
import AirbnbSearchPill from "../components/AirbnbSearchPill";

import "./ListingsScreen.css";

const categories = [
  {
    label: "Beach",
    count: listingsdata.filter((listing) => listing.category === "beach")
      .length,
    icon: FaUmbrellaBeach,
  },
  {
    label: "Mountain",
    count: listingsdata.filter((listing) => listing.category === "mountain")
      .length,
    icon: FaMountain,
  },
  {
    label: "City",
    count: listingsdata.filter((listing) => listing.category === "city").length,
    icon: FaBriefcase,
  },
  {
    label: "Countryside",
    count: listingsdata.filter((listing) => listing.category === "countryside")
      .length,
    icon: FaTree,
  },
];

const HomeScreen = () => {
  const { state } = useStore();

  return (
    <main className="homePage">
      <section className="homeHero">
        <div className="homeHeroImage" aria-hidden="true" />

        <div className="homeHeroContent">
          <p className="eyebrow">Search and discover</p>
          <h1>
            Search & <span>Discover</span> beautiful stays near you
          </h1>
          <p>
            Browse detailed listings, save your favorite homes, and open every
            stay detail from one simple app.
          </p>

          <div className="homeHeroSearch">
            <AirbnbSearchPill variant="hero" />
          </div>

          <div className="homeHeroActions">
            <Link className="primaryLink" to="/listings">
              <FaSearch aria-hidden="true" />
              Explore listings
            </Link>
            <Link className="secondaryLink" to="/saved">
              <FaHeart aria-hidden="true" />
              {state.saved.length} saved
            </Link>
          </div>
        </div>
      </section>

      <section className="homeCategories" aria-label="Listing categories">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              className="categoryCard"
              key={category.label}
              to={`/listings?category=${category.label.toLowerCase()}`}
            >
              <Icon aria-hidden="true" />
              <h2>{category.label}</h2>
              <span>{category.count}</span>
            </Link>
          );
        })}
      </section>

      <section className="homeQuickActions" aria-label="Quick actions">
        <Link to="/dashboard">
          <FaUserPlus aria-hidden="true" />
          Dashboard
        </Link>
        <Link to="/listings">
          <FaPlus aria-hidden="true" />
          Add Listing
        </Link>
        <button type="button" aria-label="Theme mode">
          <FaMoon aria-hidden="true" />
        </button>
      </section>
    </main>
  );
};

export default HomeScreen;
