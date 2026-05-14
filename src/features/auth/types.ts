export type UserRole = "ADMIN" | "HOST" | "GUEST";

export type Permission =
  | "browse-listings"
  | "save-listings"
  | "book-listings"
  | "manage-profile"
  | "upload-listings"
  | "edit-own-listings"
  | "view-bookings"
  | "manage-users"
  | "manage-all-listings"
  | "view-admin-reports";

export type User = {
  name: string;
  email: string;
  role: UserRole;
  /** Profile photo URL (set on login/register; optional for older saved sessions). */
  avatar?: string;
  phone?: string;
  bio?: string;
  /** Cover / header banner image URL or data URL. */
  headerImage?: string;
  /** ISO date when the account was created in this demo (for “Joined …”). */
  joinedAt?: string;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export type RegisterCredentials = LoginCredentials & {
  name: string;
  role: UserRole;
};

export type ProfileUpdate = Partial<
  Pick<User, "name" | "avatar" | "phone" | "bio" | "headerImage">
>;

export type AuthContextValue = {
  user: User | null;
  isAuthenticated: boolean;
  permissions: Permission[];
  hasPermission: (permission: Permission) => boolean;
  /** Returns true when email and password match a demo or registered account. */
  login: (email: string, password: string) => boolean;
  register: (credentials: RegisterCredentials) => void;
  updateProfile: (updates: ProfileUpdate) => boolean;
  logout: () => void;
};
