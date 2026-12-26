import AdminDashboard from "./AdminDashboard";
import DoctorDashboard from "../Doctor/DoctorDashboard";
import VolunteerDashboard from "../Volunteer/VolunteerDashboard";

export default function Dashboard() {

  const role = localStorage.getItem("role");

  if (role === "admin") {
    return <AdminDashboard />;
  }

  if (role === "doctor") {
    return <DoctorDashboard />;
  }

  return <VolunteerDashboard />;
}