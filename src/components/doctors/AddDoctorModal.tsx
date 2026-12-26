import DoctorForm from "./DoctorForm";
import type { Doctor } from "../../data/doctors";

interface AddDoctorModalProps {
  open: boolean;
  doctor?: Doctor;
  onClose: () => void;
  onSave: (doctor: Doctor) => void;
}

export default function AddDoctorModal({
  open,
  doctor,
  onClose,
  onSave,
}: AddDoctorModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">

        <div className="flex justify-between items-center p-6 border-b">

          <h2 className="text-2xl font-bold">
            {doctor ? "Edit Doctor" : "Add Doctor"}
          </h2>

          <button
            onClick={onClose}
            className="text-3xl font-bold hover:text-red-600"
          >
            ×
          </button>

        </div>

        <div className="overflow-y-auto p-6">

          <DoctorForm
            doctor={doctor}
            onSave={(savedDoctor) => {
              onSave(savedDoctor);
              onClose();
            }}
          />

        </div>

      </div>

    </div>
  );
}