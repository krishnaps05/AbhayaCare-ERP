export default function VolunteerDashboard() {

  const residents = JSON.parse(localStorage.getItem("residents") || "[]");

  return (

    <div className="space-y-8">

      <h1 className="text-3xl font-bold">
        Volunteer Dashboard
      </h1>

      <div className="bg-white rounded-2xl shadow p-8">

        <h2 className="font-semibold">
          Residents
        </h2>

        <p className="text-5xl font-bold mt-4">
          {residents.length}
        </p>

      </div>

      <div className="bg-white rounded-2xl shadow p-8">

        <h2 className="font-semibold mb-4">
          Today's Work
        </h2>

        <ul className="list-disc ml-6">

          <li>Record BP</li>
          <li>Record Sugar</li>
          <li>Give Medicines</li>
          <li>Update Daily Care</li>

        </ul>

      </div>

    </div>

  );
}