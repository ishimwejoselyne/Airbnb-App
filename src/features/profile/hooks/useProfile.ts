import { useAuth } from "../../auth/hooks/useAuth";

export default function useProfile() {
  const { user, isAuthenticated } = useAuth();

  return {
    user,
    isAuthenticated,
  };
}
