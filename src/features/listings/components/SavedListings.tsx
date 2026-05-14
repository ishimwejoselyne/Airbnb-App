import { Transition } from "@headlessui/react";
import { Link } from "react-router-dom";

import { useStore } from "../../../store";

export default function SavedListings() {
  const { state } = useStore();

  const savedListings = state.listings.filter((listing) =>
    state.saved.includes(listing.id)
  );

  return (
    <Transition
      show={savedListings.length > 0}
      appear
      enter="savedPanelEnter"
      enterFrom="savedPanelEnterFrom"
      enterTo="savedPanelEnterTo"
      leave="savedPanelLeave"
      leaveFrom="savedPanelLeaveFrom"
      leaveTo="savedPanelLeaveTo"
    >
      <section className="savedPanel">
        <div className="savedPanelHeader">
          <div>
            <p className="eyebrow">Saved stays</p>
            <h2>Saved Listings</h2>
          </div>
          <span>{savedListings.length}</span>
        </div>

        <div className="savedPanelList">
          {savedListings.map((listing) => (
            <Link
              className="savedPanelItem"
              key={listing.id}
              to={`/listings/${listing.id}`}
            >
              <img src={listing.img} alt={listing.title} />
              <div>
                <strong>{listing.title}</strong>
                <span>{listing.location}</span>
                <span>${listing.price} / night</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Transition>
  );
}
