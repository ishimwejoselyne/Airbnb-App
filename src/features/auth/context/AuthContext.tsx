import {
  createContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { AuthContextValue, LoginCredentials, User } from "../types";

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);

type AuthProviderProps = {
  children: ReactNode;
};

const storedUser = () => {
  const value = localStorage.getItem("airbnb-user");

  if (!value) return null;

  try {
    return JSON.parse(value) as User;
  } catch {
    localStorage.removeItem("airbnb-user");
    return null;
  }
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(() => storedUser());

  const value = useMemo<AuthContextValue>(() => {
    const login = ({ email }: LoginCredentials) => {
      const nextUser = {
        name: email.split("@")[0] || "Guest",
        email,
      };

      localStorage.setItem("airbnb-user", JSON.stringify(nextUser));
      setUser(nextUser);
    };

    const logout = () => {
      localStorage.removeItem("airbnb-user");
      setUser(null);
    };

    return {
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
