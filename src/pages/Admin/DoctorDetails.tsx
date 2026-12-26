import { useParams } from "react-router-dom";
import type { Doctor } from "../../data/doctors";

export default function DoctorDetails() {

  const { id } = useParams();

  const doctors: Doctor[] = JSON.parse(
    localStorage.getItem("doctors") || "[]"
  );

  const doctor = doctors.find(
    (d) => d.id === id
  );

  if (!doctor) {

    return (
      <div className="bg-white rounded-2xl shadow-md p-8 text-center">

        <h2 className="text-2xl font-bold text-red-600">
          Doctor Not Found
        </h2>

        <p className="text-gray-500 mt-2">
          No doctor exists with this ID.
        </p>

      </div>
    );

  }

  return (

    <div className="bg-white rounded-2xl shadow-md p-8">

      <div className="flex items-center gap-6 mb-8">

        <div className="w-24 h-24 rounded-full bg-green-600 text-white flex items-center justify-center text-4xl font-bold">
          {doctor.name.charAt(0).toUpperCase()}
        </div>

        <div>

          <h1 className="text-3xl font-bold">
            {doctor.name}
          </h1>

          <p className="text-gray-500">
            Doctor ID : {doctor.id}
          </p>

        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <Info label="Gender" value={doctor.gender} />

        <Info label="Age" value={doctor.age} />

        <Info label="Qualification" value={doctor.qualification} />

        <Info label="Specialization" value={doctor.specialization} />

        <Info label="Hospital / Clinic" value={doctor.hospital} />

        <Info label="Experience" value={doctor.experience + " Years"} />

        <Info label="Phone" value={doctor.phone} />

        <Info label="Email" value={doctor.email} />

        <Info label="Status" value={doctor.status} />

        <Info label="Address" value={doctor.address} />

      </div>

      <div className="mt-6">

        <Info label="Notes" value={doctor.notes} />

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