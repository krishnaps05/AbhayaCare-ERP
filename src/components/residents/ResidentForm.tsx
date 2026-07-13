import { useState } from "react";
import type { Resident } from "../../data/residents";

interface ResidentFormProps {
  onSave: (resident: Resident) => void;
}

export default function ResidentForm({ onSave }: ResidentFormProps) {
  const [resident, setResident] = useState({
    name: "",
    age: "",
    gender: "",
    bloodGroup: "",
    phone: "",
    address: "",
    emergencyContact: "",
    medicalCondition: "",
    medicines: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setResident({
      ...resident,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newResident: Resident = {
      id: "ABK" + Date.now(),
      name: resident.name,
      age: Number(resident.age),
      gender: resident.gender,
      bloodGroup: resident.bloodGroup,
      phone: resident.phone,
      address: resident.address,
      emergencyContact: resident.emergencyContact,
      medicalCondition: resident.medicalCondition,
      medicines: resident.medicines,
      qrCode: "",
    };

    onSave(newResident);

    setResident({
      name: "",
      age: "",
      gender: "",
      bloodGroup: "",
      phone: "",
      address: "",
      emergencyContact: "",
      medicalCondition: "",
      medicines: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-2 space-y-6"
    >
      <h2 className="text-2xl font-bold text-gray-800">
        Add New Resident
      </h2>

      <div className="grid md:grid-cols-2 gap-5">

        <div>
          <label className="block mb-2 font-medium">
            Full Name
          </label>
          <input
            name="name"
            value={resident.name}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Age
          </label>
          <input
            type="number"
            name="age"
            value={resident.age}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Gender
          </label>
          <select
            name="gender"
            value={resident.gender}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          >
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Blood Group
          </label>
          <input
            name="bloodGroup"
            value={resident.bloodGroup}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Phone
          </label>
          <input
            name="phone"
            value={resident.phone}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Emergency Contact
          </label>
          <input
            name="emergencyContact"
            value={resident.emergencyContact}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />
        </div>

      </div>

      <div>
        <label className="block mb-2 font-medium">
          Address
        </label>
        <textarea
          rows={3}
          name="address"
          value={resident.address}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Medical Condition
        </label>
        <textarea
          rows={3}
          name="medicalCondition"
          value={resident.medicalCondition}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Current Medicines
        </label>
        <textarea
          rows={3}
          name="medicines"
          value={resident.medicines}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >
        Save Resident
      </button>
    </form>
  );
}