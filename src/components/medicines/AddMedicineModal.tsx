import { useEffect, useState } from "react";
import type { Medicine } from "../../data/medicines";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (medicine: Medicine) => void;
  medicine?: Medicine;
}

export default function AddMedicineModal({
  open,
  onClose,
  onSave,
  medicine,
}: Props) {

  const [form, setForm] = useState<Medicine>({
    id: "",
    name: "",
    category: "",
    stock: 0,
    unit: "",
    expiryDate: "",
    manufacturer: "",
    description: "",
  });

  useEffect(() => {

    if (medicine) {

      setForm(medicine);

    } else {

      setForm({
        id: "MED" + Date.now(),
        name: "",
        category: "",
        stock: 0,
        unit: "",
        expiryDate: "",
        manufacturer: "",
        description: "",
      });

    }

  }, [medicine, open]);

  function change(
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLSelectElement |
      HTMLTextAreaElement
    >
  ) {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "stock"
          ? Number(value)
          : value,
    }));

  }

  function submit(e: React.FormEvent) {

    e.preventDefault();

    onSave(form);

    onClose();

  }

  if (!open) return null;

  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl w-[700px] p-8 shadow-xl">

        <h2 className="text-2xl font-bold mb-6">

          {medicine ? "Edit Medicine" : "Add Medicine"}

        </h2>

        <form
          onSubmit={submit}
          className="grid grid-cols-2 gap-5"
        >

          <input
            name="name"
            value={form.name}
            onChange={change}
            placeholder="Medicine Name"
            className="border rounded-lg p-3"
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={change}
            className="border rounded-lg p-3"
            required
          >

            <option value="">Category</option>

            <option>Tablet</option>

            <option>Capsule</option>

            <option>Syrup</option>

            <option>Injection</option>

            <option>Powder</option>

            <option>Ointment</option>

          </select>

          <input
            type="number"
            name="stock"
            value={form.stock}
            onChange={change}
            placeholder="Stock"
            className="border rounded-lg p-3"
            required
          />

          <input
            name="unit"
            value={form.unit}
            onChange={change}
            placeholder="Unit"
            className="border rounded-lg p-3"
            required
          />i thin

          <input
            type="date"
            name="expiryDate"
            value={form.expiryDate}
            onChange={change}
            className="border rounded-lg p-3"
            required
          />

          <input
            name="manufacturer"
            value={form.manufacturer}
            onChange={change}
            placeholder="Manufacturer"
            className="border rounded-lg p-3"
            required
          />

          <textarea
            name="description"
            value={form.description}
            onChange={change}
            placeholder="Description"
            className="border rounded-lg p-3 col-span-2"
            rows={4}
          />

          <div className="col-span-2 flex justify-end gap-3 mt-4">

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-400 text-white px-6 py-3 rounded-xl"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
            >
              Save Medicine
            </button>

          </div>

        </form>

      </div>

    </div>

  );

}