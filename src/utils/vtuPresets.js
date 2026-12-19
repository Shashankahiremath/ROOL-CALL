/**
 * Official VTU (Visvesvaraya Technological University)
 * Complete Semester 1 through Semester 8 Course Schemes (IT / ISE / CSE - 2021 & 2022 Schemes)
 */

export const VTU_ATTENDANCE_REGULATION = {
  university: 'Visvesvaraya Technological University (VTU), Belagavi',
  campusAddress: 'Jnana Sangama, Belagavi - 590018, Karnataka, India',
  schemePattern: 'CBCS / OBE (2021 & 2022 Schemes) • B.E. / B.Tech (IT / ISE / CSE)',
  standardRequirement: 85,
  condonationThreshold: 75,
  detentionCutoff: 75,
  condonationFee: 'As prescribed by VTU per subject with Principal recommendation',
  evaluationSplit: '50% CIE (Continuous Internal Evaluation) + 50% SEE (Semester End Examination)',
  semesterStructure: '8 Semesters • 1st Year Physics/Chemistry Cycles, 2nd–3rd Year Core & Labs, 4th Year Electives, Project & Internship',
  rulesSummary: [
    'Each semester is treated as a separate unit for calculation of attendance.',
    'A candidate shall obtain a minimum attendance of 85% independently in each theory and laboratory course.',
    'A shortage of attendance up to 10% (between 75% and 84.9%) may be condoned on valid medical grounds or authorized university/state sports, NCC, NSS, or cultural representation with Principal recommendation.',
    'Candidates having attendance less than 75% in any course shall be declared NSAR (Not Satisfied Attendance Requirement) and are detained from the Semester End Examination (SEE).'
  ]
};

export const VTU_OFFICIAL_LINKS = [
  {
    id: 'portal',
    label: 'VTU Official Portal',
    description: 'Main university homepage & announcements',
    url: 'https://vtu.ac.in'
  },
  {
    id: 'ug-syllabus',
    label: 'UG Scheme & Syllabus',
    description: 'Official B.E. / B.Tech semester schemes & syllabi',
    url: 'https://vtu.ac.in/?page_id=8776'
  },
  {
    id: 'regulations',
    label: 'B.E. / B.Tech Regulations',
    description: 'Official CBCS / OBE ordinances & attendance rules',
    url: 'https://vtu.ac.in/en/be-btech/'
  },
  {
    id: 'circulars',
    label: 'Circulars & Notifications',
    description: 'Exam schedules, condonation & academic notices',
    url: 'https://vtu.ac.in/en/circulars-notifications/'
  },
  {
    id: 'calendar',
    label: 'Academic Calendar',
    description: 'Semester start, CIE & SEE event dates',
    url: 'https://vtu.ac.in/en/academic-calendar/'
  },
  {
    id: 'results',
    label: 'VTU Results Portal',
    description: 'Official semester examination results',
    url: 'https://results.vtu.ac.in'
  }
];

export const ALL_SEMESTERS = [
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Semester 4',
  'Semester 5',
  'Semester 6',
  'Semester 7',
  'Semester 8'
];

