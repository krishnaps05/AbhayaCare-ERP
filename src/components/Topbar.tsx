import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

export default function Topbar() {
  const navigate = useNavigate();

  const role = localStorage.getItem("role") || "Admin";

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("role");
      navigate("/");
    }
  };

  return (
    <header className="bg-white shadow-md px-8 py-4 flex justify-between items-center">

      <div>

        <h2 className="text-2xl font-bold text-blue-700">
          AbhayaCare ERP
        </h2>

        <p className="text-gray-500 text-sm">
          Old Age Home Management System
        </p>

      </div>

      <div className="flex items-center gap-5">

        <div className="text-right">

          <p className="font-semibold">
            {role.toUpperCase()}
          </p>

          <p className="text-sm text-gray-500">
            Logged In
          </p>

        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </header>
  );
}