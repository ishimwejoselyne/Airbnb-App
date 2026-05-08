import ListingCard from "./ListingCard";

import { Transition } from "@headlessui/react";
import { useStore } from "../../../store/StoreContext";

export default function SavedListings() {
  const { state } = useStore();

  const savedListings = state.listings.filter((l) =>
    state.saved.includes(l.id)
  );

  const show = savedListings.length > 0;

  return (
    <Transition
      show={show}
      appear
      enter="transition duration-200 ease-out"
      enterFrom="transform translate-x-4 opacity-0"
      enterTo="transform translate-x-0 opacity-100"
      leave="transition duration-150 ease-in"
      leaveFrom="transform translate-x-0 opacity-100"
      leaveTo="transform translate-x-4 opacity-0"
    >
      <section className="mb-8 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">Saved</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>
    </Transition>
  );
}

