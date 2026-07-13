import { useState } from "react";
import type { MedicalCamp } from "../../data/medicalCamps";

interface MedicalCampFormProps {
  onSave: (camp: MedicalCamp) => void;
}

export default function MedicalCampForm({
  onSave,
}: MedicalCampFormProps) {
  const [camp, setCamp] = useState({
    campName: "",
    date: "",
    location: "",
    doctor: "",
    residents: "",
    status: "Upcoming",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setCamp({
      ...camp,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSave({
      id: "CAMP" + Date.now(),
      campName: camp.campName,
      date: camp.date,
      location: camp.location,
      doctor: camp.doctor,
      residents: Number(camp.residents),
      status: camp.status,
    });

    setCamp({
      campName: "",
      date: "",
      location: "",
      doctor: "",
      residents: "",
      status: "Upcoming",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <input
        name="campName"
        placeholder="Camp Name"
        value={camp.campName}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
        required
      />

      <input
        type="date"
        name="date"
        value={camp.date}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
        required
      />

      <input
        name="location"
        placeholder="Location"
        value={camp.location}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
        required
      />

      <input
        name="doctor"
        placeholder="Doctor Name"
        value={camp.doctor}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />

      <input
        type="number"
        name="residents"
        placeholder="Residents Count"
        value={camp.residents}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />

      <select
        name="status"
        value={camp.status}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      >
        <option>Upcoming</option>
        <option>Completed</option>
        <option>Cancelled</option>
      </select>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >
        Save Medical Camp
      </button>
    </form>
  );
}