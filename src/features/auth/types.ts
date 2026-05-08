export type User = {
  name: string;
  email: string;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export type AuthContextValue = {
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => void;
  logout: () => void;
};
