import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

// Dashboard
import Dashboard from "../pages/Admin/Dashboard";

// Residents
import Residents from "../pages/Admin/Residents";
import ResidentDetails from "../pages/Admin/ResidentDetails";

// Doctor Consultation
import ConsultationPage from "../pages/Doctor/ConsultationPage";

// Doctors
import Doctors from "../pages/Admin/Doctors";
import DoctorDetails from "../pages/Admin/DoctorDetails";

// Volunteers
import Volunteers from "../pages/Admin/Volunteers";
import VolunteerDetails from "../pages/Admin/VolunteerDetails";

// Medical Camp
import MedicalCamp from "../pages/Admin/MedicalCamp";
import MedicalCampDetails from "../pages/Admin/MedicalCampDetails";

// Medicines
import Medicines from "../pages/Admin/Medicines";

// Reports
import Reports from "../pages/Admin/Reports";

// Notifications
import Notifications from "../pages/Admin/Notifications";

// Settings
import Settings from "../pages/Admin/Settings";

export default function AppRouter() {
  return (
    <Routes>

      {/* Login */}
      <Route
        path="/"
        element={<Login />}
      />

      {/* Protected Application */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Residents */}
        <Route
          path="/residents"
          element={<Residents />}
        />

        <Route
          path="/residents/:id"
          element={<ResidentDetails />}
        />

        {/* Doctor Consultation */}
        <Route
          path="/consultation/:id"
          element={<ConsultationPage />}
        />

        {/* Doctors */}
        <Route
          path="/doctors"
          element={<Doctors />}
        />

        <Route
          path="/doctors/:id"
          element={<DoctorDetails />}
        />

        {/* Volunteers */}
        <Route
          path="/volunteers"
          element={<Volunteers />}
        />

        <Route
          path="/volunteers/:id"
          element={<VolunteerDetails />}
        />

        {/* Medical Camp */}
        <Route
          path="/medical-camp"
          element={<MedicalCamp />}
        />

        <Route
          path="/medical-camp/:id"
          element={<MedicalCampDetails />}
        />

        {/* Medicines */}
        <Route
          path="/medicines"
          element={<Medicines />}
        />

        {/* Reports */}
        <Route
          path="/reports"
          element={<Reports />}
        />

        {/* Notifications */}
        <Route
          path="/notifications"
          element={<Notifications />}
        />

        {/* Settings */}
        <Route
          path="/settings"
          element={<Settings />}
        />

      </Route>

      {/* Unknown Page */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}