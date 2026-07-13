import StatCard from "../../components/StatCard";
import NotificationCard from "../../components/NotificationCard";

export default function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to AbhayaCare ERP - Manage residents, doctors, volunteers and medical camps.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard
          title="Residents"
          value="0"
          subtitle="Residents Registered"
          color="bg-blue-600"
        />

        <StatCard
          title="Doctors"
          value="0"
          subtitle="Doctors Available"
          color="bg-green-600"
        />

        <StatCard
          title="Volunteers"
          value="0"
          subtitle="Registered Volunteers"
          color="bg-orange-500"
        />

        <StatCard
          title="Medical Camps"
          value="0"
          subtitle="Camps Conducted"
          color="bg-red-500"
        />

      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* Notifications */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-md p-6">

          <h2 className="text-xl font-bold mb-5">
            Recent Notifications
          </h2>

          <NotificationCard
            title="No notifications available."
            time="--"
          />

        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-md p-6">

          <h2 className="text-xl font-bold mb-5">
            Quick Actions
          </h2>

          <div className="space-y-4">

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">
              Add Resident
            </button>

            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg">
              Register Doctor
            </button>

            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg">
              Add Volunteer
            </button>

            <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg">
              Schedule Medical Camp
            </button>

          </div>

        </div>

      </div>

      {/* NGO Information */}
      <div className="bg-white rounded-2xl shadow-md p-6">

        <h2 className="text-xl font-bold mb-4">
          About AbhayaCare ERP
        </h2>

        <p className="text-gray-600 leading-7">
          AbhayaCare ERP is developed for Abhaya Kendram, Nagercoil,
          to digitally manage residents, doctors, volunteers,
          medical camps, medicine records and reports.
          The system replaces paper-based records with a secure
          digital platform for easy access and management.
        </p>

      </div>

    </div>
  );
}