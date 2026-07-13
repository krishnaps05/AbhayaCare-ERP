import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

// Admin Pages
import Dashboard from "../pages/Admin/Dashboard";
import Residents from "../pages/Admin/Residents";
import Doctors from "../pages/Admin/Doctors";
import Volunteers from "../pages/Admin/Volunteers";
import MedicalCamp from "../pages/Admin/MedicalCamp";
import Medicines from "../pages/Admin/Medicines";
import Reports from "../pages/Admin/Reports";
import Notifications from "../pages/Admin/Notifications";
import Settings from "../pages/Admin/Settings";

export default function AppRouter() {
  return (
    <Routes>
      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Protected Routes */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/residents" element={<Residents />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/volunteers" element={<Volunteers />} />
        <Route path="/medical-camp" element={<MedicalCamp />} />
        <Route path="/medicines" element={<Medicines />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}