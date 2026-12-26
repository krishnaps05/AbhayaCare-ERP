export interface Consultation {
  id: string;
  residentId: string;
  doctorName: string;
  date: string;
  diagnosis: string;
  medicines: string;
  medicineDosage: string;
  medicineQuantity: string;
  medicineDate: string;
  medicineTime: string;
  tests: string;
  referral: string;
  followUpDate: string;
  followUpTime: string;
  notes: string;
}

export const consultations: Consultation[] = [];