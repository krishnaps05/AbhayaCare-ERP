import { useEffect, useState } from "react";

import type { MedicalCamp } from "../../data/medicalCamps";
import type { Doctor } from "../../data/doctors";

interface MedicalCampFormProps {
  camp?: MedicalCamp;
  onSave: (camp: MedicalCamp) => void;
}

export default function MedicalCampForm({
  camp,
  onSave,
}: MedicalCampFormProps) {
  const doctors: Doctor[] = JSON.parse(
    localStorage.getItem("doctors") || "[]"
  );

  const [form, setForm] = useState({
    title: "",
    date: "",
    time: "",
    venue: "",
    doctorId: "",
    status: "Upcoming" as
      | "Upcoming"
      | "Ongoing"
      | "Completed",
    notes: "",
  });

  useEffect(() => {
    if (camp) {
      setForm({
        title: camp.title,
        date: camp.date,
        time: camp.time,
        venue: camp.venue,
        doctorId: camp.doctorId,
        status: camp.status,
        notes: camp.notes,
      });
    }
  }, [camp]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    onSave({
      id: camp?.id ?? "MC" + Date.now(),
      ...form,
    });

    if (!camp) {
      setForm({
        title: "",
        date: "",
        time: "",
        venue: "",
        doctorId: "",
        status: "Upcoming",
        notes: "",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block font-medium mb-2">
          Camp Title
        </label>

        <input
          className="w-full border rounded-lg p-3"
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
          required
        />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="block mb-2">
            Date
          </label>

          <input
            type="date"
            className="w-full border rounded-lg p-3"
            value={form.date}
            onChange={(e) =>
              setForm({
                ...form,
                date: e.target.value,
              })
            }
            required
          />
        </div>

        <div>
          <label className="block mb-2">
            Time
          </label>

          <input
            type="time"
            className="w-full border rounded-lg p-3"
            value={form.time}
            onChange={(e) =>
              setForm({
                ...form,
                time: e.target.value,
              })
            }
            required
          />
        </div>
      </div>

      <div>
        <label className="block mb-2">
          Venue
        </label>

        <input
          className="w-full border rounded-lg p-3"
          value={form.venue}
          onChange={(e) =>
            setForm({
              ...form,
              venue: e.target.value,
            })
          }
          required
        />
      </div>

      <div>
        <label className="block mb-2">
          Doctor
        </label>

        <select
          className="w-full border rounded-lg p-3"
          value={form.doctorId}
          onChange={(e) =>
            setForm({
              ...form,
              doctorId: e.target.value,
            })
          }
          required
        >
          <option value="">
            Select Doctor
          </option>

          {doctors.map((doctor) => (
            <option
              key={doctor.id}
              value={doctor.id}
            >
              {doctor.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block mb-2">
          Status
        </label>

        <select
          className="w-full border rounded-lg p-3"
          value={form.status}
          onChange={(e) =>
            setForm({
              ...form,
              status: e.target.value as
                | "Upcoming"
                | "Ongoing"
                | "Completed",
            })
          }
        >
          <option>Upcoming</option>
          <option>Ongoing</option>
          <option>Completed</option>
        </select>
      </div>

      <div>
        <label className="block mb-2">
          Notes
        </label>

        <textarea
          rows={4}
          className="w-full border rounded-lg p-3"
          value={form.notes}
          onChange={(e) =>
            setForm({
              ...form,
              notes: e.target.value,
            })
          }
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >
        {camp ? "Update Medical Camp" : "Save Medical Camp"}
      </button>
    </form>
  );
}