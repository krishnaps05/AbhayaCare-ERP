import { useState } from "react";
import type { DailyCare } from "../../data/dailyCare";

interface Props {
  residentId: string;
  onSave: (record: DailyCare) => void;
}

export default function DailyCareForm({
  residentId,
  onSave,
}: Props) {
  const [form, setForm] = useState({
    bp: "",
    sugar: "",
    temperature: "",
    pulse: "",
    weight: "",
    medicineGiven: false,
    foodTaken: false,
    waterIntake: "",
    condition: "",
    notes: "",
  });

  function change(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value, type } = e.target;

    setForm({
      ...form,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value,
    });
  }

  function save(e: React.FormEvent) {
    e.preventDefault();

    const record: DailyCare = {
      id: "DC" + Date.now(),
      residentId,
      date: new Date().toLocaleDateString(),
      ...form,
    };

    onSave(record);

    setForm({
      bp: "",
      sugar: "",
      temperature: "",
      pulse: "",
      weight: "",
      medicineGiven: false,
      foodTaken: false,
      waterIntake: "",
      condition: "",
      notes: "",
    });
  }

  return (
    <form
      onSubmit={save}
      className="bg-white rounded-2xl shadow-lg p-6 space-y-5"
    >
      <h2 className="text-2xl font-bold">
        Daily Care Record
      </h2>

      <input
        name="bp"
        value={form.bp}
        onChange={change}
        placeholder="Blood Pressure"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="sugar"
        value={form.sugar}
        onChange={change}
        placeholder="Sugar Level"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="temperature"
        value={form.temperature}
        onChange={change}
        placeholder="Temperature"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="pulse"
        value={form.pulse}
        onChange={change}
        placeholder="Pulse"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="weight"
        value={form.weight}
        onChange={change}
        placeholder="Weight"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="waterIntake"
        value={form.waterIntake}
        onChange={change}
        placeholder="Water Intake"
        className="w-full border rounded-lg p-3"
      />

      <select
        name="condition"
        value={form.condition}
        onChange={change}
        className="w-full border rounded-lg p-3"
      >
        <option value="">Select Condition</option>
        <option>Good</option>
        <option>Fair</option>
        <option>Poor</option>
      </select>

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          name="medicineGiven"
          checked={form.medicineGiven}
          onChange={change}
        />
        Medicine Given
      </label>

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          name="foodTaken"
          checked={form.foodTaken}
          onChange={change}
        />
        Food Taken
      </label>

      <textarea
        name="notes"
        value={form.notes}
        onChange={change}
        rows={4}
        placeholder="Notes"
        className="w-full border rounded-lg p-3"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
      >
        Save Daily Care
      </button>
    </form>
  );
}