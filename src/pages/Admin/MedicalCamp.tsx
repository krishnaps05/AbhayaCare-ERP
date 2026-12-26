import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import type { MedicalCamp } from "../../data/medicalCamps";
import { medicalCamps as initialMedicalCamps } from "../../data/medicalCamps";
import type { Doctor } from "../../data/doctors";

import AddMedicalCampModal from "../../components/medicalCamp/AddMedicalCampModal";

export default function MedicalCamp() {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [editingCamp, setEditingCamp] =
    useState<MedicalCamp | undefined>();

  const [medicalCamps, setMedicalCamps] =
    useState<MedicalCamp[]>(() => {
      const saved =
        localStorage.getItem("medicalCamps");

      return saved
        ? JSON.parse(saved)
        : initialMedicalCamps;
    });

  useEffect(() => {
    localStorage.setItem(
      "medicalCamps",
      JSON.stringify(medicalCamps)
    );
  }, [medicalCamps]);

  const doctors: Doctor[] = JSON.parse(
    localStorage.getItem("doctors") || "[]"
  );

  function getDoctorName(id: string) {
    return (
      doctors.find(
        (doctor) => doctor.id === id
      )?.name || "Not Assigned"
    );
  }

  function handleSaveCamp(camp: MedicalCamp) {
    if (editingCamp) {
      setMedicalCamps((prev) =>
        prev.map((c) =>
          c.id === camp.id ? camp : c
        )
      );
    } else {
      setMedicalCamps((prev) => [
        ...prev,
        camp,
      ]);
    }

    setEditingCamp(undefined);
    setOpen(false);
  }

  function handleDeleteCamp(id: string) {
    if (
      !window.confirm(
        "Delete this Medical Camp?"
      )
    )
      return;

    setMedicalCamps((prev) =>
      prev.filter((c) => c.id !== id)
    );
  }

  function handleEditCamp(
    camp: MedicalCamp
  ) {
    setEditingCamp(camp);
    setOpen(true);
  }

  const filteredCamps = useMemo(() => {
    return medicalCamps.filter((camp) => {
      return (
        camp.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        camp.venue
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        getDoctorName(camp.doctorId)
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    });
  }, [medicalCamps, search]);

  return (
    <div className="space-y-8">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold">
            Medical Camp Management
          </h1>

          <p className="text-gray-500">
            Create and manage upcoming medical camps
          </p>

        </div>

        {role === "volunteer" && (

          <button
            onClick={() => {
              setEditingCamp(undefined);
              setOpen(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
          >
            + Add Medical Camp
          </button>

        )}

      </div>

      <input
        type="text"
        placeholder="Search Medical Camp..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="w-full border rounded-xl p-3"
      />

      <div className="overflow-x-auto bg-white rounded-2xl shadow">

        <table className="w-full">

          <thead className="bg-blue-700 text-white">

            <tr>

              <th className="p-4 text-left">
                Camp Title
              </th>

              <th className="p-4 text-left">
                Date
              </th>

              <th className="p-4 text-left">
                Time
              </th>

              <th className="p-4 text-left">
                Venue
              </th>

              <th className="p-4 text-left">
                Doctor
              </th>

              <th className="p-4 text-center">
                Status
              </th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredCamps.length === 0 ? (

              <tr>

                <td
                  colSpan={7}
                  className="text-center py-10 text-gray-500"
                >
                  No Medical Camps Available
                </td>

              </tr>

            ) : (

              filteredCamps.map((camp) => (
                                <tr
                  key={camp.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4 font-semibold">
                    {camp.title}
                  </td>

                  <td className="p-4">
                    {camp.date}
                  </td>

                  <td className="p-4">
                    {camp.time}
                  </td>

                  <td className="p-4">
                    {camp.venue}
                  </td>

                  <td className="p-4">
                    {getDoctorName(camp.doctorId)}
                  </td>

                  <td className="text-center">

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        camp.status === "Upcoming"
                          ? "bg-blue-100 text-blue-700"
                          : camp.status === "Ongoing"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {camp.status}
                    </span>

                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() =>
                          navigate(`/medical-camp/${camp.id}`)
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
                      >
                        View
                      </button>

                      {role === "volunteer" && (
                        <>
                          <button
                            onClick={() =>
                              handleEditCamp(camp)
                            }
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              handleDeleteCamp(camp.id)
                            }
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                          >
                            Delete
                          </button>
                        </>
                      )}

                    </div>

                  </td>

                </tr>

              ))
                          )}

          </tbody>

        </table>

      </div>

      <AddMedicalCampModal
        open={open}
        onClose={() => {
          setOpen(false);
          setEditingCamp(undefined);
        }}
        onSave={handleSaveCamp}
        camp={editingCamp}
      />

    </div>
  );
}