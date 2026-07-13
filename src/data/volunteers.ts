export interface Volunteer {
  id: string;
  name: string;
  phone: string;
  email: string;
  duty: string;
  availability: string;
}

export const volunteers: Volunteer[] = [];