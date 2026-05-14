import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../../auth/hooks/useAuth";
import { ROLE_LABELS } from "../../auth/permissions";
import { defaultAvatarForRole } from "../../auth/utils/defaultAvatars";
import { useStore } from "../../../store";
import type { Listing, ListingCategory } from "../types";
import { buildListingGallery } from "../utils/buildListingGallery";

const categoryOptions: ListingCategory[] = [
  "beach",
  "mountain",
  "city",
  "countryside",
];

const CreateListingScreen = () => {
  const { user } = useAuth();
  const { dispatch } = useStore();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState(120);
  const [category, setCategory] = useState<ListingCategory>("city");
  const [img, setImg] = useState(
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
  );
  const [availableFrom, setAvailableFrom] = useState("2026-06-01");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const hero = img.trim();
    const hostName =
      user?.name.trim() || user?.email.split("@")[0] || "Host";
    const hostAvatar =
      user?.avatar ?? defaultAvatarForRole(user?.role ?? "HOST");

    const nextListing: Listing = {
      id: `uploaded-${Date.now()}`,
      title: title.trim(),
      location: location.trim(),
      price,
      rating: 4.8,
      superhost: user?.role === "HOST" || user?.role === "ADMIN",
      available: true,
      availableFrom,
      img: hero,
      images: buildListingGallery(hero, category),
      category,
      host: { name: hostName, avatar: hostAvatar },
    };

    dispatch({ type: "ADD_LISTING", payload: nextListing });
    toast.success("Listing uploaded");
    navigate("/dashboard", { replace: true });
  };

  return (
    <main className="authPage">
      <section className="authPanel listingUploadPanel">
        <p className="eyebrow">{user ? ROLE_LABELS[user.role] : "Host"} tools</p>
        <h1>Upload a listing</h1>
        <p>
          Add a stay to the local listings store. Hosts and admins can publish
          new listings from this protected page.
        </p>

        <form className="authForm" onSubmit={handleSubmit}>
          <label>
            Listing title
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Modern City Apartment"
              required
            />
          </label>

          <label>
            Location
            <input
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Kigali, Rwanda"
              required
            />
          </label>

          <label>
            Price per night
            <input
              type="number"
              min="1"
              value={price}
              onChange={(event) => setPrice(Number(event.target.value))}
              required
            />
          </label>

          <label>
            Category
            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as ListingCategory)
              }
            >
              {categoryOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label>
            Image URL
            <input
              type="url"
              value={img}
              onChange={(event) => setImg(event.target.value)}
              required
            />
          </label>

          <label>
            Available from
            <input
              type="date"
              value={availableFrom}
              onChange={(event) => setAvailableFrom(event.target.value)}
              required
            />
          </label>

          <button type="submit">Upload listing</button>
        </form>
      </section>
    </main>
  );
};

export default CreateListingScreen;
