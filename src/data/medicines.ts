export interface Medicine {
  id: string;
  name: string;
  category: string;
  stock: number;
  unit: string;
  expiryDate: string;
  manufacturer: string;
  description: string;
}

export const medicines: Medicine[] = [
  {
    id: "MED001",
    name: "Paracetamol 500mg",
    category: "Tablet",
    stock: 250,
    unit: "Tablets",
    expiryDate: "2027-12-31",
    manufacturer: "Cipla",
    description: "Fever and Pain Relief",
  },
  {
    id: "MED002",
    name: "Cetirizine",
    category: "Tablet",
    stock: 180,
    unit: "Tablets",
    expiryDate: "2027-09-30",
    manufacturer: "Sun Pharma",
    description: "Allergy Medicine",
  },
  {
    id: "MED003",
    name: "Pantoprazole",
    category: "Tablet",
    stock: 140,
    unit: "Tablets",
    expiryDate: "2028-01-15",
    manufacturer: "Dr. Reddy's",
    description: "Acidity Relief",
  },
  {
    id: "MED004",
    name: "ORS",
    category: "Powder",
    stock: 75,
    unit: "Packets",
    expiryDate: "2028-04-20",
    manufacturer: "WHO Formula",
    description: "Dehydration Treatment",
  },
  {
    id: "MED005",
    name: "Vitamin B Complex",
    category: "Capsule",
    stock: 110,
    unit: "Capsules",
    expiryDate: "2027-11-18",
    manufacturer: "Abbott",
    description: "Vitamin Supplement",
  },
];