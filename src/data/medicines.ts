export interface Medicine {
  id: string;
  name: string;
  category: string;
  quantity: number;
  expiryDate: string;
  supplier: string;
}

export const medicines: Medicine[] = [];