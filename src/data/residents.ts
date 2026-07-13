export interface Resident {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  phone: string;
  address: string;
  emergencyContact: string;
  medicalCondition: string;
  medicines: string;
  qrCode: string;
}

export const residents: Resident[] = [];