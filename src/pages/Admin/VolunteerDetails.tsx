import { useParams } from "react-router-dom";
import type { Volunteer } from "../../data/volunteers";

export default function VolunteerDetails() {
  const { id } = useParams();

  const volunteers: Volunteer[] = JSON.parse(
    localStorage.getItem("volunteers") || "[]"
  );

  const volunteer = volunteers.find(
    (v) => v.id === id
  );

  if (!volunteer) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-8 text-center">
        <h2 className="text-2xl font-bold text-red-600">
          Volunteer Not Found
        </h2>

        <p className="text-gray-500 mt-2">
          No volunteer exists with this ID.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-8">

      <div className="flex items-center gap-6 mb-8">

        <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-4xl font-bold">
          {volunteer.name.charAt(0).toUpperCase()}
        </div>

        <div>

          <h1 className="text-3xl font-bold">
            {volunteer.name}
          </h1>

          <p className="text-gray-500">
            Volunteer ID : {volunteer.id}
          </p>

        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <Info
          label="Phone"
          value={volunteer.phone}
        />

        <Info
          label="Email"
          value={volunteer.email}
        />

        <Info
          label="Duty"
          value={volunteer.duty}
        />

        <Info
          label="Availability"
          value={volunteer.availability}
        />

      </div>

    </div>
  );
}

interface InfoProps {
  label: string;
  value: string;
}

function Info({
  label,
  value,
}: InfoProps) {
  return (
    <div className="border rounded-xl p-4">
      <p className="text-gray-500 text-sm">
        {label}
      </p>

      <p className="font-semibold mt-1">
        {value || "--"}
      </p>
    </div>
  );
}