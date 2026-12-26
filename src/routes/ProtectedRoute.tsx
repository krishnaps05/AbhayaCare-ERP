import { Navigate, useLocation } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({
  children,
}: ProtectedRouteProps) {
  const role = localStorage.getItem("role");
  const { pathname } = useLocation();

  if (!role) {
    return <Navigate to="/" replace />;
  }

  // Admin can access everything
  if (role === "admin") {
    return <>{children}</>;
  }

  let allowedRoutes: string[] = [];

  // Doctor
  if (role === "doctor") {
    allowedRoutes = [
      "/dashboard",
      "/residents",
      "/consultation",
      "/medical-camp",
      "/medicines",
      "/reports",
    ];
  }

  // Volunteer
  if (role === "volunteer") {
    allowedRoutes = [
      "/dashboard",
      "/residents",
      "/doctors",
      "/medical-camp",
      "/daily-care",
      "/reports",
    ];
  }

  const allowed = allowedRoutes.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(route + "/")
  );

  if (!allowed) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}