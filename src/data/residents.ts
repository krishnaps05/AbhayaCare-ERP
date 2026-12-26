export interface Resident {
  id: string;

  // Personal Information
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  phone: string;
  address: string;
  emergencyContact: string;

  // Volunteer Registration (Medical History)
  medicalCondition: string;
  medicines: string;

  existingDiseases: string;
  allergies: string;
  previousSurgeries: string;
  previousHospitalization: string;
  disability: string;
  mobility: string;
  familyMedicalHistory: string;
  emergencyNotes: string;

  qrCode: string;
}

export const residents: Resident[] = [];