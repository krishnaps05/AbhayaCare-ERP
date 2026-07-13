import MedicalCampForm from "./MedicalCampForm";
import type { MedicalCamp } from "../../data/medicalCamps";

interface AddMedicalCampModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (camp: MedicalCamp) => void;
}

export default function AddMedicalCampModal({
  open,
  onClose,
  onSave,
}: AddMedicalCampModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl shadow-xl w-[700px] p-6">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Add Medical Camp
          </h2>

          <button
            onClick={onClose}
            className="text-2xl font-bold"
          >
            ×
          </button>

        </div>

        <MedicalCampForm
          onSave={(camp) => {
            onSave(camp);
            onClose();
          }}
        />

      </div>

    </div>
  );
}