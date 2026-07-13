import { useState, useEffect, useMemo } from "react";

import type { MedicalCamp } from "../../data/medicalCamps";
import { medicalCamps as initialMedicalCamps } from "../../data/medicalCamps";

import AddMedicalCampModal from "../../components/medicalCamp/AddMedicalCampModal";

export default function MedicalCamp() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [medicalCamps, setMedicalCamps] = useState<MedicalCamp[]>(() => {
    const saved = localStorage.getItem("medicalCamps");

    if (saved) return JSON.parse(saved);

    return initialMedicalCamps;
  });

  useEffect(() => {
    localStorage.setItem(
      "medicalCamps",
      JSON.stringify(medicalCamps)
    );
  }, [medicalCamps]);

  const handleSaveCamp = (camp: MedicalCamp) => {
    setMedicalCamps((prev) => [...prev, camp]);
  };

  const handleDeleteCamp = (id: string) => {
    if (!window.confirm("Delete this medical camp?")) return;

    setMedicalCamps((prev) =>
      prev.filter((camp) => camp.id !== id)
    );
  };

  const filteredCamps = useMemo(() => {
    return medicalCamps.filter(
      (camp) =>
        camp.campName
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        camp.location
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        camp.doctor
          .toLowerCase()
          .includes(search.toLowerCase())
    );
  }, [medicalCamps, search]);

  return (
    <div className="space-y-8">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold">
            Medical Camp Management
          </h1>

          <p className="text-gray-500">
            Schedule and manage medical camps
          </p>

        </div>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          + Add Medical Camp
        </button>

      </div>

      <input
        type="text"
        placeholder="Search Medical Camps..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-xl p-3"
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredCamps.length === 0 ? (

          <div className="col-span-full bg-white rounded-xl shadow p-10 text-center text-gray-500">
            No Medical Camps Found
          </div>

        ) : (

          filteredCamps.map((camp) => (

            <div
              key={camp.id}
              className="bg-white rounded-2xl shadow-lg p-6"
            >

              <h2 className="text-xl font-bold">
                {camp.campName}
              </h2>

              <p className="text-blue-600 mt-2">
                {camp.location}
              </p>

              <div className="mt-5 space-y-2">

                <p><b>ID:</b> {camp.id}</p>

                <p><b>Date:</b> {camp.date}</p>

                <p><b>Doctor:</b> {camp.doctor}</p>

                <p><b>Residents:</b> {camp.residents}</p>

                <p>
                  <b>Status:</b>
                  <span
                    className={`ml-2 px-2 py-1 rounded-full text-white ${
                      camp.status === "Completed"
                        ? "bg-green-600"
                        : camp.status === "Cancelled"
                        ? "bg-red-600"
                        : "bg-orange-500"
                    }`}
                  >
                    {camp.status}
                  </span>
                </p>

              </div>

              <div className="flex gap-2 mt-6">

                <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
                  View
                </button>

                <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg">
                  Edit
                </button>

                <button
                  onClick={() => handleDeleteCamp(camp.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

      <AddMedicalCampModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleSaveCamp}
      />

    </div>
  );
}