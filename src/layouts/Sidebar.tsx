import { NavLink } from "react-router-dom";

export default function Sidebar() {

  const role = localStorage.getItem("role");

  const adminMenu = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Residents", path: "/residents" },
    { name: "Doctors", path: "/doctors" },
    { name: "Volunteers", path: "/volunteers" },
    { name: "Medical Camp", path: "/medical-camp" },
    { name: "Medicines", path: "/medicines" },
    { name: "Reports", path: "/reports" },
    { name: "Notifications", path: "/notifications" },
    { name: "Settings", path: "/settings" },
  ];

  const doctorMenu = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Residents", path: "/residents" },
    { name: "Medical Camp", path: "/medical-camp" },
    { name: "Medicines", path: "/medicines" },
    { name: "Reports", path: "/reports" },
  ];

  const volunteerMenu = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Residents", path: "/residents" },
    { name: "Doctors", path: "/doctors" },
    { name: "Medical Camp", path: "/medical-camp" },
    { name: "Daily Care", path: "/daily-care" },
    { name: "Reports", path: "/reports" },
  ];

  const menu =
    role === "admin"
      ? adminMenu
      : role === "doctor"
      ? doctorMenu
      : volunteerMenu;

  return (

    <aside className="w-72 bg-blue-900 text-white flex flex-col">

      <div className="p-6 border-b border-blue-800">

        <h1 className="text-2xl font-bold">
          AbhayaCare ERP
        </h1>

        <p className="text-blue-200 mt-2 capitalize">
          {role} Panel
        </p>

      </div>

      <nav className="flex-1 p-4 space-y-2">

        {menu.map((item) => (

          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block px-4 py-3 rounded-xl transition ${
                isActive
                  ? "bg-white text-blue-900 font-semibold"
                  : "hover:bg-blue-800"
              }`
            }
          >
            {item.name}
          </NavLink>

        ))}

      </nav>

      <div className="p-5 border-t border-blue-800">

        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
          className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-xl font-semibold"
        >
          Logout
        </button>

      </div>

    </aside>

  );

}