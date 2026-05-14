import { Navigate } from "react-router-dom";

/**
 * Host booking management lives on /bookings?tab=hosting next to guest "My trips".
 * This route keeps dashboard links working.
 */
const ManageBookingsScreen = () => (
  <Navigate to="/bookings?tab=hosting" replace />
);

export default ManageBookingsScreen;
