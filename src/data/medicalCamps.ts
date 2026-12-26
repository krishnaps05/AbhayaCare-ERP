export interface MedicalCamp {
  id: string;

  title: string;

  date: string;

  time: string;

  venue: string;

  doctorId: string;

  status: "Upcoming" | "Ongoing" | "Completed";

  notes: string;
}

export const medicalCamps: MedicalCamp[] = [];