export const VTU_ALL_SEMESTERS_DATA = {
  'Semester 1': [
    { name: 'Mathematics for CSE Stream - I', code: 'BMAT101', category: 'Basic Science', attended: 27, total: 30, color: '#6366f1' },
    { name: 'Applied Physics for CSE', code: 'BPHY102', category: 'Basic Science', attended: 25, total: 28, color: '#06b6d4' },
    { name: 'Principles of Programming using C', code: 'BPOPS103', category: 'Engineering Science', attended: 29, total: 32, color: '#10b981' },
    { name: 'Basic Electronics & Communication', code: 'BESCK104', category: 'Engineering Science', attended: 20, total: 28, color: '#ef4444' }, // Shortage
    { name: 'Communicative English', code: 'BENGK105', category: 'Humanities', attended: 15, total: 16, color: '#f59e0b' },
    { name: 'Physics Laboratory', code: 'BPHYL106', category: 'Laboratory', attended: 11, total: 12, color: '#8b5cf6' },
    { name: 'Computer Programming Laboratory (C Lab)', code: 'BPOPL107', category: 'Laboratory', attended: 12, total: 12, color: '#ec4899' },
    { name: 'Innovation and Design Thinking', code: 'BIDTK158', category: 'Mandatory Course', attended: 14, total: 16, color: '#06b6d4' }
  ],
  'Semester 2': [
    { name: 'Mathematics for CSE Stream - II', code: 'BMAT201', category: 'Basic Science', attended: 28, total: 32, color: '#6366f1' },
    { name: 'Applied Chemistry for CSE', code: 'BCHEM202', category: 'Basic Science', attended: 24, total: 29, color: '#06b6d4' },
    { name: 'Computer-Aided Engineering Drawing', code: 'BCEDK203', category: 'Engineering Science', attended: 22, total: 28, color: '#f59e0b' },
    { name: 'Python Programming for Beginners', code: 'BPLCK205', category: 'Emerging Tech', attended: 30, total: 32, color: '#10b981' },
    { name: 'Professional English', code: 'BENGK204', category: 'Humanities', attended: 15, total: 16, color: '#8b5cf6' },
    { name: 'Chemistry Laboratory', code: 'BCHEL205', category: 'Laboratory', attended: 11, total: 12, color: '#ec4899' },
    { name: 'Scientific Foundations of Health', code: 'BSFHK258', category: 'Mandatory Audit', attended: 13, total: 14, color: '#10b981' }
  ],
  'Semester 3': [
    { name: 'Mathematics for Computer Science', code: 'BCS301', category: 'Core Theory', attended: 28, total: 32, color: '#6366f1' },
    { name: 'Digital Design and Computer Organization', code: 'BCS302', category: 'Core Theory', attended: 26, total: 30, color: '#06b6d4' },
    { name: 'Operating Systems', code: 'BCS303', category: 'Core Theory', attended: 20, total: 30, color: '#ef4444' }, // VTU Shortage
    { name: 'Data Structures and Applications', code: 'BCS304', category: 'Core Theory', attended: 27, total: 31, color: '#10b981' },
    { name: 'Data Structures Laboratory', code: 'BCSL305', category: 'Laboratory', attended: 11, total: 12, color: '#8b5cf6' },
    { name: 'Object Oriented Programming with Java', code: 'BCS306', category: 'Integrated Course', attended: 24, total: 28, color: '#f59e0b' },
    { name: 'Social Connect & Responsibility', code: 'BSCK307', category: 'Audit Course', attended: 14, total: 16, color: '#10b981' }
  ],
  'Semester 4': [
    { name: 'Analysis & Design of Algorithms (DAA)', code: 'BCS401', category: 'Core Theory', attended: 27, total: 32, color: '#10b981' },
    { name: 'Microcontrollers & Embedded Systems', code: 'BCS402', category: 'Core Theory', attended: 25, total: 30, color: '#6366f1' },
    { name: 'Database Management Systems (DBMS)', code: 'BCS403', category: 'Core Theory', attended: 22, total: 29, color: '#f59e0b' },
    { name: 'Biology for Engineers', code: 'BBOK404', category: 'Engineering Science', attended: 29, total: 30, color: '#06b6d4' },
    { name: 'Algorithms Laboratory', code: 'BCSL405', category: 'Laboratory', attended: 12, total: 12, color: '#8b5cf6' },
    { name: 'Universal Human Values', code: 'BUHK408', category: 'Audit Course', attended: 15, total: 16, color: '#ec4899' }
  ],
  'Semester 5': [
    { name: 'Software Engineering & Project Management', code: '21CS51', category: 'Core Theory', attended: 26, total: 30, color: '#6366f1' },
    { name: 'Computer Networks', code: '21CS52', category: 'Core Theory', attended: 29, total: 32, color: '#10b981' },
    { name: 'Theory of Computation (Automata)', code: '21CS54', category: 'Core Theory', attended: 18, total: 28, color: '#ef4444' }, // VTU Shortage
    { name: 'Database Systems & SQL Lab', code: '21CSL56', category: 'Laboratory', attended: 11, total: 12, color: '#06b6d4' },
    { name: 'Web Technology Laboratory', code: '21CSL55', category: 'Laboratory', attended: 12, total: 13, color: '#8b5cf6' },
    { name: 'Environmental Studies', code: '21CIV57', category: 'Mandatory Non-Credit', attended: 14, total: 16, color: '#10b981' }
  ],
  'Semester 6': [
    { name: 'Full Stack Development', code: '21IS61', category: 'Professional Core', attended: 28, total: 31, color: '#10b981' },
    { name: 'Machine Learning', code: '21CS62', category: 'Professional Core', attended: 22, total: 29, color: '#f59e0b' },
    { name: 'Information & Network Security', code: '21IS63', category: 'Professional Core', attended: 26, total: 30, color: '#6366f1' },
    { name: 'Cloud Computing & Virtualization', code: '21CS643', category: 'Professional Elective', attended: 27, total: 30, color: '#06b6d4' },
    { name: 'Machine Learning Laboratory', code: '21CSL66', category: 'Laboratory', attended: 12, total: 12, color: '#8b5cf6' },
    { name: 'Mini-Project Work', code: '21ISMP68', category: 'Project', attended: 15, total: 16, color: '#ec4899' }
  ],
  'Semester 7': [
    { name: 'Artificial Intelligence & Deep Learning', code: '21CS71', category: 'Professional Core', attended: 27, total: 30, color: '#6366f1' },
    { name: 'Big Data Analytics', code: '21CS72', category: 'Professional Core', attended: 24, total: 28, color: '#10b981' },
    { name: 'Internet of Things (IoT)', code: '21CS731', category: 'Professional Elective', attended: 22, total: 27, color: '#f59e0b' },
    { name: 'Blockchain Technology', code: '21CS742', category: 'Open Elective', attended: 25, total: 28, color: '#06b6d4' },
    { name: 'Major Project Work Phase - 1', code: '21CSP75', category: 'Project', attended: 15, total: 15, color: '#8b5cf6' }
  ],
  'Semester 8': [
    { name: 'Full-Time Industry Internship', code: '21INT81', category: 'Internship', attended: 75, total: 80, color: '#10b981' },
    { name: 'Major Project Work Phase - 2 (Final Defense)', code: '21CSP82', category: 'Project', attended: 28, total: 30, color: '#6366f1' },
    { name: 'Technical Seminar on Advanced Computing', code: '21CSS83', category: 'Seminar', attended: 14, total: 15, color: '#8b5cf6' }
  ]
};

