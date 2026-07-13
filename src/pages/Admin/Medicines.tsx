import { useState, useEffect, useMemo } from "react";

import type { Medicine } from "../../data/medicines";
import { medicines as initialMedicines } from "../../data/medicines";

import AddMedicineModal from "../../components/medicines/AddMedicineModal";

export default function Medicines() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [medicines, setMedicines] = useState<Medicine[]>(() => {
    const saved = localStorage.getItem("medicines");

    if (saved) {
      return JSON.parse(saved);
    }

    return initialMedicines;
  });

  useEffect(() => {
    localStorage.setItem(
      "medicines",
      JSON.stringify(medicines)
    );
  }, [medicines]);

  const handleSaveMedicine = (medicine: Medicine) => {
    setMedicines((prev) => [...prev, medicine]);
  };

  const handleDeleteMedicine = (id: string) => {
    if (!window.confirm("Delete this medicine?")) return;

    setMedicines((prev) =>
      prev.filter((m) => m.id !== id)
    );
  };

  const filteredMedicines = useMemo(() => {
    return medicines.filter(
      (medicine) =>
        medicine.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        medicine.category
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        medicine.supplier
          .toLowerCase()
          .includes(search.toLowerCase())
    );
  }, [search, medicines]);

  return (
    <div className="space-y-8">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold">
            Medicines Management
          </h1>

          <p className="text-gray-500">
            Manage medicine inventory
          </p>

        </div>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          + Add Medicine
        </button>

      </div>

      <input
        type="text"
        placeholder="Search Medicines..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-xl p-3"
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredMedicines.length === 0 ? (

          <div className="col-span-full bg-white rounded-xl shadow p-10 text-center text-gray-500">

            No Medicines Found

          </div>

        ) : (

          filteredMedicines.map((medicine) => (

            <div
              key={medicine.id}
              className="bg-white rounded-2xl shadow-lg p-6"
            >

              <h2 className="text-xl font-bold">
                {medicine.name}
              </h2>

              <p className="text-blue-600 mt-1">
                {medicine.category}
              </p>

              <div className="mt-5 space-y-2">

                <p>
                  <b>ID:</b> {medicine.id}
                </p>

                <p>
                  <b>Quantity:</b>{" "}
                  <span
                    className={
                      medicine.quantity < 20
                        ? "text-red-600 font-bold"
                        : "text-green-600 font-bold"
                    }
                  >
                    {medicine.quantity}
                  </span>
                </p>

                <p>
                  <b>Expiry:</b> {medicine.expiryDate}
                </p>

                <p>
                  <b>Supplier:</b> {medicine.supplier}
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
                  onClick={() =>
                    handleDeleteMedicine(medicine.id)
                  }
                  className="bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

      <AddMedicineModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleSaveMedicine}
      />

    </div>
  );
}