export default function AdminDashboard() {
  const residents = JSON.parse(localStorage.getItem("residents") || "[]");
  const doctors = JSON.parse(localStorage.getItem("doctors") || "[]");
  const volunteers = JSON.parse(localStorage.getItem("volunteers") || "[]");
  const camps = JSON.parse(localStorage.getItem("medicalCamps") || "[]");

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        <Card title="Residents" value={residents.length} />
        <Card title="Doctors" value={doctors.length} />
        <Card title="Volunteers" value={volunteers.length} />
        <Card title="Medical Camps" value={camps.length} />

      </div>

    </div>
  );
}

function Card({ title, value }: any) {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <p className="text-gray-500">{title}</p>
      <h2 className="text-4xl font-bold mt-3">{value}</h2>
    </div>
  );
}