import { useState } from "react";
import type { Consultation } from "../../data/consultations";

interface ConsultationFormProps {
  residentId: string;
  onSave: (consultation: Consultation) => void;
}

export default function ConsultationForm({
  residentId,
  onSave,
}: ConsultationFormProps) {
  const [form, setForm] = useState({
    doctorName: "",
    diagnosis: "",
    medicines: "",
    medicineDosage: "",
    medicineQuantity: "",
    medicineDate: "",
    medicineTime: "",
    tests: "",
    referral: "",
    followUpDate: "",
    followUpTime: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const consultation: Consultation = {
      id: "CONS" + Date.now(),
      residentId,
      date: new Date().toLocaleDateString(),

      doctorName: form.doctorName,
      diagnosis: form.diagnosis,

      medicines: form.medicines,
      medicineDosage: form.medicineDosage,
      medicineQuantity: form.medicineQuantity,
      medicineDate: form.medicineDate,
      medicineTime: form.medicineTime,

      tests: form.tests,
      referral: form.referral,

      followUpDate: form.followUpDate,
      followUpTime: form.followUpTime,

      notes: form.notes,
    };

    onSave(consultation);

    setForm({
      doctorName: "",
      diagnosis: "",
      medicines: "",
      medicineDosage: "",
      medicineQuantity: "",
      medicineDate: "",
      medicineTime: "",
      tests: "",
      referral: "",
      followUpDate: "",
      followUpTime: "",
      notes: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 bg-white rounded-2xl shadow-lg p-6"
    >
      <h2 className="text-2xl font-bold">
        Doctor Consultation
      </h2>

      {/* Doctor Name */}
      <div>
        <label className="font-semibold">
          Doctor Name
        </label>

        <input
          name="doctorName"
          value={form.doctorName}
          onChange={handleChange}
          className="w-full border rounded-lg p-3 mt-2"
          required
        />
      </div>

      {/* Diagnosis */}
      <div>
        <label className="font-semibold">
          Diagnosis
        </label>

        <textarea
          name="diagnosis"
          value={form.diagnosis}
          onChange={handleChange}
          rows={3}
          className="w-full border rounded-lg p-3 mt-2"
          required
        />
      </div>

      {/* Medicine Section */}
      <div className="border border-orange-200 rounded-xl p-5 bg-orange-50">
        <h3 className="text-lg font-bold text-orange-700 mb-4">
          Medicine Reminder
        </h3>

        <div className="space-y-4">

          {/* Medicine */}
          <div>
            <label className="font-semibold">
              Medicine Name
            </label>

            <input
              name="medicines"
              value={form.medicines}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2 bg-white"
              placeholder="Example: Paracetamol"
            />
          </div>

          {/* Dosage */}
          <div>
            <label className="font-semibold">
              Dosage
            </label>

            <input
              name="medicineDosage"
              value={form.medicineDosage}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2 bg-white"
              placeholder="Example: 500 mg"
            />
          </div>

          {/* Quantity */}
          <div>
            <label className="font-semibold">
              Quantity
            </label>

            <input
              name="medicineQuantity"
              value={form.medicineQuantity}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2 bg-white"
              placeholder="Example: 1 tablet"
            />
          </div>

          {/* Date + Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="font-semibold">
                Medicine Date
              </label>

              <input
                type="date"
                name="medicineDate"
                value={form.medicineDate}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 mt-2 bg-white"
              />
            </div>

            <div>
              <label className="font-semibold">
                Medicine Time
              </label>

              <input
                type="time"
                name="medicineTime"
                value={form.medicineTime}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 mt-2 bg-white"
              />
            </div>

          </div>
        </div>
      </div>

      {/* Tests */}
      <div>
        <label className="font-semibold">
          Recommended Tests
        </label>

        <input
          name="tests"
          value={form.tests}
          onChange={handleChange}
          className="w-full border rounded-lg p-3 mt-2"
          placeholder="Blood Test / Sugar / ECG / X-Ray"
        />
      </div>

      {/* Referral */}
      <div>
        <label className="font-semibold">
          Hospital Referral
        </label>

        <input
          name="referral"
          value={form.referral}
          onChange={handleChange}
          className="w-full border rounded-lg p-3 mt-2"
          placeholder="Hospital name (if required)"
        />
      </div>

      {/* Follow-up */}
      <div className="border border-purple-200 rounded-xl p-5 bg-purple-50">
        <h3 className="text-lg font-bold text-purple-700 mb-4">
          Follow-up Reminder
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <label className="font-semibold">
              Follow-up Date
            </label>

            <input
              type="date"
              name="followUpDate"
              value={form.followUpDate}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2 bg-white"
            />
          </div>

          <div>
            <label className="font-semibold">
              Follow-up Time
            </label>

            <input
              type="time"
              name="followUpTime"
              value={form.followUpTime}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2 bg-white"
            />
          </div>

        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="font-semibold">
          Notes
        </label>

        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={4}
          className="w-full border rounded-lg p-3 mt-2"
          placeholder="Additional medical instructions..."
        />
      </div>

      {/* Save */}
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
      >
        Save Consultation
      </button>
    </form>
  );
}