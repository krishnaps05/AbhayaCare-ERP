export interface MedicalCamp {
  id: string;
  campName: string;
  date: string;
  location: string;
  doctor: string;
  residents: number;
  status: string;
}

export const medicalCamps: MedicalCamp[] = [];