import { useEffect, useMemo, useState } from "react";

import AddMedicineModal from "../../components/medicines/AddMedicineModal";

import {
  medicines as initialMedicines,
  type Medicine,
} from "../../data/medicines";

export default function Medicines() {

  const [open, setOpen] = useState(false);

  const [search, setSearch] = useState("");

  const [editingMedicine, setEditingMedicine] =
    useState<Medicine | undefined>();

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

  function saveMedicine(medicine: Medicine) {

    if (editingMedicine) {

      setMedicines((prev) =>
        prev.map((m) =>
          m.id === medicine.id ? medicine : m
        )
      );

    } else {

      setMedicines((prev) => [
        ...prev,
        medicine,
      ]);

    }

    setEditingMedicine(undefined);

  }

  function deleteMedicine(id: string) {

    if (!window.confirm("Delete this medicine?"))
      return;

    setMedicines((prev) =>
      prev.filter((m) => m.id !== id)
    );

  }

  function editMedicine(medicine: Medicine) {

    setEditingMedicine(medicine);

    setOpen(true);

  }

  function increaseStock(id: string) {

    setMedicines((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              stock: m.stock + 10,
            }
          : m
      )
    );

  }

  function decreaseStock(id: string) {

    setMedicines((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              stock:
                m.stock > 0
                  ? m.stock - 10
                  : 0,
            }
          : m
      )
    );

  }

  const filteredMedicines = useMemo(() => {

    return medicines.filter(
      (medicine) =>
        medicine.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        medicine.category
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        medicine.manufacturer
          .toLowerCase()
          .includes(search.toLowerCase())
    );

  }, [search, medicines]);

  const totalMedicines = medicines.length;

  const totalStock = medicines.reduce(
    (sum, medicine) => sum + medicine.stock,
    0
  );

  const lowStock = medicines.filter(
    (medicine) => medicine.stock <= 20
  ).length;

  const expiringSoon = medicines.filter((medicine) => {

    const today = new Date();

    const expiry = new Date(
      medicine.expiryDate
    );

    const diff =
      expiry.getTime() - today.getTime();

    const days =
      diff / (1000 * 60 * 60 * 24);

    return days <= 90;

  }).length;

  return (

    <div className="space-y-8">

      {/* Header */}

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold">

            Medicine Inventory

          </h1>

          <p className="text-gray-500">

            Manage all medicines

          </p>

        </div>

        <button
          onClick={() => {

            setEditingMedicine(undefined);

            setOpen(true);

          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >

          + Add Medicine

        </button>

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-4 gap-5">

        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">

            Total Medicines

          </p>

          <h2 className="text-3xl font-bold">

            {totalMedicines}

          </h2>

        </div>

        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">

            Total Stock

          </p>

          <h2 className="text-3xl font-bold">

            {totalStock}

          </h2>

        </div>

        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-yellow-600">

            Low Stock

          </p>

          <h2 className="text-3xl font-bold">

            {lowStock}

          </h2>

        </div>

        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-red-600">

            Expiring Soon

          </p>

          <h2 className="text-3xl font-bold">

            {expiringSoon}

          </h2>

        </div>

      </div>

      {/* Search */}

      <input
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        placeholder="Search medicines..."
        className="w-full border rounded-xl p-3"
      />
            {/* Medicine Table */}

      <div className="overflow-x-auto bg-white rounded-2xl shadow">

        <table className="w-full">

          <thead className="bg-blue-700 text-white">

            <tr>

              <th className="p-4 text-left">
                ID
              </th>

              <th className="p-4 text-left">
                Medicine
              </th>

              <th className="p-4 text-left">
                Category
              </th>

              <th className="p-4 text-center">
                Stock
              </th>

              <th className="p-4 text-left">
                Unit
              </th>

              <th className="p-4 text-left">
                Expiry
              </th>

              <th className="p-4 text-left">
                Manufacturer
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

            {filteredMedicines.length === 0 ? (

              <tr>

                <td
                  colSpan={9}
                  className="text-center py-10 text-gray-500"
                >

                  No Medicines Found

                </td>

              </tr>

            ) : (

              filteredMedicines.map((medicine) => {

                const expiryDate = new Date(
                  medicine.expiryDate
                );

                const today = new Date();

                const diff =
                  expiryDate.getTime() -
                  today.getTime();

                const days =
                  diff /
                  (1000 * 60 * 60 * 24);

                return (

                  <tr
                    key={medicine.id}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-4">

                      {medicine.id}

                    </td>

                    <td className="p-4 font-semibold">

                      {medicine.name}

                    </td>

                    <td className="p-4">

                      {medicine.category}

                    </td>

                    <td className="text-center">

                      {medicine.stock}

                    </td>

                    <td className="p-4">

                      {medicine.unit}

                    </td>

                    <td className="p-4">

                      {medicine.expiryDate}

                    </td>

                    <td className="p-4">

                      {medicine.manufacturer}

                    </td>

                    <td className="text-center">

                      {medicine.stock <= 20 ? (

                        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">

                          Low Stock

                        </span>

                      ) : days <= 90 ? (

                        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">

                          Expiring Soon

                        </span>

                      ) : (

                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">

                          Available

                        </span>

                      )}

                    </td>

                    <td>

                      <div className="flex flex-wrap justify-center gap-2">

                        <button
                          onClick={() =>
                            increaseStock(
                              medicine.id
                            )
                          }
                          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                        >

                          +10

                        </button>

                        <button
                          onClick={() =>
                            decreaseStock(
                              medicine.id
                            )
                          }
                          className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600"
                        >

                          -10

                        </button>

                        <button
                          onClick={() =>
                            editMedicine(
                              medicine
                            )
                          }
                          className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                        >

                          Edit

                        </button>

                        <button
                          onClick={() =>
                            deleteMedicine(
                              medicine.id
                            )
                          }
                          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                        >

                          Delete

                        </button>

                      </div>

                    </td>

                  </tr>

                );

              })

            )}

          </tbody>

        </table>

      </div>
            {/* Add/Edit Medicine Modal */}

      <AddMedicineModal
        open={open}
        medicine={editingMedicine}
        onClose={() => {
          setOpen(false);
          setEditingMedicine(undefined);
        }}
        onSave={saveMedicine}
      />

      {/* Low Stock Alert */}

      {lowStock > 0 && (

        <div className="bg-red-50 border border-red-300 rounded-2xl p-5">

          <h2 className="text-xl font-bold text-red-700">

            ⚠ Low Stock Alert

          </h2>

          <p className="text-gray-700 mt-2">

            {lowStock} medicine
            {lowStock > 1 ? "s are" : " is"} running
            low. Please restock as soon as possible.

          </p>

        </div>

      )}

      {/* Expiry Alert */}

      {expiringSoon > 0 && (

        <div className="bg-yellow-50 border border-yellow-300 rounded-2xl p-5">

          <h2 className="text-xl font-bold text-yellow-700">

            📅 Expiry Alert

          </h2>

          <p className="text-gray-700 mt-2">

            {expiringSoon} medicine
            {expiringSoon > 1 ? "s are" : " is"} expiring
            within the next 90 days.

          </p>

        </div>

      )}

    </div>

  );

}