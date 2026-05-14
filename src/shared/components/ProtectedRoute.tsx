import { useEffect, type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../../features/auth/hooks/useAuth";
import { PERMISSION_LABELS } from "../../features/auth/permissions";
import type { Permission } from "../../features/auth/types";

type ProtectedRouteProps = {
  children: ReactNode;
  permission?: Permission;
};

const ProtectedRoute = ({ children, permission }: ProtectedRouteProps) => {
  const { hasPermission, isAuthenticated } = useAuth();
  const location = useLocation();
  const isAllowed = !permission || hasPermission(permission);

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error("Please log in to access this page");
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated && !isAllowed && permission) {
      toast.error(`You need permission to ${PERMISSION_LABELS[permission].toLowerCase()}`);
    }
  }, [isAllowed, isAuthenticated, permission]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!isAllowed) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
