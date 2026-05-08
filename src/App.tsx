import { BrowserRouter, Route, Routes } from "react-router-dom";

import DashboardPage from "./features/auth/pages/DashboardPage";
import LoginPage from "./features/auth/pages/LoginPage";
import HomePage from "./features/listings/pages/HomePage";
import ListingDetail from "./features/listings/pages/ListingDetail";
import ListingsPage from "./features/listings/pages/ListingsPage";
import SavedListingsPage from "./features/listings/pages/SavedListingsPage";
import Navbar from "./shared/components/Navbar";
import NotFound from "./shared/components/NotFound";
import ProtectedRoute from "./shared/components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/listings" element={<ListingsPage />} />
        <Route path="/listings/:id" element={<ListingDetail />} />
        <Route path="/saved" element={<SavedListingsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
