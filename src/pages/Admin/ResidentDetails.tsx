import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

import type { Resident } from "../../data/residents";
import type { Consultation } from "../../data/consultations";

import ConsultationForm from "../../components/consultations/ConsultationForm";
import { supabase } from "../../lib/supabase";

export default function ResidentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  const residents: Resident[] = JSON.parse(
    localStorage.getItem("residents") || "[]"
  );

  const resident = residents.find((r) => r.id === id);

  const [consultations, setConsultations] = useState<Consultation[]>(
    JSON.parse(localStorage.getItem("consultations") || "[]")
  );

  const [showForm, setShowForm] = useState(false);

  if (!resident) {
    return (
      <div className="text-center p-10">
        <h1 className="text-2xl font-bold text-red-600">
          Resident Not Found
        </h1>

        <button
          onClick={() => navigate(-1)}
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"
        >
          Back
        </button>
      </div>
    );
  }

  const saveConsultation = async (consultation: Consultation) => {
    // Save consultation locally
    const updated = [...consultations, consultation];

    setConsultations(updated);

    localStorage.setItem(
      "consultations",
      JSON.stringify(updated)
    );

    setShowForm(false);

    // ==========================================
    // MEDICINE NOTIFICATION
    // ==========================================
    if (
      consultation.medicines &&
      consultation.medicineDate &&
      consultation.medicineTime
    ) {
      const scheduledAt = new Date(
        `${consultation.medicineDate}T${consultation.medicineTime}:00`
      ).toISOString();

      const { error } = await supabase
        .from("notifications")
        .insert({
          title: "Medicine Reminder",

          description:
            `${consultation.medicines} ` +
            `${consultation.medicineDosage || ""} — ` +
            `${consultation.medicineQuantity || ""} ` +
            `should be given to ${resident.name}.`,

          type: "medicine",

          resident_id: resident.id,

          resident_name: resident.name,

          scheduled_at: scheduledAt,

          is_read: false,
        });

      if (error) {
        console.error(
          "Medicine notification error:",
          error
        );

        // SHOW THE ACTUAL SUPABASE ERROR
        alert(
          "Medicine notification error:\n\n" +
          error.message
        );

        return;
      }
    }

    // ==========================================
    // FOLLOW-UP NOTIFICATION
    // ==========================================
    if (
      consultation.followUpDate &&
      consultation.followUpTime
    ) {
      const scheduledAt = new Date(
        `${consultation.followUpDate}T${consultation.followUpTime}:00`
      ).toISOString();

      const { error } = await supabase
        .from("notifications")
        .insert({
          title: "Follow-up Reminder",

          description:
            `Follow-up consultation scheduled for ${resident.name}.`,

          type: "followup",

          resident_id: resident.id,

          resident_name: resident.name,

          scheduled_at: scheduledAt,

          is_read: false,
        });

      if (error) {
        console.error(
          "Follow-up notification error:",
          error
        );

        alert(
          "Follow-up notification error:\n\n" +
          error.message
        );

        return;
      }
    }

    alert("Consultation saved successfully.");
  };

  const residentConsultations = consultations.filter(
    (c) => c.residentId === resident.id
  );

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold">
            Resident Profile
          </h1>

          <p className="text-gray-500">
            Complete Resident Medical Record
          </p>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Back
        </button>

      </div>

      {/* Personal Information */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-bold text-blue-700 mb-6">
          Personal Information
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

          <Info
            label="Resident ID"
            value={resident.id}
          />

          <Info
            label="Full Name"
            value={resident.name}
          />

          <Info
            label="Age"
            value={resident.age}
          />

          <Info
            label="Gender"
            value={resident.gender}
          />

          <Info
            label="Blood Group"
            value={resident.bloodGroup}
          />

          <Info
            label="Phone Number"
            value={resident.phone}
          />

          <Info
            label="Emergency Contact"
            value={resident.emergencyContact}
          />

        </div>

        <div className="mt-6">

          <Info
            label="Residential Address"
            value={
              resident.address || "Not Available"
            }
          />

        </div>

      </div>

      {/* Medical History */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-bold text-green-700 mb-6">
          Medical History (Entered by Volunteer)
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <Info
            label="Medical Condition"
            value={
              resident.medicalCondition ||
              "Not Available"
            }
          />

          <Info
            label="Existing Diseases"
            value={
              resident.existingDiseases || "None"
            }
          />

          <Info
            label="Current Medicines Already Taking"
            value={
              resident.medicines || "None"
            }
          />

          <Info
            label="Medicine / Food Allergies"
            value={
              resident.allergies || "None"
            }
          />

          <Info
            label="Previous Surgeries"
            value={
              resident.previousSurgeries || "None"
            }
          />

          <Info
            label="Previous Hospitalization"
            value={
              resident.previousHospitalization ||
              "None"
            }
          />

          <Info
            label="Disability"
            value={
              resident.disability || "None"
            }
          />

          <Info
            label="Mobility Status"
            value={
              resident.mobility || "Independent"
            }
          />

        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-5">

          <Info
            label="Family Medical History"
            value={
              resident.familyMedicalHistory ||
              "None"
            }
          />

          <Info
            label="Emergency Notes"
            value={
              resident.emergencyNotes || "None"
            }
          />

        </div>

      </div>

      {/* Doctor Consultation */}
      {role === "doctor" && (

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h2 className="text-2xl font-bold text-blue-700 mb-6">
            Doctor Consultation
          </h2>

          {!showForm ? (

            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
            >
              + Start Consultation
            </button>

          ) : (

            <ConsultationForm
              residentId={resident.id}
              onSave={saveConsultation}
            />

          )}

        </div>

      )}

      {/* Consultation History */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-bold text-purple-700 mb-6">
          Consultation History
        </h2>

        {residentConsultations.length === 0 ? (

          <p className="text-gray-500">
            No consultation records available.
          </p>

        ) : (

          residentConsultations
            .slice()
            .reverse()
            .map((c) => (

              <div
                key={c.id}
                className="border rounded-xl p-5 mb-5 bg-gray-50"
              >

                <h3 className="text-lg font-bold mb-4">
                  Consultation Date : {c.date}
                </h3>

                <div className="grid md:grid-cols-2 gap-4">

                  <Info
                    label="Doctor"
                    value={c.doctorName}
                  />

                  <Info
                    label="Diagnosis"
                    value={c.diagnosis}
                  />

                  <Info
                    label="Medicines Prescribed"
                    value={c.medicines}
                  />

                  <Info
                    label="Medicine Dosage"
                    value={
                      c.medicineDosage ||
                      "Not specified"
                    }
                  />

                  <Info
                    label="Medicine Quantity"
                    value={
                      c.medicineQuantity ||
                      "Not specified"
                    }
                  />

                  <Info
                    label="Medicine Date"
                    value={
                      c.medicineDate ||
                      "Not specified"
                    }
                  />

                  <Info
                    label="Medicine Time"
                    value={
                      c.medicineTime ||
                      "Not specified"
                    }
                  />

                  <Info
                    label="Recommended Tests"
                    value={c.tests}
                  />

                  <Info
                    label="Follow-up Date"
                    value={
                      c.followUpDate ||
                      "Not specified"
                    }
                  />

                  <Info
                    label="Follow-up Time"
                    value={
                      c.followUpTime ||
                      "Not specified"
                    }
                  />

                  <Info
                    label="Referral"
                    value={c.referral}
                  />

                </div>

                <div className="mt-5">

                  <h4 className="font-semibold">
                    Doctor Notes
                  </h4>

                  <p className="mt-2 text-gray-700">
                    {c.notes ||
                      "No notes available."}
                  </p>

                </div>

              </div>

            ))

        )}

      </div>

      {/* Medical Camp History */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-bold text-orange-700 mb-6">
          Medical Camp History
        </h2>

        <p className="text-gray-500">
          Previous medical camp visits will be
          displayed here.
        </p>

      </div>

      {/* Laboratory Tests */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-bold text-red-700 mb-6">
          Laboratory Tests
        </h2>

        <p className="text-gray-500">
          Blood Sugar, Blood Pressure, Blood Test
          and other investigation reports will
          appear here after the doctor recommends
          them.
        </p>

      </div>

      {/* QR Code */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-bold text-indigo-700 mb-6">
          Resident QR Code
        </h2>

        <div className="border rounded-xl p-10 text-center">

          {resident.qrCode
            ? resident.qrCode
            : "QR Code Not Generated"}

        </div>

      </div>

    </div>
  );
}

interface InfoProps {
  label: string;
  value: string | number;
}

function Info({
  label,
  value,
}: InfoProps) {
  return (
    <div className="border rounded-xl p-4">

      <p className="text-sm text-gray-500">
        {label}
      </p>

      <p className="font-semibold mt-2 whitespace-pre-wrap">
        {value}
      </p>

    </div>
  );
}