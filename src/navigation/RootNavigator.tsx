import { lazy, Suspense, type ReactNode } from "react";
import { Route, Routes } from "react-router-dom";

import LoginScreen from "../features/auth/screens/LoginScreen";
import SignupScreen from "../features/auth/screens/SignupScreen";
import HomeScreen from "../features/listings/screens/HomeScreen";
import ListingsScreen from "../features/listings/screens/ListingsScreen";
import SavedListingsScreen from "../features/listings/screens/SavedListingsScreen";
import BookingsHubScreen from "../features/bookings/screens/BookingsHubScreen";
import MessagesScreen from "../features/auth/screens/MessagesScreen";
import NotFound from "../shared/components/NotFound";
import ProtectedRoute from "../shared/components/ProtectedRoute";
import Spinner from "../shared/components/Spinner";

const DashboardScreen = lazy(
  () => import("../features/auth/screens/DashboardScreen")
);
const ManageBookingsScreen = lazy(
  () => import("../features/auth/screens/ManageBookingsScreen")
);
const ManageListingsScreen = lazy(
  () => import("../features/auth/screens/ManageListingsScreen")
);
const ManageLikesScreen = lazy(
  () => import("../features/auth/screens/ManageLikesScreen")
);
const AdminScreen = lazy(() => import("../features/auth/screens/AdminScreen"));
const ProfileScreen = lazy(
  () => import("../features/profile/screens/ProfileScreen")
);
const EditProfileScreen = lazy(
  () => import("../features/profile/screens/EditProfileScreen")
);
const CreateListingScreen = lazy(
  () => import("../features/listings/screens/CreateListingScreen")
);
const ListingDetailScreen = lazy(
  () => import("../features/listings/screens/ListingDetailScreen")
);
const ConfirmationScreen = lazy(
  () => import("../features/bookings/screens/ConfirmationScreen")
);

const suspense = (node: ReactNode) => (
  <Suspense fallback={<Spinner />}>{node}</Suspense>
);

/**
 * Top-level router. Children of `<Routes>` must be `<Route>` elements only
 * (not a wrapper component that returns routes).
 */
export default function RootNavigator() {
  return (
    <Routes>
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/register" element={<SignupScreen />} />

      <Route path="/" element={<ListingsScreen />} />
      <Route path="/home" element={<HomeScreen />} />
      <Route path="/listings" element={<ListingsScreen />} />
      <Route
        path="/listings/new"
        element={suspense(
          <ProtectedRoute permission="upload-listings">
            <CreateListingScreen />
          </ProtectedRoute>
        )}
      />
      <Route
        path="/listings/:id"
        element={suspense(<ListingDetailScreen />)}
      />
      <Route path="/saved" element={<SavedListingsScreen />} />
      <Route
        path="/bookings/confirmation"
        element={suspense(<ConfirmationScreen />)}
      />
      <Route path="/bookings" element={<BookingsHubScreen />} />
      <Route path="/messages" element={<MessagesScreen />} />
      <Route
        path="/dashboard"
        element={suspense(
          <ProtectedRoute>
            <DashboardScreen />
          </ProtectedRoute>
        )}
      />
      <Route
        path="/dashboard/bookings"
        element={suspense(
          <ProtectedRoute permission="view-bookings">
            <ManageBookingsScreen />
          </ProtectedRoute>
        )}
      />
      <Route
        path="/dashboard/listings"
        element={suspense(
          <ProtectedRoute permission="upload-listings">
            <ManageListingsScreen />
          </ProtectedRoute>
        )}
      />
      <Route
        path="/dashboard/likes"
        element={suspense(
          <ProtectedRoute permission="save-listings">
            <ManageLikesScreen />
          </ProtectedRoute>
        )}
      />
      <Route
        path="/admin"
        element={suspense(
          <ProtectedRoute permission="view-admin-reports">
            <AdminScreen />
          </ProtectedRoute>
        )}
      />
      <Route
        path="/account"
        element={suspense(
          <ProtectedRoute permission="manage-profile">
            <ProfileScreen />
          </ProtectedRoute>
        )}
      />
      <Route
        path="/account/edit"
        element={suspense(
          <ProtectedRoute permission="manage-profile">
            <EditProfileScreen />
          </ProtectedRoute>
        )}
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
