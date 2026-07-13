import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserCog,
  UserRound,
  Stethoscope,
  Pill,
  FileText,
  Bell,
  Settings,
} from "lucide-react";

const menu = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Residents",
    path: "/residents",
    icon: Users,
  },
  {
    name: "Doctors",
    path: "/doctors",
    icon: UserCog,
  },
  {
    name: "Volunteers",
    path: "/volunteers",
    icon: UserRound,
  },
  {
    name: "Medical Camp",
    path: "/medical-camp",
    icon: Stethoscope,
  },
  {
    name: "Medicines",
    path: "/medicines",
    icon: Pill,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: FileText,
  },
  {
    name: "Notifications",
    path: "/notifications",
    icon: Bell,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-blue-900 text-white flex flex-col shadow-lg">
      {/* Logo */}
      <div className="p-6 border-b border-blue-800">
        <h1 className="text-2xl font-bold">
          AbhayaCare ERP
        </h1>
        <p className="text-sm text-blue-200 mt-1">
          NGO Management System
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-4 transition-all ${
                  isActive
                    ? "bg-blue-700 border-r-4 border-white"
                    : "hover:bg-blue-800"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-blue-800 text-center text-xs text-blue-300">
        © 2026 AbhayaCare ERP
      </div>
    </aside>
  );
}