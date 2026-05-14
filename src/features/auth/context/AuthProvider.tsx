import { useMemo, useState, type ReactNode } from "react";

import { authenticateDemoLogin } from "../demoAccounts";
import { getPermissionsForRole } from "../permissions";
import {
  authenticateRegisteredUser,
  persistRegisteredAccount,
} from "../registeredAccounts";
import type {
  AuthContextValue,
  ProfileUpdate,
  RegisterCredentials,
  User,
} from "../types";
import type { UserRole } from "../types";
import { defaultAvatarForRole } from "../utils/defaultAvatars";
import { AuthContext } from "./auth-context";

type AuthProviderProps = {
  children: ReactNode;
};

const normalizeRole = (role?: string): UserRole => {
  const normalized = role?.toUpperCase();

  if (normalized === "ADMIN" || role === "super-admin") return "ADMIN";
  if (normalized === "HOST" || role === "hoster" || role === "hostel") {
    return "HOST";
  }
  if (normalized === "GUEST" || role === "user" || role === "guest") {
    return "GUEST";
  }

  return "GUEST";
};

const storedUser = () => {
  const value = localStorage.getItem("airbnb-user");

  if (!value) return null;

  try {
    const user = JSON.parse(value) as User;

    const role = normalizeRole(user.role);

    return {
      ...user,
      role,
      avatar: user.avatar ?? defaultAvatarForRole(role),
      joinedAt: user.joinedAt ?? "2026-05-01T12:00:00.000Z",
    };
  } catch {
    localStorage.removeItem("airbnb-user");
    return null;
  }
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(() => storedUser());

  const value = useMemo<AuthContextValue>(() => {
    const login = (email: string, password: string) => {
      const nextUser =
        authenticateDemoLogin(email, password) ??
        authenticateRegisteredUser(email, password);

      if (!nextUser) {
        return false;
      }

      localStorage.setItem("airbnb-user", JSON.stringify(nextUser));
      setUser(nextUser);
      return true;
    };

    const register = (credentials: RegisterCredentials) => {
      const normalized = normalizeRole(credentials.role);
      const nextUser: User = {
        name: credentials.name.trim() || credentials.email.split("@")[0] || "Guest",
        email: credentials.email.trim().toLowerCase(),
        role: normalized,
        avatar: defaultAvatarForRole(normalized),
        phone: "",
        bio: "",
        joinedAt: new Date().toISOString(),
      };

      persistRegisteredAccount(credentials);
      localStorage.setItem("airbnb-user", JSON.stringify(nextUser));
      setUser(nextUser);
    };

    const updateProfile = (updates: ProfileUpdate): boolean => {
      if (!user) return false;

      const nextName =
        updates.name !== undefined
          ? updates.name.trim() || user.name
          : user.name;

      let nextAvatar =
        user.avatar ?? defaultAvatarForRole(user.role);
      if (updates.avatar !== undefined) {
        const trimmed = updates.avatar.trim();
        nextAvatar = trimmed || defaultAvatarForRole(user.role);
      }

      const nextPhone =
        updates.phone !== undefined
          ? updates.phone.trim()
          : (user.phone ?? "");

      const nextBio =
        updates.bio !== undefined ? updates.bio.trim() : (user.bio ?? "");

      let nextHeader = user.headerImage;
      if (updates.headerImage !== undefined) {
        const trimmed = updates.headerImage.trim();
        nextHeader = trimmed || undefined;
      }

      const next: User = {
        ...user,
        name: nextName,
        avatar: nextAvatar,
        phone: nextPhone,
        bio: nextBio,
        headerImage: nextHeader,
      };

      try {
        localStorage.setItem("airbnb-user", JSON.stringify(next));
        setUser(next);
        return true;
      } catch {
        return false;
      }
    };

    const logout = () => {
      localStorage.removeItem("airbnb-user");
      setUser(null);
    };

    const permissions = user ? getPermissionsForRole(user.role) : [];

    return {
      user,
      isAuthenticated: Boolean(user),
      permissions,
      hasPermission: (permission) => permissions.includes(permission),
      login,
      register,
      updateProfile,
      logout,
    };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
