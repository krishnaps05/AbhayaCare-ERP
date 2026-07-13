import { useEffect, useMemo, useState } from "react";

import SearchBar from "../../components/SearchBar";
import ResidentTable from "../../components/residents/ResidentTable";
import AddResidentModal from "../../components/residents/AddResidentModal";

import {
  residents as initialResidents,
  type Resident,
} from "../../data/residents";

export default function Residents() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [residents, setResidents] = useState<Resident[]>(() => {
    const saved = localStorage.getItem("residents");

    if (saved) {
      return JSON.parse(saved);
    }

    return initialResidents;
  });

  useEffect(() => {
    localStorage.setItem("residents", JSON.stringify(residents));
  }, [residents]);

  const handleSaveResident = (resident: Resident) => {
    setResidents((prev) => [...prev, resident]);
  };

  const handleDeleteResident = (id: string) => {
    if (!window.confirm("Delete this resident?")) return;

    setResidents((prev) =>
      prev.filter((r) => r.id !== id)
    );
  };

  const filteredResidents = useMemo(() => {
    return residents.filter((r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.phone.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, residents]);

  return (
    <div className="space-y-8">

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold">
            Residents Management
          </h1>

          <p className="text-gray-500">
            Manage all residents of Abhaya Kendram
          </p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          + Add Resident
        </button>

      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      <ResidentTable
        residents={filteredResidents}
        onDelete={handleDeleteResident}
      />

      <AddResidentModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleSaveResident}
      />

    </div>
  );
}