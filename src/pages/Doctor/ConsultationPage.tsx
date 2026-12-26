import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import ConsultationForm from "../../components/consultations/ConsultationForm";

import type { Consultation } from "../../data/consultations";
import type { Resident } from "../../data/residents";
import type { DailyCare } from "../../data/dailyCare";

import { supabase } from "../../lib/supabase";

export default function ConsultationPage() {
  const { id } = useParams();

  const [resident, setResident] = useState<Resident | null>(null);

  const [consultations, setConsultations] =
    useState<Consultation[]>([]);

  const [latestDailyCare, setLatestDailyCare] =
    useState<DailyCare | null>(null);

  useEffect(() => {
    const residents: Resident[] = JSON.parse(
      localStorage.getItem("residents") || "[]"
    );

    const allConsultations: Consultation[] = JSON.parse(
      localStorage.getItem("consultations") || "[]"
    );

    const dailyCare: DailyCare[] = JSON.parse(
      localStorage.getItem("dailyCare") || "[]"
    );

    setResident(
      residents.find((r) => r.id === id) || null
    );

    setConsultations(
      allConsultations.filter(
        (c) => c.residentId === id
      )
    );

    const residentDailyCare = dailyCare.filter(
      (d) => d.residentId === id
    );

    if (residentDailyCare.length > 0) {
      setLatestDailyCare(
        residentDailyCare[residentDailyCare.length - 1]
      );
    }
  }, [id]);

  async function saveConsultation(
    consultation: Consultation
  ) {
    // =========================================
    // 1. SAVE CONSULTATION
    // =========================================

    const allConsultations: Consultation[] = JSON.parse(
      localStorage.getItem("consultations") || "[]"
    );

    allConsultations.push(consultation);

    localStorage.setItem(
      "consultations",
      JSON.stringify(allConsultations)
    );

    setConsultations((prev) => [
      ...prev,
      consultation,
    ]);

    // =========================================
    // 2. MEDICINE NOTIFICATION
    // =========================================

    if (
      consultation.medicines &&
      consultation.medicineDate &&
      consultation.medicineTime
    ) {
      const scheduledAt = new Date(
        `${consultation.medicineDate}T${consultation.medicineTime}:00`
      ).toISOString();

      console.log(
        "Creating medicine notification..."
      );

      console.log({
        residentId: consultation.residentId,
        residentName: resident?.name,
        medicine: consultation.medicines,
        dosage: consultation.medicineDosage,
        quantity: consultation.medicineQuantity,
        date: consultation.medicineDate,
        time: consultation.medicineTime,
        scheduledAt,
      });

      const { data, error } = await supabase
        .from("notifications")
        .insert({
          title: "Medicine Reminder",

          description:
            `${consultation.medicines} ` +
            `${consultation.medicineDosage || ""} — ` +
            `${consultation.medicineQuantity || ""} ` +
            `should be given to ${
              resident?.name || "resident"
            }.`,

          type: "medicine",

          resident_id: consultation.residentId,

          resident_name:
            resident?.name || "Unknown Resident",

          scheduled_at: scheduledAt,

          is_read: false,
        })
        .select();

      console.log(
        "Medicine notification result:",
        data
      );

      if (error) {
        console.error(
          "MEDICINE NOTIFICATION ERROR:",
          error
        );

        alert(
          "Medicine notification error:\n\n" +
          "Message: " +
          error.message +
          "\n\n" +
          "Details: " +
          (error.details || "None") +
          "\n\n" +
          "Hint: " +
          (error.hint || "None") +
          "\n\n" +
          "Code: " +
          (error.code || "None")
        );

        return;
      }

      console.log(
        "Medicine notification created successfully."
      );
    }

    // =========================================
    // 3. FOLLOW-UP NOTIFICATION
    // =========================================

    if (
      consultation.followUpDate &&
      consultation.followUpTime
    ) {
      const scheduledAt = new Date(
        `${consultation.followUpDate}T${consultation.followUpTime}:00`
      ).toISOString();

      console.log(
        "Creating follow-up notification..."
      );

      const { data, error } = await supabase
        .from("notifications")
        .insert({
          title: "Follow-up Reminder",

          description:
            `Follow-up consultation scheduled for ${
              resident?.name || "resident"
            }.`,

          type: "followup",

          resident_id: consultation.residentId,

          resident_name:
            resident?.name || "Unknown Resident",

          scheduled_at: scheduledAt,

          is_read: false,
        })
        .select();

      console.log(
        "Follow-up notification result:",
        data
      );

      if (error) {
        console.error(
          "FOLLOW-UP NOTIFICATION ERROR:",
          error
        );

        alert(
          "Follow-up notification error:\n\n" +
          "Message: " +
          error.message +
          "\n\n" +
          "Details: " +
          (error.details || "None") +
          "\n\n" +
          "Hint: " +
          (error.hint || "None") +
          "\n\n" +
          "Code: " +
          (error.code || "None")
        );

        return;
      }

      console.log(
        "Follow-up notification created successfully."
      );
    }

    // =========================================
    // 4. SUCCESS
    // =========================================

    alert(
      "Consultation and notification saved successfully!"
    );
  }

  // =========================================
  // RESIDENT NOT FOUND
  // =========================================

  if (!resident) {
    return (
      <div className="text-center text-red-600 text-xl">
        Resident Not Found
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* =====================================
          RESIDENT INFORMATION
      ====================================== */}

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h1 className="text-3xl font-bold">
          Doctor Consultation
        </h1>

        <div className="mt-4 grid md:grid-cols-2 gap-4">

          <p>
            <b>Name :</b> {resident.name}
          </p>

          <p>
            <b>Resident ID :</b> {resident.id}
          </p>

          <p>
            <b>Age :</b> {resident.age}
          </p>

          <p>
            <b>Gender :</b> {resident.gender}
          </p>

          <p>
            <b>Blood Group :</b>{" "}
            {resident.bloodGroup}
          </p>

          <p>
            <b>Medical Condition :</b>{" "}
            {resident.medicalCondition}
          </p>

        </div>

      </div>

      {/* =====================================
          LATEST DAILY CARE
      ====================================== */}

      {latestDailyCare && (

        <div className="bg-green-50 border border-green-300 rounded-2xl shadow-lg p-6">

          <h2 className="text-2xl font-bold mb-5">
            Latest Daily Care
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <p>
              <b>Date :</b>{" "}
              {latestDailyCare.date}
            </p>

            <p>
              <b>BP :</b>{" "}
              {latestDailyCare.bp}
            </p>

            <p>
              <b>Sugar :</b>{" "}
              {latestDailyCare.sugar}
            </p>

            <p>
              <b>Temperature :</b>{" "}
              {latestDailyCare.temperature}
            </p>

            <p>
              <b>Pulse :</b>{" "}
              {latestDailyCare.pulse}
            </p>

            <p>
              <b>Weight :</b>{" "}
              {latestDailyCare.weight}
            </p>

            <p>
              <b>Medicine Given :</b>{" "}
              {latestDailyCare.medicineGiven
                ? "Yes"
                : "No"}
            </p>

            <p>
              <b>Food Taken :</b>{" "}
              {latestDailyCare.foodTaken
                ? "Yes"
                : "No"}
            </p>

            <p>
              <b>Water Intake :</b>{" "}
              {latestDailyCare.waterIntake}
            </p>

            <p>
              <b>Condition :</b>{" "}
              {latestDailyCare.condition}
            </p>

          </div>

          <div className="mt-4">

            <b>Notes</b>

            <p className="text-gray-700 mt-2">
              {latestDailyCare.notes}
            </p>

          </div>

        </div>

      )}

      {/* =====================================
          CONSULTATION FORM
      ====================================== */}

      <ConsultationForm
        residentId={resident.id}
        onSave={saveConsultation}
      />

      {/* =====================================
          CONSULTATION HISTORY
      ====================================== */}

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-bold mb-6">
          Consultation History
        </h2>

        {consultations.length === 0 ? (

          <p className="text-gray-500">
            No Consultation History Available
          </p>

        ) : (

          consultations
            .slice()
            .reverse()
            .map((c) => (

              <div
                key={c.id}
                className="border rounded-xl p-5 mb-5 bg-gray-50"
              >

                <h3 className="text-lg font-bold mb-3">
                  {c.date}
                </h3>

                <p>
                  <b>Doctor :</b>{" "}
                  {c.doctorName}
                </p>

                <p>
                  <b>Diagnosis :</b>{" "}
                  {c.diagnosis}
                </p>

                {/* MEDICINE */}

                {c.medicines && (

                  <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-xl">

                    <h4 className="font-bold text-orange-700 mb-2">
                      Medicine Reminder
                    </h4>

                    <p>
                      <b>Medicine :</b>{" "}
                      {c.medicines}
                    </p>

                    <p>
                      <b>Dosage :</b>{" "}
                      {c.medicineDosage || "-"}
                    </p>

                    <p>
                      <b>Quantity :</b>{" "}
                      {c.medicineQuantity || "-"}
                    </p>

                    <p>
                      <b>Date :</b>{" "}
                      {c.medicineDate || "-"}
                    </p>

                    <p>
                      <b>Time :</b>{" "}
                      {c.medicineTime || "-"}
                    </p>

                  </div>

                )}

                <p className="mt-4">
                  <b>Tests :</b>{" "}
                  {c.tests}
                </p>

                <p>
                  <b>Hospital Referral :</b>{" "}
                  {c.referral}
                </p>

                {/* FOLLOW-UP */}

                {c.followUpDate && (

                  <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-xl">

                    <h4 className="font-bold text-purple-700 mb-2">
                      Follow-up Reminder
                    </h4>

                    <p>
                      <b>Date :</b>{" "}
                      {c.followUpDate}
                    </p>

                    <p>
                      <b>Time :</b>{" "}
                      {c.followUpTime || "-"}
                    </p>

                  </div>

                )}

                <p className="mt-4">
                  <b>Notes :</b>{" "}
                  {c.notes}
                </p>

              </div>

            ))

        )}

      </div>

    </div>
  );
}