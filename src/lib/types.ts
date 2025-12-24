export type Patient = {
  id: string;
  name: string;
  status: 'Stable' | 'At Risk' | 'Discharged';
  lastInteraction: string;
  avatarUrl: string;
  avatarFallback: string;
  conversation: string;
};

export type Appointment = {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  type: 'Virtual' | 'In-Person';
};

export type Medication = {
  id: string;
  name: string;
  dosage: string;
  time: string;
  frequency: string;
};

export type HealthArticle = {
  id: string;
  title: string;
  description: string;
  imageId: string;
};

export type MentalHealthResource = {
  id: string;
  title: string;
  description: string;
  link: string;
};
