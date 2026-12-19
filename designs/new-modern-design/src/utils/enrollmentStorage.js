const ENROLLMENT_STORAGE_KEY = 'attendtrack_enrollments_v2';
const NOTIFICATION_STORAGE_KEY = 'attendtrack_student_emails_v2';

export const BRANCHES = [
  'Computer Science & Engineering (CSE)',
  'Information Technology (IT)',
  'Artificial Intelligence & Data Science (AI/DS)',
  'Electronics & Communication (ECE)',
  'Mechanical Engineering (ME)',
  'Civil Engineering (CE)',
  'Electrical Engineering (EE)'
];

export const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
export const SEMESTERS = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8'];
export const DIVISIONS = ['Division A', 'Division B', 'Division C', 'Division D'];

export const DOC_TYPES = [
  'Medical Certificate (Attendance Condonation)',
  'Duty Leave / College Event Exemption',
  'Semester Course Enrollment Form',
  'Sports / Cultural Representation Certificate'
];

export const SAMPLE_ENROLLMENTS = [
  {
    id: 'enr-1',
    studentName: 'Ananya Verma',
    rollNo: 'CS2202',
    email: 'ananya.cs22@college.edu',
    year: '2nd Year',
    semester: 'Semester 4',
    branch: 'Computer Science & Engineering (CSE)',
    division: 'Division A',
    docType: 'Medical Certificate (Attendance Condonation)',
    docName: 'hospital_discharge_summary.png',
    docUrl: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260"><rect width="400" height="260" fill="%231e1b4b" rx="16"/><text x="200" y="70" font-family="sans-serif" font-size="18" font-weight="bold" fill="%23a5f3fc" text-anchor="middle">🏥 CITY GENERAL HOSPITAL</text><text x="200" y="110" font-family="sans-serif" font-size="14" fill="%23ffffff" text-anchor="middle">MEDICAL ATTENDANCE EXCUSE</text><text x="200" y="150" font-family="sans-serif" font-size="12" fill="%23cbd5e1" text-anchor="middle">Patient: Ananya Verma (CS2202)</text><text x="200" y="180" font-family="sans-serif" font-size="11" fill="%2394a3b8" text-anchor="middle">Recommended bed rest for 7 days (Viral Fever)</text><rect x="140" y="210" width="120" height="28" rx="6" fill="%2310b981"/><text x="200" y="228" font-family="sans-serif" font-size="11" font-weight="bold" fill="%23ffffff" text-anchor="middle">VERIFIED CLINIC</text></svg>',
    notes: 'Had severe viral infection during Oct 20 - Oct 27. Requesting attendance waiver for 8 missed classes in Operating Systems.',
    status: 'pending', // 'pending' | 'accepted' | 'rejected'
    submittedAt: '2026-10-31T09:30:00.000Z',
    reviewedAt: null,
    reviewedBy: null,
    teacherRemarks: ''
  },
  {
    id: 'enr-2',
    studentName: 'Rohan Deshmukh',
    rollNo: 'CS2207',
    email: 'rohan.cs22@college.edu',
    year: '2nd Year',
    semester: 'Semester 4',
    branch: 'Computer Science & Engineering (CSE)',
    division: 'Division A',
    docType: 'Duty Leave / College Event Exemption',
    docName: 'hackathon_selection_letter.png',
    docUrl: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260"><rect width="400" height="260" fill="%23311042" rx="16"/><text x="200" y="70" font-family="sans-serif" font-size="18" font-weight="bold" fill="%23f472b6" text-anchor="middle">🚀 NATIONAL HACKATHON 2026</text><text x="200" y="110" font-family="sans-serif" font-size="14" fill="%23ffffff" text-anchor="middle">OFFICIAL DUTY LEAVE PASS</text><text x="200" y="150" font-family="sans-serif" font-size="12" fill="%23cbd5e1" text-anchor="middle">Student: Rohan Deshmukh (Team Lead)</text><text x="200" y="180" font-family="sans-serif" font-size="11" fill="%2394a3b8" text-anchor="middle">College representation at Grand Finale (4 Days)</text><rect x="140" y="210" width="120" height="28" rx="6" fill="%238b5cf6"/><text x="200" y="228" font-family="sans-serif" font-size="11" font-weight="bold" fill="%23ffffff" text-anchor="middle">APPROVED DEAN</text></svg>',
    notes: 'Represented college in National Smart India Hackathon. Please grant duty leave credits.',
    status: 'pending',
    submittedAt: '2026-11-01T14:15:00.000Z',
    reviewedAt: null,
    reviewedBy: null,
    teacherRemarks: ''
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    toEmail: 'ananya.cs22@college.edu',
    subject: 'Application Received: Semester 4 Enrollment & Medical Waiver',
    from: 'Dean of Academics <academics@college.edu>',
    date: '2026-10-31T09:31:00.000Z',
    status: 'pending',
    message: 'Your medical document has been received and routed to your department faculty for review.'
  }
];

export function loadStoredEnrollments() {
  try {
    const raw = localStorage.getItem(ENROLLMENT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.error('Failed to load enrollments', e);
  }
  return SAMPLE_ENROLLMENTS;
}

export function saveStoredEnrollments(list) {
  try {
    localStorage.setItem(ENROLLMENT_STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error('Failed to save enrollments', e);
  }
}

export function loadStoredNotifications() {
  try {
    const raw = localStorage.getItem(NOTIFICATION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error('Failed to load notifications', e);
  }
  return INITIAL_NOTIFICATIONS;
}

export function saveStoredNotifications(list) {
  try {
    localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error('Failed to save notifications', e);
  }
}
