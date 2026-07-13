import DoctorForm from "./DoctorForm";
import type { Doctor } from "../../data/doctors";

interface AddDoctorModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (doctor: Doctor) => void;
}

export default function AddDoctorModal({
  open,
  onClose,
  onSave,
}: AddDoctorModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-[700px] p-6">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            Add Doctor
          </h2>

          <button
            onClick={onClose}
            className="text-2xl font-bold"
          >
            ×
          </button>
        </div>

        <DoctorForm
          onSave={(doctor) => {
            onSave(doctor);
            onClose();
          }}
        />

      </div>
    </div>
  );
}