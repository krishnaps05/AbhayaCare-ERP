import { useState } from "react";
import type { Volunteer } from "../../data/volunteers";

interface VolunteerFormProps {
  onSave: (volunteer: Volunteer) => void;
  initialData?: Volunteer;
}

export default function VolunteerForm({
  onSave,
  initialData,
}: VolunteerFormProps) {

  const [volunteer, setVolunteer] = useState({
    name: initialData?.name ?? "",
    phone: initialData?.phone ?? "",
    email: initialData?.email ?? "",
    duty: initialData?.duty ?? "",
    availability: initialData?.availability ?? "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setVolunteer({
      ...volunteer,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newVolunteer: Volunteer = {
      id: initialData?.id ?? "VOL" + Date.now(),
      ...volunteer,
    };

    onSave(newVolunteer);

    if (!initialData) {
      setVolunteer({
        name: "",
        phone: "",
        email: "",
        duty: "",
        availability: "",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <div>
        <label className="block mb-2 font-medium">
          Volunteer Name
        </label>

        <input
          name="name"
          value={volunteer.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Phone
        </label>

        <input
          name="phone"
          value={volunteer.phone}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Email
        </label>

        <input
          name="email"
          value={volunteer.email}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Duty
        </label>

        <input
          name="duty"
          value={volunteer.duty}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Availability
        </label>

        <input
          name="availability"
          value={volunteer.availability}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >
        {initialData ? "Update Volunteer" : "Save Volunteer"}
      </button>

    </form>
  );
}