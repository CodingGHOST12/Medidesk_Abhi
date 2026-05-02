export const mockDoctors = [
  { id: 1, name: 'Dr. Priya Sharma', specialty: 'General Physician', avatar: 'PS', available: true },
  { id: 2, name: 'Dr. Ramesh Gupta', specialty: 'Cardiologist', avatar: 'RG', available: true },
  { id: 3, name: 'Dr. Anjali Mehta', specialty: 'Dermatologist', avatar: 'AM', available: false },
];

export const mockPatients = [
  {
    id: 'P001',
    name: 'Rahul Verma',
    age: 34,
    blood: 'B+',
    phone: '9876543210',
    time: '09:00 AM',
    reason: 'Fever & Headache',
    status: 'waiting',
  },
  {
    id: 'P002',
    name: 'Sneha Patel',
    age: 28,
    blood: 'O+',
    phone: '9123456780',
    time: '09:30 AM',
    reason: 'Skin Rash',
    status: 'in-progress',
  },
  {
    id: 'P003',
    name: 'Arjun Singh',
    age: 45,
    blood: 'A+',
    phone: '9988776655',
    time: '10:00 AM',
    reason: 'Blood Pressure Check',
    status: 'waiting',
  },
  {
    id: 'P004',
    name: 'Meera Joshi',
    age: 52,
    blood: 'AB-',
    phone: '9765432100',
    time: '10:30 AM',
    reason: 'Diabetes Follow-up',
    status: 'done',
  },
];

export const mockAppointments = [
  {
    id: 'A001',
    doctor: 'Dr. Priya Sharma',
    specialty: 'General Physician',
    date: '2026-05-05',
    time: '09:00 AM',
    status: 'confirmed',
    reason: 'Fever & Headache',
  },
  {
    id: 'A002',
    doctor: 'Dr. Ramesh Gupta',
    specialty: 'Cardiologist',
    date: '2026-05-10',
    time: '11:00 AM',
    status: 'pending',
    reason: 'Routine Checkup',
  },
];

export const mockMedicalHistory = [
  {
    id: 'MH001',
    date: '2026-03-12',
    doctor: 'Dr. Priya Sharma',
    diagnosis: 'Viral Fever',
    treatment: 'Paracetamol 500mg, Rest',
    status: 'Recovered',
  },
  {
    id: 'MH002',
    date: '2026-01-28',
    doctor: 'Dr. Ramesh Gupta',
    diagnosis: 'Mild Hypertension',
    treatment: 'Amlodipine 5mg',
    status: 'Ongoing',
  },
  {
    id: 'MH003',
    date: '2025-11-15',
    doctor: 'Dr. Anjali Mehta',
    diagnosis: 'Eczema',
    treatment: 'Hydrocortisone Cream',
    status: 'Recovered',
  },
];

export const mockPrescription = {
  id: 'RX-2026-001',
  date: '2026-05-02',
  patient: 'Rahul Verma',
  patientAge: 34,
  patientBlood: 'B+',
  doctor: 'Dr. Priya Sharma',
  doctorSpecialty: 'General Physician',
  clinic: 'MediDesk Clinic',
  diagnosis: 'Viral Fever with Mild Headache',
  medicines: [
    { name: 'Paracetamol 500mg', dosage: '1 tablet', frequency: 'Twice daily', duration: '5 days', timing: 'After meals' },
    { name: 'Cetirizine 10mg', dosage: '1 tablet', frequency: 'Once daily', duration: '3 days', timing: 'At bedtime' },
    { name: 'Vitamin C 500mg', dosage: '1 tablet', frequency: 'Once daily', duration: '7 days', timing: 'After breakfast' },
  ],
  notes: 'Complete bed rest for 2 days. Drink plenty of fluids. Avoid cold foods. Return if fever persists beyond 3 days.',
  followUp: '2026-05-09',
};

export const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
];

export const features = [
  {
    icon: '📅',
    title: 'Online Appointment Booking',
    desc: 'Patients can book appointments anytime, eliminating long waiting queues at clinics.',
  },
  {
    icon: '💊',
    title: 'Digital E-Prescriptions',
    desc: 'Doctors generate digital prescriptions instantly, reducing errors and saving paper.',
  },
  {
    icon: '📋',
    title: 'Complete Medical History',
    desc: 'Every visit is recorded, giving doctors full context for better diagnosis.',
  },
  {
    icon: '🩺',
    title: 'Doctor Dashboard',
    desc: 'Doctors manage their daily queue, view patient details, and issue prescriptions.',
  },
];

export const howItWorks = [
  { step: '01', title: 'Register & Login', desc: 'Patients register and log in with their name and role.' },
  { step: '02', title: 'Book Appointment', desc: 'Select a date, time slot, and confirm your booking.' },
  { step: '03', title: 'Visit the Clinic', desc: 'Arrive at the scheduled time — your slot is reserved.' },
  { step: '04', title: 'Get Your Prescription', desc: 'Doctor issues a digital prescription you can view anytime.' },
];
