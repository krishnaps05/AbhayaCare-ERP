import {
  User,
  Shield,
  Bell,
  Database,
  Moon,
  Globe,
  Save,
} from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-3xl font-bold">
          Settings
        </h1>

        <p className="text-gray-500 mt-1">
          Manage AbhayaCare ERP Settings
        </p>

      </div>

      {/* Admin Profile */}

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <div className="flex items-center gap-4 mb-6">

          <User className="text-blue-600" size={35} />

          <h2 className="text-2xl font-bold">
            Administrator Profile
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <input
            className="border rounded-lg p-3"
            placeholder="Administrator Name"
            defaultValue="Admin"
          />

          <input
            className="border rounded-lg p-3"
            placeholder="Email"
            defaultValue="admin@abhayacare.com"
          />

        </div>

      </div>

      {/* Notifications */}

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <div className="flex items-center gap-4 mb-6">

          <Bell className="text-orange-500" size={35} />

          <h2 className="text-2xl font-bold">
            Notifications
          </h2>

        </div>

        <div className="space-y-4">

          <label className="flex items-center gap-3">

            <input type="checkbox" defaultChecked />

            Medicine Expiry Alerts

          </label>

          <label className="flex items-center gap-3">

            <input type="checkbox" defaultChecked />

            Medical Camp Reminders

          </label>

          <label className="flex items-center gap-3">

            <input type="checkbox" defaultChecked />

            Resident Registration Alerts

          </label>

        </div>

      </div>

      {/* Security */}

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <div className="flex items-center gap-4 mb-6">

          <Shield className="text-green-600" size={35} />

          <h2 className="text-2xl font-bold">
            Security
          </h2>

        </div>

        <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
          Change Password
        </button>

      </div>

      {/* Database */}

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <div className="flex items-center gap-4 mb-6">

          <Database className="text-purple-600" size={35} />

          <h2 className="text-2xl font-bold">
            Database
          </h2>

        </div>

        <button className="bg-purple-600 text-white px-6 py-3 rounded-lg">
          Backup Data
        </button>

      </div>

      {/* Appearance */}

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <div className="flex items-center gap-4 mb-6">

          <Moon className="text-gray-700" size={35} />

          <h2 className="text-2xl font-bold">
            Appearance
          </h2>

        </div>

        <select className="border rounded-lg p-3">

          <option>Light Theme</option>

          <option>Dark Theme</option>

        </select>

      </div>

      {/* Language */}

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <div className="flex items-center gap-4 mb-6">

          <Globe className="text-blue-600" size={35} />

          <h2 className="text-2xl font-bold">
            Language
          </h2>

        </div>

        <select className="border rounded-lg p-3">

          <option>English</option>

          <option>Tamil</option>

        </select>

      </div>

      {/* Save */}

      <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl">

        <Save size={20} />

        Save Settings

      </button>

    </div>
  );
}