import MedicalCampForm from "./MedicalCampForm";
import type { MedicalCamp } from "../../data/medicalCamps";

interface AddMedicalCampModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (camp: MedicalCamp) => void;
  camp?: MedicalCamp;
}

export default function AddMedicalCampModal({
  open,
  onClose,
  onSave,
  camp,
}: AddMedicalCampModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-start overflow-y-auto p-6 z-50">

      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto my-8">

        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white z-10">

          <h2 className="text-2xl font-bold">
            {camp ? "Edit Medical Camp" : "Add Medical Camp"}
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

          <MedicalCampForm
            camp={camp}
            onSave={(data) => {
              onSave(data);
              onClose();
            }}
          />

        </div>

      </div>

    </div>
  );
}