export interface DailyCare {
  id: string;
  residentId: string;
  date: string;
  bp: string;
  sugar: string;
  temperature: string;
  pulse: string;
  weight: string;
  medicineGiven: boolean;
  foodTaken: boolean;
  waterIntake: string;
  condition: string;
  notes: string;
}

export const dailyCareRecords: DailyCare[] = [];