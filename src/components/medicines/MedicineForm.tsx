import { useState } from "react";
import type { Medicine } from "../../data/medicines";

interface MedicineFormProps {
  onSave: (medicine: Medicine) => void;
}

export default function MedicineForm({ onSave }: MedicineFormProps) {
  const [medicine, setMedicine] = useState({
    name: "",
    category: "",
    quantity: "",
    expiryDate: "",
    supplier: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setMedicine({
      ...medicine,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSave({
      id: "MED" + Date.now(),
      name: medicine.name,
      category: medicine.category,
      stock: Number(medicine.quantity),
      unit: "pcs",
      expiryDate: medicine.expiryDate,
      manufacturer: medicine.supplier,
      description: "",
    });

    setMedicine({
      name: "",
      category: "",
      quantity: "",
      expiryDate: "",
      supplier: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <input
        name="name"
        placeholder="Medicine Name"
        value={medicine.name}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
        required
      />

      <input
        name="category"
        placeholder="Category"
        value={medicine.category}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />

      <input
        type="number"
        name="quantity"
        placeholder="Quantity"
        value={medicine.quantity}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />

      <input
        type="date"
        name="expiryDate"
        value={medicine.expiryDate}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />

      <input
        name="supplier"
        placeholder="Supplier"
        value={medicine.supplier}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >
        Save Medicine
      </button>

    </form>
  );
}