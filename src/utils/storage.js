const STORAGE_KEY = 'attendtrack_college_data_v1';
const SETTINGS_KEY = 'attendtrack_settings_v1';

export const DEFAULT_SETTINGS = {
  targetPercentage: 75,
  warningThreshold: 80,
  studentName: 'College Student',
  collegeName: 'Engineering & Tech College',
  semester: 'Semester 4',
  darkMode: false
};

export const INITIAL_SUBJECTS = [
  {
    id: 'sub-1',
    name: 'Operating Systems',
    code: 'CS401',
    category: 'Core Theory',
    color: '#ef4444', // Red (Shortage)
    attended: 16,
    total: 28,
    target: 75,
    notes: 'Professor takes strict attendance at beginning of class.',
    history: [
      { id: 'h1', type: 'present', date: '2026-10-30T10:00:00.000Z' },
      { id: 'h2', type: 'absent', date: '2026-10-28T10:00:00.000Z' }
    ]
  },
  {
    id: 'sub-2',
    name: 'Database Management Systems',
    code: 'CS402',
    category: 'Core Theory',
    color: '#f59e0b', // Amber (Borderline)
    attended: 22,
    total: 29,
    target: 75,
    notes: 'Assignment submission gives 1 bonus attendance credit.',
    history: []
  },
  {
    id: 'sub-3',
    name: 'Design & Analysis of Algorithms',
    code: 'CS403',
    category: 'Core Theory',
    color: '#10b981', // Emerald (Safe)
    attended: 26,
    total: 31,
    target: 75,
    notes: 'Well ahead of 75% target.',
    history: []
  },
  {
    id: 'sub-4',
    name: 'Computer Networks',
    code: 'CS404',
    category: 'Core Theory',
    color: '#6366f1', // Indigo (Safe)
    attended: 30,
    total: 34,
    target: 75,
    notes: '',
    history: []
  },
  {
    id: 'sub-5',
    name: 'Full Stack Web Dev Lab',
    code: 'CS405L',
    category: 'Laboratory',
    color: '#8b5cf6', // Purple (Safe)
    attended: 12,
    total: 13,
    target: 75,
    notes: '2 hours per practical session.',
    history: []
  }
];

export const INITIAL_TIMETABLE = {
  Monday: ['CS401', 'CS402', 'CS403'],
  Tuesday: ['CS404', 'CS401', 'CS405L'],
  Wednesday: ['CS402', 'CS403', 'CS404'],
  Thursday: ['CS401', 'CS405L', 'CS402'],
  Friday: ['CS403', 'CS404', 'CS401'],
  Saturday: []
};

/**
 * Generates a balanced weekly timetable using the subject codes of the given semester.
 */
export function buildTimetableForSubjects(subjectList = []) {
  const codes = subjectList.map((s) => s.code || s.id).filter(Boolean);
  if (codes.length === 0) {
    return { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [], Saturday: [] };
  }
  const pick = (indices) => indices.map((i) => codes[i % codes.length]);
  return {
    Monday: pick([0, 1, 2]),
    Tuesday: pick([3, 0, 4]),
    Wednesday: pick([1, 2, 3]),
    Thursday: pick([0, 4, 5]),
    Friday: pick([2, 3, 0]),
    Saturday: codes.length > 5 ? [codes[5]] : []
  };
}

export function loadStoredSubjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.error('Failed to load subjects from storage', e);
  }
  return INITIAL_SUBJECTS;
}

export function saveStoredSubjects(subjects) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subjects));
  } catch (e) {
    console.error('Failed to save subjects to storage', e);
  }
}

export function loadStoredSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.error('Failed to load settings from storage', e);
  }
  return DEFAULT_SETTINGS;
}

export function saveStoredSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings to storage', e);
  }
}
