import { useParams, Link } from "react-router-dom";
import { residents } from "../../data/residents";

export default function ResidentProfile() {
  const { id } = useParams();

  const resident = residents.find((r) => r.id === id);

  if (!resident) {
    return (
      <div className="p-10">
        <h1 className="text-3xl font-bold text-red-600">
          Resident Not Found
        </h1>

        <Link
          to="/residents"
          className="mt-5 inline-block bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Back to Residents
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold">
            Resident Profile
          </h1>

          <p className="text-gray-500">
            Complete Resident Information
          </p>
        </div>

        <Link
          to="/residents"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          ← Back
        </Link>

      </div>

      {/* Profile Card */}

      <div className="bg-white rounded-2xl shadow-lg p-8">

        <div className="flex gap-8">

          {/* Avatar */}

          <div className="w-36 h-36 rounded-full bg-blue-600 text-white flex items-center justify-center text-6xl font-bold">

            {resident.name.charAt(0).toUpperCase()}

          </div>

          {/* Basic Details */}

          <div className="flex-1">

            <h2 className="text-3xl font-bold">
              {resident.name}
            </h2>

            <p className="text-gray-500 mt-2">
              Resident ID : {resident.id}
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">

              <Info title="Age" value={resident.age} />

              <Info title="Gender" value={resident.gender} />

              <Info
                title="Blood Group"
                value={resident.bloodGroup}
              />

              <Info
                title="Phone"
                value={resident.phone}
              />

              <Info
                title="Emergency Contact"
                value={resident.emergencyContact}
              />

              <Info
                title="Medical Condition"
                value={resident.medicalCondition}
              />

              <Info
                title="Current Medicines"
                value={resident.medicines}
              />

              <Info
                title="Address"
                value={resident.address}
              />

            </div>

          </div>

        </div>

      </div>

      {/* QR Placeholder */}

      <div className="bg-white rounded-2xl shadow-lg p-8">

        <h2 className="text-2xl font-bold mb-5">
          Resident QR Code
        </h2>

        <div className="border-2 border-dashed border-gray-300 rounded-xl h-48 flex items-center justify-center">

          QR Code will be generated here

        </div>

      </div>

      {/* Buttons */}

      <div className="flex gap-4">

        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg">

          Download PDF

        </button>

        <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg">

          Edit Resident

        </button>

      </div>

    </div>
  );
}

interface InfoProps {
  title: string;
  value: string | number;
}

function Info({ title, value }: InfoProps) {
  return (
    <div className="border rounded-xl p-4">

      <p className="text-gray-500 text-sm">

        {title}

      </p>

      <p className="font-semibold text-lg mt-2">

        {value || "--"}

      </p>

    </div>
  );
}