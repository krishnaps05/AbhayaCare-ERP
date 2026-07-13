import MedicineForm from "./MedicineForm";
import type { Medicine } from "../../data/medicines";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (medicine: Medicine) => void;
}

export default function AddMedicineModal({
  open,
  onClose,
  onSave,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl w-[700px] p-6 shadow-xl">

        <div className="flex justify-between items-center mb-5">

          <h2 className="text-2xl font-bold">
            Add Medicine
          </h2>

          <button
            onClick={onClose}
            className="text-2xl font-bold"
          >
            ×
          </button>

        </div>

        <MedicineForm
          onSave={(medicine) => {
            onSave(medicine);
            onClose();
          }}
        />

      </div>

    </div>
  );
}