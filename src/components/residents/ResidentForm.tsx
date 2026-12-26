import { useState } from "react";
import type { Resident } from "../../data/residents";

interface ResidentFormProps {
  onSave: (resident: Resident) => void;
  initialData?: Resident;
}

export default function ResidentForm({
  onSave,
  initialData,
}: ResidentFormProps) {

  const [resident, setResident] = useState({

    // Personal Information

    name: initialData?.name ?? "",
    age: initialData?.age.toString() ?? "",
    gender: initialData?.gender ?? "",
    bloodGroup: initialData?.bloodGroup ?? "",
    phone: initialData?.phone ?? "",
    address: initialData?.address ?? "",
    emergencyContact: initialData?.emergencyContact ?? "",

    // Volunteer Medical History

    medicalCondition:
      initialData?.medicalCondition ?? "",

    medicines:
      initialData?.medicines ?? "",

    existingDiseases:
      initialData?.existingDiseases ?? "",

    allergies:
      initialData?.allergies ?? "",

    previousSurgeries:
      initialData?.previousSurgeries ?? "",

    previousHospitalization:
      initialData?.previousHospitalization ?? "",

    disability:
      initialData?.disability ?? "",

    mobility:
      initialData?.mobility ?? "",

    familyMedicalHistory:
      initialData?.familyMedicalHistory ?? "",

    emergencyNotes:
      initialData?.emergencyNotes ?? "",

  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) {

    setResident({

      ...resident,

      [e.target.name]: e.target.value,

    });

  }

  function handleSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault();

    const newResident: Resident = {

      id:
        initialData?.id ??
        "ABK" + Date.now(),

      name: resident.name,

      age: Number(resident.age),

      gender: resident.gender,

      bloodGroup: resident.bloodGroup,

      phone: resident.phone,

      address: resident.address,

      emergencyContact:
        resident.emergencyContact,

      medicalCondition:
        resident.medicalCondition,

      medicines:
        resident.medicines,

      existingDiseases:
        resident.existingDiseases,

      allergies:
        resident.allergies,

      previousSurgeries:
        resident.previousSurgeries,

      previousHospitalization:
        resident.previousHospitalization,

      disability:
        resident.disability,

      mobility:
        resident.mobility,

      familyMedicalHistory:
        resident.familyMedicalHistory,

      emergencyNotes:
        resident.emergencyNotes,

      qrCode:
        initialData?.qrCode ?? "",

    };

    onSave(newResident);
        if (!initialData) {

      setResident({

        name: "",
        age: "",
        gender: "",
        bloodGroup: "",
        phone: "",
        address: "",
        emergencyContact: "",

        medicalCondition: "",
        medicines: "",

        existingDiseases: "",
        allergies: "",
        previousSurgeries: "",
        previousHospitalization: "",
        disability: "",
        mobility: "",
        familyMedicalHistory: "",
        emergencyNotes: "",

      });

    }

  }

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-2 space-y-8"
    >

      <h2 className="text-2xl font-bold">

        {initialData
          ? "Edit Resident"
          : "Add New Resident"}

      </h2>

      {/* Personal Information */}

      <div className="border rounded-xl p-6">

        <h3 className="text-xl font-semibold mb-5 text-blue-700">

          Personal Information

        </h3>

        <div className="grid md:grid-cols-2 gap-5">

          <div>

            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              name="name"
              value={resident.name}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              required
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Age
            </label>

            <input
              type="number"
              name="age"
              value={resident.age}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              required
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Gender
            </label>

            <select
              name="gender"
              value={resident.gender}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              required
            >

              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>

            </select>

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Blood Group
            </label>

            <input
              name="bloodGroup"
              value={resident.bloodGroup}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Phone
            </label>

            <input
              name="phone"
              value={resident.phone}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Emergency Contact
            </label>

            <input
              name="emergencyContact"
              value={resident.emergencyContact}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />

          </div>

        </div>

        <div className="mt-5">

          <label className="block mb-2 font-medium">
            Address
          </label>

          <textarea
            rows={3}
            name="address"
            value={resident.address}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

        </div>

      </div>

      {/* Volunteer Medical History */}

      <div className="border rounded-xl p-6">

        <h3 className="text-xl font-semibold mb-5 text-green-700">

          Medical History (Entered by Volunteer)

        </h3>
                <div className="grid md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2 font-medium">
              Existing Diseases
            </label>

            <textarea
              rows={3}
              name="existingDiseases"
              value={resident.existingDiseases}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              placeholder="Diabetes, Hypertension, Asthma..."
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Current Medicines Already Taking
            </label>

            <textarea
              rows={3}
              name="medicines"
              value={resident.medicines}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              placeholder="Metformin, Insulin..."
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Medical Condition
            </label>

            <textarea
              rows={3}
              name="medicalCondition"
              value={resident.medicalCondition}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              placeholder="General health condition"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Allergies
            </label>

            <textarea
              rows={3}
              name="allergies"
              value={resident.allergies}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              placeholder="Medicine/Food allergies"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Previous Surgeries
            </label>

            <textarea
              rows={3}
              name="previousSurgeries"
              value={resident.previousSurgeries}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Previous Hospitalization
            </label>

            <textarea
              rows={3}
              name="previousHospitalization"
              value={resident.previousHospitalization}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Disability
            </label>

            <input
              name="disability"
              value={resident.disability}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              placeholder="If any"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Mobility Status
            </label>

            <select
              name="mobility"
              value={resident.mobility}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            >
              <option value="">Select</option>
              <option>Independent</option>
              <option>Walking Stick</option>
              <option>Walker</option>
              <option>Wheelchair</option>
              <option>Bedridden</option>
            </select>
          </div>

        </div>

        <div className="mt-5">

          <label className="block mb-2 font-medium">
            Family Medical History
          </label>

          <textarea
            rows={3}
            name="familyMedicalHistory"
            value={resident.familyMedicalHistory}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

        </div>

        <div className="mt-5">

          <label className="block mb-2 font-medium">
            Emergency Notes
          </label>

          <textarea
            rows={3}
            name="emergencyNotes"
            value={resident.emergencyNotes}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            placeholder="Any important information for doctors"
          />

        </div>

      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >
        {initialData ? "Update Resident" : "Save Resident"}
      </button>

    </form>

  );

}