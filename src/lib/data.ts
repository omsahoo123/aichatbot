import type { Patient, Appointment, Medication, HealthArticle, MentalHealthResource } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'John Doe',
    status: 'At Risk',
    lastInteraction: '2 hours ago',
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    avatarFallback: 'JD',
    conversation: `Patient: "I've had a sudden, severe headache, unlike anything I've felt before. It started about an hour ago."
AI: "I'm sorry to hear that. On a scale of 1 to 10, how would you rate the pain?"
Patient: "It's a 9 or 10. And my vision is getting blurry."
AI: "Are you experiencing any other symptoms, like numbness, weakness on one side of your body, or difficulty speaking?"
Patient: "Yes, the left side of my face feels a bit numb."`,
  },
  {
    id: '2',
    name: 'Jane Smith',
    status: 'Stable',
    lastInteraction: '5 hours ago',
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    avatarFallback: 'JS',
    conversation: `Patient: "I have a cough and a sore throat."
AI: "How long have you had these symptoms?"
Patient: "About three days."`,
  },
  {
    id: '3',
    name: 'Peter Jones',
    status: 'Stable',
    lastInteraction: '1 day ago',
    avatarUrl: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    avatarFallback: 'PJ',
    conversation: `Patient: "I need to refill my blood pressure medication."
AI: "Certainly. I can help with that. Can you confirm the medication name and dosage?"
Patient: "Lisinopril, 10mg."`,
  },
  {
    id: '4',
    name: 'Mary Johnson',
    status: 'Discharged',
    lastInteraction: '3 days ago',
    avatarUrl: 'https://i.pravatar.cc/150?u=a048581f4e29026701d',
    avatarFallback: 'MJ',
    conversation: `Patient: "I'm feeling much better after the treatment. Thank you!"
AI: "That's wonderful to hear! Please continue to monitor your symptoms and reach out if anything changes."`,
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientName: 'Sarah Lee',
    doctorName: 'Dr. Evans',
    date: '2024-08-15',
    time: '10:30 AM',
    type: 'Virtual',
  },
  {
    id: '2',
    patientName: 'Michael Brown',
    doctorName: 'Dr. Patel',
    date: '2024-08-16',
    time: '02:00 PM',
    type: 'In-Person',
  },
];

export const mockMedications: Medication[] = [
  {
    id: '1',
    name: 'Lisinopril',
    dosage: '10mg',
    time: '08:00 AM',
    frequency: 'Once a day',
  },
  {
    id: '2',
    name: 'Metformin',
    dosage: '500mg',
    time: '08:00 AM, 08:00 PM',
    frequency: 'Twice a day',
  },
  {
    id: '3',
    name: 'Atorvastatin',
    dosage: '20mg',
    time: '09:00 PM',
    frequency: 'Once a day at bedtime',
  },
];

export const mockHealthArticles: HealthArticle[] = PlaceHolderImages.map(
  (img) => ({
    id: img.id,
    title:
      img.id.replace(/-/g, ' ').charAt(0).toUpperCase() +
      img.id.replace(/-/g, ' ').slice(1),
    description: `Learn more about ${img.id.replace(/-/g, ' ')} and how it can improve your overall well-being.`,
    imageId: img.id,
  })
);


export const mockMentalHealthResources: MentalHealthResource[] = [
    {
        id: '1',
        title: 'National Suicide Prevention Lifeline',
        description: 'Provides 24/7, free and confidential support for people in distress, prevention and crisis resources for you or your loved ones.',
        link: '#',
    },
    {
        id: '2',
        title: 'Crisis Text Line',
        description: 'Text HOME to 741741 from anywhere in the US, anytime, about any type of crisis. A live, trained Crisis Counselor receives the text and responds.',
        link: '#',
    },
    {
        id: '3',
        title: 'Mindful.org',
        description: 'A leading resource for mindfulness, meditation, and compassion practices to help you live a healthier and more fulfilling life.',
        link: '#',
    }
];

export const mockQuizQuestions = [
    {
        question: 'Over the last 2 weeks, how often have you been bothered by little interest or pleasure in doing things?',
        answers: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
        question: 'Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless?',
        answers: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    },
    {
        question: 'Over the last 2 weeks, how often have you been bothered by trouble falling or staying asleep, or sleeping too much?',
        answers: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
    }
];
