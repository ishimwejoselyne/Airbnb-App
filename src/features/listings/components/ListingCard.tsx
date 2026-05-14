import { memo } from "react";
import { motion } from "framer-motion";
import { FaHeart, FaMapMarkerAlt, FaRegHeart, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

import type { Listing } from "../types";

import styles from "./ListingCard.module.css";

type ListingCardProps = {
  listing: Listing;
  saved: boolean;
  onToggleSave: (listing: Listing) => void;
};

function ListingCard({ listing, saved, onToggleSave }: ListingCardProps) {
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
      <Link
        className={styles.mediaLink}
        to={`/listings/${listing.id}`}
        aria-label={`View details for ${listing.title}`}
      >
        <div className={styles.media}>
          <img src={listing.img} alt={listing.title} className={styles.image} />

          <div className={styles.hostChip}>
            <img
              src={listing.host.avatar}
              alt=""
              width={32}
              height={32}
              className={styles.hostAvatar}
            />
            <span className={styles.hostName}>{listing.host.name}</span>
          </div>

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
      </Link>

      <button
        type="button"
        onClick={() => onToggleSave(listing)}
        className={[
          styles.saveButton,
          saved ? styles.saveButtonActive : "",
        ].join(" ")}
        aria-label={saved ? "Remove from saved" : "Save listing"}
        aria-pressed={saved}
      >
        {saved ? <FaHeart /> : <FaRegHeart />}
      </button>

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

export default memo(ListingCard);
