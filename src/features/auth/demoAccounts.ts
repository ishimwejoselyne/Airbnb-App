import type { User, UserRole } from "./types";
import { defaultAvatarForRole } from "./utils/defaultAvatars";

/** Primary password for all built-in demo accounts (shown on the login page). */
export const DEMO_LOGIN_PASSWORD = "demo";

/** Still accepted for older docs and quick-switch tools. */
export const LEGACY_DEMO_PASSWORD = "password";

export type DemoAccountDefinition = {
  email: string;
  role: UserRole;
  displayName: string;
  summary: string;
};

export const DEMO_ACCOUNTS: DemoAccountDefinition[] = [
  {
    email: "guest@demo.airbnb",
    role: "GUEST",
    displayName: "Jamie Rivers",
    summary: "Book stays, save favorites, and manage your guest profile.",
  },
  {
    email: "host@demo.airbnb",
    role: "HOST",
    displayName: "Alex Kamanzi",
    summary: "List properties, manage guest bookings, and use host tools.",
  },
  {
    email: "admin@demo.airbnb",
    role: "ADMIN",
    displayName: "Samira Nkusi",
    summary: "Admin dashboard, reports, and every host and guest permission.",
  },
];

const LEGACY_EMAIL_ROLE: Record<string, UserRole> = {
  "admin@example.com": "ADMIN",
  "host@example.com": "HOST",
  "guest@example.com": "GUEST",
  "guest@airbnb.local": "GUEST",
};

const passwordAccepted = (password: string) =>
  password === DEMO_LOGIN_PASSWORD || password === LEGACY_DEMO_PASSWORD;

const toUser = (input: {
  email: string;
  role: UserRole;
  displayName: string;
}): User => ({
  name: input.displayName,
  email: input.email.trim().toLowerCase(),
  role: input.role,
  avatar: defaultAvatarForRole(input.role),
  phone: "",
  bio: "",
  joinedAt: new Date().toISOString(),
});

/**
 * Resolves a demo or legacy demo email + password to a session user, or null if invalid.
 */
export function authenticateDemoLogin(email: string, password: string): User | null {
  if (!passwordAccepted(password)) return null;

  const normalized = email.trim().toLowerCase();

  const preset = DEMO_ACCOUNTS.find((a) => a.email.toLowerCase() === normalized);
  if (preset) {
    return toUser({
      email: preset.email,
      role: preset.role,
      displayName: preset.displayName,
    });
  }

  const legacyRole = LEGACY_EMAIL_ROLE[normalized];
  if (legacyRole) {
    const label =
      legacyRole === "ADMIN" ? "Demo Admin" : legacyRole === "HOST" ? "Demo Host" : "Demo Guest";
    return toUser({
      email: normalized,
      role: legacyRole,
      displayName: label,
    });
  }

  return null;
}
