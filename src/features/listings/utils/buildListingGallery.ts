import type { ListingCategory } from "../types";

const EXTRA_BY_CATEGORY: Record<ListingCategory, string[]> = {
  beach: [
    "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
  ],
  mountain: [
    "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1542718610-ea44d7a38d7a?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1449158743715-0a3edb3aba73?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a5?auto=format&fit=crop&w=1200&q=80",
  ],
  city: [
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1493809842364-78817adddffb?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
  ],
  countryside: [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
  ],
};

export function buildListingGallery(
  hero: string,
  category: ListingCategory
): string[] {
  const pool = EXTRA_BY_CATEGORY[category];
  const out: string[] = [hero];

  for (const url of pool) {
    if (out.length >= 5) break;
    if (!out.includes(url)) out.push(url);
  }

  let i = 0;
  while (out.length < 5 && pool.length > 0) {
    out.push(pool[i % pool.length]);
    i += 1;
  }

  return out.slice(0, 5);
}

export function getListingGalleryUrls(listing: {
  img: string;
  category: ListingCategory;
  images?: string[];
}): string[] {
  if (listing.images && listing.images.length >= 5) {
    return listing.images.slice(0, 5);
  }

  const seed =
    listing.images && listing.images.length > 0
      ? [...listing.images]
      : [listing.img];
  const built = buildListingGallery(seed[0], listing.category);
  const merged: string[] = [];

  for (const u of seed) {
    if (!merged.includes(u)) merged.push(u);
    if (merged.length >= 5) break;
  }
  for (const u of built) {
    if (!merged.includes(u)) merged.push(u);
    if (merged.length >= 5) break;
  }
  let j = 0;
  while (merged.length < 5) {
    merged.push(built[j % built.length]);
    j += 1;
  }

  return merged.slice(0, 5);
}

export function getAllListingPhotos(listing: {
  img: string;
  category: ListingCategory;
  images?: string[];
}): string[] {
  const primary = getListingGalleryUrls(listing);
  const extra =
    listing.images?.filter((u) => !primary.includes(u)) ?? [];
  return [...primary, ...extra];
}
