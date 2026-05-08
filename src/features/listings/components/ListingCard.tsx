import { motion } from "framer-motion";
import { FaHeart, FaMapMarkerAlt, FaRegHeart, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

import useFavorites from "../hooks/useFavorites";
import type { Listing } from "../types";

import styles from "./ListingCard.module.css";

type ListingCardProps = {
  listing: Listing;
};

export default function ListingCard({ listing }: ListingCardProps) {
  const { toggle, isSaved } = useFavorites();
  const saved = isSaved(listing.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={[
        styles.card,
        listing.superhost ? styles.superhostCard : "",
      ].join(" ")}
    >
      <div className={styles.media}>
        <img src={listing.img} alt={listing.title} className={styles.image} />

        <button
          type="button"
          onClick={() => toggle(listing.id, listing.title)}
          className={[
            styles.saveButton,
            saved ? styles.saveButtonActive : "",
          ].join(" ")}
          aria-label={saved ? "Remove from saved" : "Save listing"}
          aria-pressed={saved}
        >
          {saved ? <FaHeart /> : <FaRegHeart />}
        </button>

        <div className={styles.badges}>
          {listing.superhost && (
            <span className={styles.superhost}>Superhost</span>
          )}
          <span
            className={[
              styles.availability,
              listing.available ? styles.available : styles.unavailable,
            ].join(" ")}
          >
            {listing.available ? "Available" : `From ${listing.availableFrom}`}
          </span>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.heading}>
          <h2 className={styles.title}>{listing.title}</h2>
          <span className={styles.rating}>
            <FaStar aria-hidden="true" />
            {listing.rating.toFixed(1)}
          </span>
        </div>

        <p className={styles.location}>
          <FaMapMarkerAlt aria-hidden="true" />
          {listing.location}
        </p>

        <div className={styles.footer}>
          <span className={styles.category}>{listing.category}</span>
          <p className={styles.price}>
            <strong>${listing.price}</strong>
            <span> night</span>
          </p>
        </div>

        <Link className={styles.detailLink} to={`/listings/${listing.id}`}>
          View details
        </Link>
      </div>
    </motion.article>
  );
}
