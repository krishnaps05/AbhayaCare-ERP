import { useParams, useNavigate } from "react-router-dom";

import type { MedicalCamp } from "../../data/medicalCamps";
import type { Doctor } from "../../data/doctors";

export default function MedicalCampDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const camps: MedicalCamp[] = JSON.parse(
    localStorage.getItem("medicalCamps") || "[]"
  );

  const doctors: Doctor[] = JSON.parse(
    localStorage.getItem("doctors") || "[]"
  );

  const camp = camps.find((c) => c.id === id);

  if (!camp) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold">
          Medical Camp Not Found
        </h1>

        <button
          onClick={() => navigate(-1)}
          className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Back
        </button>
      </div>
    );
  }

  const doctor = doctors.find(
    (d) => d.id === camp.doctorId
  );

  return (
    <div className="space-y-8">

      <div className="flex justify-between items-center">

        <h1 className="text-3xl font-bold">
          Medical Camp Details
        </h1>

        <button
          onClick={() => navigate(-1)}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Back
        </button>

      </div>

      <div className="bg-white rounded-2xl shadow p-6 space-y-5">

        <div>
          <b>Camp Name:</b> {camp.title}
        </div>

        <div>
          <b>Date:</b> {camp.date}
        </div>

        <div>
          <b>Time:</b> {camp.time}
        </div>

        <div>
          <b>Venue:</b> {camp.venue}
        </div>

        <div>
          <b>Status:</b> {camp.status}
        </div>

        <div>
          <b>Doctor:</b>{" "}
          {doctor ? doctor.name : "Not Assigned"}
        </div>

        <div>
          <b>Volunteers:</b>
          <p className="mt-2 text-gray-600">
            No volunteers assigned.
          </p>
        </div>

        <div>
          <b>Residents:</b>
          <p className="mt-2 text-gray-600">
            No residents assigned.
          </p>
        </div>

        <div>
          <b>Notes</b>

          <p className="mt-2 text-gray-700">
            {camp.notes || "No notes available."}
          </p>
        </div>

      </div>

    </div>
  );
}