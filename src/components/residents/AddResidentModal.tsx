import ResidentForm from "./ResidentForm";
import type { Resident } from "../../data/residents";

interface AddResidentModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (resident: Resident) => void;
}

export default function AddResidentModal({
  open,
  onClose,
  onSave,
}: AddResidentModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl shadow-2xl w-[900px] max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">

          <h2 className="text-2xl font-bold">
            Add New Resident
          </h2>

          <button
            onClick={onClose}
            className="text-3xl font-bold hover:text-red-600"
          >
            ×
          </button>

        </div>

        {/* Form */}
        <div className="p-6">

          <ResidentForm
            onSave={(resident) => {
              onSave(resident);
              onClose();
            }}
          />

        </div>

      </div>

    </div>
  );
}