import { ALL_SEMESTERS, VTU_ALL_SEMESTERS_DATA } from './vtuPresets';

const TEACHER_STORAGE_KEY = 'attendtrack_teacher_data_v1';

const BASE_ROSTER_STUDENTS = [
  { rollNo: '1MS25CS001', name: 'Aarav Sharma', email: '1ms25cs001@college.edu' },
  { rollNo: '1MS25CS002', name: 'Ananya Verma', email: '1ms25cs002@college.edu' },
  { rollNo: '1MS25CS003', name: 'Devendra Patel', email: '1ms25cs003@college.edu' },
  { rollNo: '1MS25CS004', name: 'Ishita Sen', email: '1ms25cs004@college.edu' },
  { rollNo: '1MS25CS005', name: 'Kabir Nair', email: '1ms25cs005@college.edu' },
  { rollNo: '1MS25CS006', name: 'Meera Iyer', email: '1ms25cs006@college.edu' }
];

export const INITIAL_CLASSES = [
  {
    id: 'cls-1',
    name: 'Operating Systems',
    code: 'CS401',
    section: 'CSE-4A',
    department: 'Computer Science & Engineering',
    semester: 'Semester 4',
    totalClassesConducted: 32,
    students: [
      { id: 'st-101', rollNo: '1MS21CS001', name: 'Aarav Sharma', attended: 29, email: '1ms21cs001@college.edu' },
      { id: 'st-102', rollNo: '1MS21CS002', name: 'Ananya Verma', attended: 18, email: '1ms21cs002@college.edu' }, // Shortage: 56.25%
      { id: 'st-103', rollNo: '1MS21CS003', name: 'Devendra Patel', attended: 21, email: '1ms21cs003@college.edu' }, // Shortage: 65.6%
      { id: 'st-104', rollNo: '1MS21CS004', name: 'Ishita Sen', attended: 31, email: '1ms21cs004@college.edu' },
      { id: 'st-105', rollNo: '1MS21CS005', name: 'Kabir Nair', attended: 23, email: '1ms21cs005@college.edu' }, // 71.8% (Condonation/Shortage)
      { id: 'st-106', rollNo: '1MS21CS006', name: 'Meera Iyer', attended: 27, email: '1ms21cs006@college.edu' },
      { id: 'st-107', rollNo: '1MS21CS007', name: 'Rohan Deshmukh', attended: 15, email: '1ms21cs007@college.edu' }, // Critical Shortage: 46.8%
      { id: 'st-108', rollNo: '1MS21CS008', name: 'Sanya Gupta', attended: 25, email: '1ms21cs008@college.edu' }, // 78.1% (Safe)
      { id: 'st-109', rollNo: '1MS21CS009', name: 'Tanmay Bhatia', attended: 28, email: '1ms21cs009@college.edu' },
      { id: 'st-110', rollNo: '1MS21CS010', name: 'Zoya Khan', attended: 19, email: '1ms21cs010@college.edu' }, // Shortage: 59.3%
    ]
  },
  {
    id: 'cls-2',
    name: 'Database Management Systems',
    code: 'CS402',
    section: 'CSE-4B',
    department: 'Computer Science & Engineering',
    semester: 'Semester 4',
    totalClassesConducted: 28,
    students: [
      { id: 'st-201', rollNo: '1RV22CS021', name: 'Aditya Kulkarni', attended: 25, email: '1rv22cs021@college.edu' },
      { id: 'st-202', rollNo: '1RV22CS022', name: 'Bhavna Joshi', attended: 16, email: '1rv22cs022@college.edu' }, // Shortage: 57.1%
      { id: 'st-203', rollNo: '1RV22CS023', name: 'Chirag Reddy', attended: 27, email: '1rv22cs023@college.edu' },
      { id: 'st-204', rollNo: '1RV22CS024', name: 'Diya Choudhury', attended: 22, email: '1rv22cs024@college.edu' },
      { id: 'st-205', rollNo: '1RV22CS025', name: 'Eshwar Rao', attended: 17, email: '1rv22cs025@college.edu' }, // Shortage: 60.7%
    ]
  }
];

export function buildClassesForSemester(semName) {
  const semSubjects = VTU_ALL_SEMESTERS_DATA[semName] || [];
  const semNum = semName.replace(/\D+/g, '') || '1';
  return semSubjects.map((sub, idx) => {
    const total = sub.total || 28;
    return {
      id: `cls-sem${semNum}-${sub.code.toLowerCase()}`,
      name: sub.name,
      code: sub.code,
      section: `CSE-${semNum}A`,
      department: 'Computer Science & Engineering (CSE)',
      semester: semName,
      totalClassesConducted: total,
      students: BASE_ROSTER_STUDENTS.map((st, sIdx) => ({
        id: `st-sem${semNum}-${idx}-${sIdx}`,
        rollNo: st.rollNo,
        name: st.name,
        email: st.email,
        attended: Math.max(0, Math.min(total, Math.round(total * (sIdx % 3 === 1 ? 0.62 : 0.86))))
      })),
      sessions: []
    };
  });
}

/**
 * Ensures every semester (Sem 1-8) has its VTU courses represented in teacherClasses
 * while preserving any existing classes, student records, or roll-call sessions.
 */
export function ensureAllSemestersClasses(existingClasses = []) {
  const result = Array.isArray(existingClasses) ? [...existingClasses] : [];
  ALL_SEMESTERS.forEach((semName) => {
    const existingForSem = result.filter((c) => c.semester === semName);
    const existingCodes = new Set(existingForSem.map((c) => (c.code || '').toUpperCase()));
    const built = buildClassesForSemester(semName);
    built.forEach((cls) => {
      if (!existingCodes.has(cls.code.toUpperCase())) {
        result.push(cls);
      }
    });
  });
  return result;
}

export function loadStoredTeacherClasses() {
  try {
    const raw = localStorage.getItem(TEACHER_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return ensureAllSemestersClasses(parsed);
      }
    }
  } catch (e) {
    console.error('Failed to load teacher classes', e);
  }
  return ensureAllSemestersClasses(INITIAL_CLASSES);
}

export function saveStoredTeacherClasses(classes) {
  try {
    localStorage.setItem(TEACHER_STORAGE_KEY, JSON.stringify(classes));
  } catch (e) {
    console.error('Failed to save teacher classes', e);
  }
}

/**
 * Exports students list to CSV format for download
 */
export function exportClassShortageToCSV(classObj, targetPercentage = 75) {
  const headers = ['Roll No / USN', 'Student Name', 'Classes Attended', 'Total Classes', 'Attendance %', 'Status', 'Classes Needed to Clear Shortage'];
  
  const rows = classObj.students.map(st => {
    const total = classObj.totalClassesConducted;
    const attended = st.attended;
    const pct = total > 0 ? ((attended / total) * 100).toFixed(1) : '100.0';
    const isShortage = Number(pct) < targetPercentage;
    const isCondonation = Number(pct) >= 65 && Number(pct) < targetPercentage;
    
    let statusText = 'Safe';
    let needed = 0;
    if (isShortage) {
      statusText = isCondonation ? 'Shortage (Condonable with Medical)' : 'Critical Shortage (Detained)';
      const num = (targetPercentage * total) - (100 * attended);
      const den = 100 - targetPercentage;
      needed = Math.max(1, Math.ceil(num / den));
    }

    return [
      `"${st.rollNo}"`,
      `"${st.name}"`,
      attended,
      total,
      `${pct}%`,
      `"${statusText}"`,
      needed > 0 ? needed : 0
    ].join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${classObj.code}_${classObj.section}_Shortage_List_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
