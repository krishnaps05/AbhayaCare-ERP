import {
  Users,
  UserCog,
  UserRound,
  Stethoscope,
  Pill,
} from "lucide-react";

export default function Reports() {
  const reports = [
    {
      title: "Residents",
      count: 32,
      icon: Users,
      color: "bg-blue-600",
    },
    {
      title: "Doctors",
      count: 8,
      icon: UserCog,
      color: "bg-green-600",
    },
    {
      title: "Volunteers",
      count: 15,
      icon: UserRound,
      color: "bg-orange-500",
    },
    {
      title: "Medical Camps",
      count: 12,
      icon: Stethoscope,
      color: "bg-red-500",
    },
    {
      title: "Medicines",
      count: 148,
      icon: Pill,
      color: "bg-purple-600",
    },
  ];

  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-3xl font-bold">
          Reports Dashboard
        </h1>

        <p className="text-gray-500 mt-1">
          Overview of AbhayaCare ERP
        </p>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {reports.map((report) => {

          const Icon = report.icon;

          return (

            <div
              key={report.title}
              className="bg-white rounded-2xl shadow-lg p-6"
            >

              <div
                className={`${report.color} w-14 h-14 rounded-xl flex items-center justify-center text-white`}
              >
                <Icon size={28} />
              </div>

              <h2 className="text-xl font-bold mt-5">
                {report.title}
              </h2>

              <p className="text-4xl font-bold mt-3">
                {report.count}
              </p>

            </div>

          );

        })}

      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8">

        <h2 className="text-2xl font-bold mb-5">
          Report Summary
        </h2>

        <table className="w-full">

          <thead className="bg-blue-600 text-white">

            <tr>

              <th className="p-4 text-left">
                Module
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Records
              </th>

            </tr>

          </thead>

          <tbody>

            <tr className="border-b">
              <td className="p-4">Residents</td>
              <td className="p-4 text-green-600">
                Active
              </td>
              <td className="p-4">32</td>
            </tr>

            <tr className="border-b">
              <td className="p-4">Doctors</td>
              <td className="p-4 text-green-600">
                Active
              </td>
              <td className="p-4">8</td>
            </tr>

            <tr className="border-b">
              <td className="p-4">Volunteers</td>
              <td className="p-4 text-green-600">
                Active
              </td>
              <td className="p-4">15</td>
            </tr>

            <tr className="border-b">
              <td className="p-4">
                Medical Camps
              </td>
              <td className="p-4 text-green-600">
                Active
              </td>
              <td className="p-4">12</td>
            </tr>

            <tr>
              <td className="p-4">Medicines</td>
              <td className="p-4 text-green-600">
                Active
              </td>
              <td className="p-4">148</td>
            </tr>

          </tbody>

        </table>

      </div>

      <div className="flex gap-4">

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl">
          Export PDF
        </button>

        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl">
          Export Excel
        </button>

      </div>

    </div>
  );
}