// Aliases for 1-click VTU preset loader
export const VTU_IT_ISE_SCHEMES = {
  '1st Sem (VTU Physics Cycle)': VTU_ALL_SEMESTERS_DATA['Semester 1'],
  '2nd Sem (VTU Chemistry Cycle)': VTU_ALL_SEMESTERS_DATA['Semester 2'],
  '3rd Sem (VTU IT/ISE)': VTU_ALL_SEMESTERS_DATA['Semester 3'],
  '4th Sem (VTU IT/ISE)': VTU_ALL_SEMESTERS_DATA['Semester 4'],
  '5th Sem (VTU IT/ISE)': VTU_ALL_SEMESTERS_DATA['Semester 5'],
  '6th Sem (VTU IT/ISE)': VTU_ALL_SEMESTERS_DATA['Semester 6'],
  '7th Sem (VTU IT/ISE)': VTU_ALL_SEMESTERS_DATA['Semester 7'],
  '8th Sem (VTU IT/ISE)': VTU_ALL_SEMESTERS_DATA['Semester 8']
};

export const VTU_SCHEME_TO_SEMESTER = {
  '1st Sem (VTU Physics Cycle)': 'Semester 1',
  '2nd Sem (VTU Chemistry Cycle)': 'Semester 2',
  '3rd Sem (VTU IT/ISE)': 'Semester 3',
  '4th Sem (VTU IT/ISE)': 'Semester 4',
  '5th Sem (VTU IT/ISE)': 'Semester 5',
  '6th Sem (VTU IT/ISE)': 'Semester 6',
  '7th Sem (VTU IT/ISE)': 'Semester 7',
  '8th Sem (VTU IT/ISE)': 'Semester 8'
};
