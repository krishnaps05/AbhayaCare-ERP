import { useEffect, useState } from "react";
import type { Doctor } from "../../data/doctors";

interface DoctorFormProps {
  doctor?: Doctor;
  onSave: (doctor: Doctor) => void;
}

export default function DoctorForm({
  doctor,
  onSave,
}: DoctorFormProps) {
  const [form, setForm] = useState({
    name: "",
    specialization: "",
    phone: "",
    email: "",
  });

  useEffect(() => {
    if (doctor) {
      setForm({
        name: doctor.name,
        specialization: doctor.specialization,
        phone: doctor.phone,
        email: doctor.email,
      });
    }
  }, [doctor]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newDoctor: Doctor = {
      id: doctor?.id ?? "DOC" + Date.now(),
      name: form.name,
      gender: "",
      age: "",
      qualification: "",
      specialization: form.specialization,
      hospital: "",
      experience: "",
      phone: form.phone,
      email: form.email,
      address: "",
      status: "Active",
      notes: "",
    };

    onSave(newDoctor);

    if (!doctor) {
      setForm({
        name: "",
        specialization: "",
        phone: "",
        email: "",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div>
        <label className="block font-semibold mb-2">
          Doctor Name
        </label>

        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter doctor's name"
          className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label className="block font-semibold mb-2">
          Specialization
        </label>

        <input
          type="text"
          name="specialization"
          value={form.specialization}
          onChange={handleChange}
          placeholder="General Physician / Cardiologist..."
          className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="block font-semibold mb-2">
            Phone Number
          </label>

          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="9876543210"
            className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="doctor@email.com"
            className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold"
        >
          {doctor ? "Update Doctor" : "Save Doctor"}
        </button>
      </div>
    </form>
  );
}