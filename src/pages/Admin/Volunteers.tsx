import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import type { Volunteer } from "../../data/volunteers";
import { volunteers as initialVolunteers } from "../../data/volunteers";

import AddVolunteerModal from "../../components/volunteers/AddVolunteerModal";

export default function Volunteers() {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [editingVolunteer, setEditingVolunteer] =
    useState<Volunteer | undefined>(undefined);

  const [volunteers, setVolunteers] = useState<Volunteer[]>(() => {
    const saved = localStorage.getItem("volunteers");

    if (saved) return JSON.parse(saved);

    return initialVolunteers;
  });

  useEffect(() => {
    localStorage.setItem(
      "volunteers",
      JSON.stringify(volunteers)
    );
  }, [volunteers]);

  const handleSaveVolunteer = (
    volunteer: Volunteer
  ) => {
    if (editingVolunteer) {
      setVolunteers((prev) =>
        prev.map((v) =>
          v.id === volunteer.id ? volunteer : v
        )
      );
    } else {
      setVolunteers((prev) => [...prev, volunteer]);
    }

    setEditingVolunteer(undefined);
  };

  const handleDeleteVolunteer = (id: string) => {
    if (!window.confirm("Delete this volunteer?"))
      return;

    setVolunteers((prev) =>
      prev.filter((v) => v.id !== id)
    );
  };

  const handleEditVolunteer = (
    volunteer: Volunteer
  ) => {
    setEditingVolunteer(volunteer);
    setOpen(true);
  };

  const filteredVolunteers = useMemo(() => {
    return volunteers.filter(
      (v) =>
        v.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        v.duty
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        v.phone.includes(search)
    );
  }, [volunteers, search]);

  return (
    <div className="space-y-8">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold">
            Volunteers Management
          </h1>

          <p className="text-gray-500">
            Manage NGO volunteers
          </p>

        </div>

        <button
          onClick={() => {
            setEditingVolunteer(undefined);
            setOpen(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          + Add Volunteer
        </button>

      </div>

      <input
        type="text"
        placeholder="Search Volunteer..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="w-full border rounded-xl p-3"
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredVolunteers.length === 0 ? (

          <div className="col-span-full bg-white rounded-xl shadow p-10 text-center text-gray-500">

            No Volunteers Found

          </div>

        ) : (

          filteredVolunteers.map((volunteer) => (

            <div
              key={volunteer.id}
              className="bg-white rounded-2xl shadow-lg p-6"
            >

              <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold mb-4">

                {volunteer.name.charAt(0).toUpperCase()}

              </div>

              <h2 className="text-xl font-bold">
                {volunteer.name}
              </h2>

              <p className="text-blue-600">
                {volunteer.duty}
              </p>

              <div className="mt-5 space-y-2">

                <p><b>ID:</b> {volunteer.id}</p>

                <p><b>Phone:</b> {volunteer.phone}</p>

                <p><b>Email:</b> {volunteer.email}</p>

                <p>
                  <b>Availability:</b>{" "}
                  {volunteer.availability}
                </p>

              </div>

              <div className="flex gap-2 mt-6">

                <button
                  onClick={() =>
                    navigate(`/volunteers/${volunteer.id}`)
                  }
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  View
                </button>

                <button
                  onClick={() =>
                    handleEditVolunteer(volunteer)
                  }
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDeleteVolunteer(
                      volunteer.id
                    )
                  }
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

      <AddVolunteerModal
        open={open}
        volunteer={editingVolunteer}
        onClose={() => {
          setOpen(false);
          setEditingVolunteer(undefined);
        }}
        onSave={handleSaveVolunteer}
      />

    </div>
  );
}