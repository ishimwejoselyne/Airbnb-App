import type { Permission, UserRole } from "./types";

export const ROLE_LABELS: Record<UserRole, string> = {
  ADMIN: "Admin",
  HOST: "Host",
  GUEST: "Guest",
};

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  GUEST: [
    "browse-listings",
    "save-listings",
    "book-listings",
    "manage-profile",
  ],
  HOST: [
    "browse-listings",
    "save-listings",
    "book-listings",
    "manage-profile",
    "upload-listings",
    "edit-own-listings",
    "view-bookings",
  ],
  ADMIN: [
    "browse-listings",
    "save-listings",
    "book-listings",
    "manage-profile",
    "upload-listings",
    "edit-own-listings",
    "view-bookings",
    "manage-users",
    "manage-all-listings",
    "view-admin-reports",
  ],
};

export const PERMISSION_LABELS: Record<Permission, string> = {
  "browse-listings": "Browse listings",
  "save-listings": "Save listings",
  "book-listings": "Book stays",
  "manage-profile": "Manage profile",
  "upload-listings": "Upload listings",
  "edit-own-listings": "Edit own listings",
  "view-bookings": "View bookings",
  "manage-users": "Manage users",
  "manage-all-listings": "Manage all listings",
  "view-admin-reports": "View admin reports",
};

export const getPermissionsForRole = (role: UserRole) => {
  return ROLE_PERMISSIONS[role];
};
