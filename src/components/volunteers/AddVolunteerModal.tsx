import VolunteerForm from "./VolunteerForm";
import type { Volunteer } from "../../data/volunteers";

interface AddVolunteerModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (volunteer: Volunteer) => void;
}

export default function AddVolunteerModal({
  open,
  onClose,
  onSave,
}: AddVolunteerModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl shadow-xl w-[700px] p-6">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Add Volunteer
          </h2>

          <button
            onClick={onClose}
            className="text-2xl font-bold"
          >
            ×
          </button>

        </div>

        <VolunteerForm
          onSave={(volunteer) => {
            onSave(volunteer);
            onClose();
          }}
        />

      </div>

    </div>
  );
}