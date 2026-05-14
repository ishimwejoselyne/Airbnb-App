import type { RegisterCredentials, User, UserRole } from "./types";
import { defaultAvatarForRole } from "./utils/defaultAvatars";

const REGISTRY_KEY = "airbnb-registered-accounts";

type StoredAccount = {
  email: string;
  password: string;
  name: string;
  role: UserRole;
};

const readAll = (): StoredAccount[] => {
  try {
    const raw = localStorage.getItem(REGISTRY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as StoredAccount[]) : [];
  } catch {
    return [];
  }
};

export function persistRegisteredAccount(credentials: RegisterCredentials): void {
  const email = credentials.email.trim().toLowerCase();
  const next: StoredAccount = {
    email,
    password: credentials.password,
    name: credentials.name.trim() || email.split("@")[0] || "Guest",
    role: credentials.role,
  };

  const filtered = readAll().filter((row) => row.email !== email);
  filtered.push(next);

  try {
    localStorage.setItem(REGISTRY_KEY, JSON.stringify(filtered));
  } catch {
    /* ignore quota */
  }
}

export function authenticateRegisteredUser(email: string, password: string): User | null {
  const normalized = email.trim().toLowerCase();
  const row = readAll().find(
    (r) => r.email === normalized && r.password === password
  );

  if (!row) return null;

  return {
    name: row.name,
    email: row.email,
    role: row.role,
    avatar: defaultAvatarForRole(row.role),
    phone: "",
    bio: "",
    joinedAt: new Date().toISOString(),
  };
}
