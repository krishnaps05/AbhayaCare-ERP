import { useState } from "react";
import type { Doctor } from "../../data/doctors";

interface DoctorFormProps {
  onSave: (doctor: Doctor) => void;
}

export default function DoctorForm({
  onSave,
}: DoctorFormProps) {
  const [doctor, setDoctor] = useState({
    name: "",
    specialization: "",
    phone: "",
    email: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setDoctor({
      ...doctor,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newDoctor: Doctor = {
      id: "DOC" + Date.now(),
      ...doctor,
    };

    onSave(newDoctor);

    setDoctor({
      name: "",
      specialization: "",
      phone: "",
      email: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <div>
        <label className="block font-medium mb-2">
          Doctor Name
        </label>

        <input
          type="text"
          name="name"
          value={doctor.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />
      </div>

      <div>
        <label className="block font-medium mb-2">
          Specialization
        </label>

        <input
          type="text"
          name="specialization"
          value={doctor.specialization}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />
      </div>

      <div>
        <label className="block font-medium mb-2">
          Phone
        </label>

        <input
          type="text"
          name="phone"
          value={doctor.phone}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">
          Email
        </label>

        <input
          type="email"
          name="email"
          value={doctor.email}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >
        Save Doctor
      </button>
    </form>
  );
}