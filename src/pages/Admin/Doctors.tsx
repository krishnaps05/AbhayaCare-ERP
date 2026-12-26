import { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { Doctor } from "../../data/doctors";
import { doctors as initialDoctors } from "../../data/doctors";
import AddDoctorModal from "../../components/doctors/AddDoctorModal";

export default function Doctors() {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [editingDoctor, setEditingDoctor] =
    useState<Doctor | undefined>(undefined);

  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = localStorage.getItem("doctors");

    if (saved) {
      return JSON.parse(saved);
    }

    return initialDoctors;
  });

  useEffect(() => {
    localStorage.setItem("doctors", JSON.stringify(doctors));
  }, [doctors]);

  const handleSaveDoctor = (doctor: Doctor) => {
    if (editingDoctor) {
      setDoctors((prev) =>
        prev.map((d) =>
          d.id === doctor.id ? doctor : d
        )
      );
    } else {
      setDoctors((prev) => [...prev, doctor]);
    }

    setEditingDoctor(undefined);
  };

  const handleDeleteDoctor = (id: string) => {
    if (!window.confirm("Delete this doctor?")) return;

    setDoctors((prev) =>
      prev.filter((d) => d.id !== id)
    );
  };

  const handleEditDoctor = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setOpen(true);
  };

  const filteredDoctors = useMemo(() => {
    return doctors.filter(
      (doctor) =>
        doctor.name.toLowerCase().includes(search.toLowerCase()) ||
        doctor.specialization
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        doctor.phone.includes(search)
    );
  }, [doctors, search]);

  return (
    <div className="space-y-8">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold">
            Doctors Management
          </h1>

          <p className="text-gray-500">
            Manage all doctors
          </p>

        </div>

        <button
          onClick={() => {
            setEditingDoctor(undefined);
            setOpen(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          + Add Doctor
        </button>

      </div>

      <input
        type="text"
        placeholder="Search Doctor..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-xl p-3"
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredDoctors.length === 0 ? (

          <div className="col-span-full bg-white rounded-xl shadow p-10 text-center text-gray-500">
            No Doctors Found
          </div>

        ) : (

          filteredDoctors.map((doctor) => (

            <div
              key={doctor.id}
              className="bg-white rounded-2xl shadow-lg p-6"
            >

              <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold mb-4">
                {doctor.name.charAt(0).toUpperCase()}
              </div>

              <h2 className="text-xl font-bold">
                {doctor.name}
              </h2>

              <p className="text-blue-600">
                {doctor.specialization}
              </p>

              <div className="mt-5 space-y-2">

                <p><b>ID:</b> {doctor.id}</p>

                <p><b>Phone:</b> {doctor.phone}</p>

                <p><b>Email:</b> {doctor.email}</p>

              </div>

              <div className="flex gap-2 mt-6">

                <button
                  onClick={() => navigate(`/doctors/${doctor.id}`)}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  View
                </button>

                <button
                  onClick={() => handleEditDoctor(doctor)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDeleteDoctor(doctor.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

      <AddDoctorModal
        open={open}
        doctor={editingDoctor}
        onClose={() => {
          setOpen(false);
          setEditingDoctor(undefined);
        }}
        onSave={handleSaveDoctor}
      />

    </div>
  );
}