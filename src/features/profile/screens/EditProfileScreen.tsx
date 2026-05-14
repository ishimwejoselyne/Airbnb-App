import { Navigate } from "react-router-dom";

import { useAuth } from "../../auth/hooks/useAuth";
import EditProfileForm from "../components/EditProfileForm";

const EditProfileScreen = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <main className="authPage">
      <EditProfileForm key={user.email} user={user} />
    </main>
  );
};

export default EditProfileScreen;
