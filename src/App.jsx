import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PortalSelectionScreen from './components/PortalSelectionScreen';
import GalaxyBackground from './components/GalaxyBackground';
import CosmicPopBackground from './components/CosmicPopBackground';
import SupernovaBackground from './components/SupernovaBackground';
import SummaryCards from './components/SummaryCards';
import ShortageAlertBanner from './components/ShortageAlertBanner';
import SubjectCard from './components/SubjectCard';
import AddSubjectModal from './components/AddSubjectModal';
import WhatIfCalculatorModal from './components/WhatIfCalculatorModal';
import SettingsModal from './components/SettingsModal';
import TimetableTab from './components/TimetableTab';
import TeacherPortal from './components/TeacherPortal';
import TeacherPasswordModal from './components/TeacherPasswordModal';
import StudentEnrollmentModal from './components/StudentEnrollmentModal';
import StudentInboxModal from './components/StudentInboxModal';
import VTUAnalyzerModal from './components/VTUAnalyzerModal';
import StudentOnboardingModal from './components/StudentOnboardingModal';
import TeacherOnboardingModal from './components/TeacherOnboardingModal';
import WelcomeHelloPopup from './components/WelcomeHelloPopup';
import ProfileModal from './components/ProfileModal';
import AnalyticsTab from './components/AnalyticsTab';
import ToastContainer from './components/ToastContainer';
import ConfirmDialog from './components/ConfirmDialog';
import { 
  loadStoredSubjects, 
  saveStoredSubjects, 
  loadStoredSettings, 
  saveStoredSettings, 
  INITIAL_SUBJECTS, 
  DEFAULT_SETTINGS,
  INITIAL_TIMETABLE,
  buildTimetableForSubjects
} from './utils/storage';
import { 
  loadStoredTeacherClasses, 
  saveStoredTeacherClasses, 
  INITIAL_CLASSES,
  ensureAllSemestersClasses
} from './utils/teacherStorage';
import { 
  loadStoredEnrollments, 
  saveStoredEnrollments, 
  loadStoredNotifications, 
  saveStoredNotifications 
} from './utils/enrollmentStorage';
import { ALL_SEMESTERS, VTU_ALL_SEMESTERS_DATA } from './utils/vtuPresets';
import { calculateAttendance, getSubjectTarget } from './utils/calculator';
import {
  getInitialDesignTheme,
  getNextTheme,
  isValidTheme,
  THEME_STORAGE_KEY,
  FONT_SCALE_OPTIONS,
  FONT_SCALE_STORAGE_KEY,
  getInitialFontScale
} from './utils/themes';
import { Plus, Filter, BookOpen, Search, Sparkles, Lock, FileText, Mail, CheckCircle2, AlertTriangle, School, Layers, User, CalendarCheck, Check, X, BarChart3 } from 'lucide-react';

export default function App() {
  // Always start by asking: Student or Teacher first!
  const [portalRole, setPortalRole] = useState('selection');

  // Visual Design Theme: 'galaxy' | 'cosmic-pop' | 'supernova'
  const [designTheme, setDesignTheme] = useState(() => getInitialDesignTheme());

  const handleToggleDesign = (newTheme) => {
    const target = isValidTheme(newTheme) ? newTheme : getNextTheme(designTheme);
    setDesignTheme(target);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, target);
      document.documentElement.setAttribute('data-design', target);
    } catch (e) {}
  };

  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-design', designTheme);
    } catch (e) {}
  }, [designTheme]);

  // Accessible Text Size Scale: 'sm' (90%) | 'md' (100%) | 'lg' (112.5%)
  const [fontScale, setFontScale] = useState(() => getInitialFontScale());

  const handleChangeFontScale = (scaleId) => {
    const chosen = FONT_SCALE_OPTIONS.find((opt) => opt.id === scaleId) || FONT_SCALE_OPTIONS[1];
    setFontScale(chosen.id);
    try {
      localStorage.setItem(FONT_SCALE_STORAGE_KEY, chosen.id);
      document.documentElement.style.fontSize = chosen.size;
    } catch (e) {}
  };

  useEffect(() => {
    const chosen = FONT_SCALE_OPTIONS.find((opt) => opt.id === fontScale) || FONT_SCALE_OPTIONS[1];
    try {
      document.documentElement.style.fontSize = chosen.size;
    } catch (e) {}
  }, [fontScale]);

  // Student Onboarding Details Modal State
  const [studentOnboardingOpen, setStudentOnboardingOpen] = useState(false);
  const [pendingOnboardingSemester, setPendingOnboardingSemester] = useState(null);
  const [isStudentProfileCompleted, setIsStudentProfileCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('attendtrack_student_profile_completed');
      const raw = localStorage.getItem('attendtrack_student_profile');
      const parsed = raw ? JSON.parse(raw) : null;
      return saved === 'true' && Boolean(
        parsed?.studentName &&
        parsed?.rollNo &&
        (parsed?.email || parsed?.studentEmail) &&
        parsed?.collegeName &&
        parsed?.branch &&
        parsed?.division &&
        parsed?.semester
      );
    } catch (e) {
      return false;
    }
  });

  // Teacher Security & Authentication (Default: 123456789)
  const [teacherPassword, setTeacherPassword] = useState(() => {
    try {
      const saved = localStorage.getItem('attendtrack_teacher_password');
      return saved || '123456789';
    } catch (e) {
      return '123456789';
    }
  });
  const [isTeacherAuthenticated, setIsTeacherAuthenticated] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);

  // Teacher Onboarding Details Modal State
  const [teacherOnboardingOpen, setTeacherOnboardingOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [teacherProfile, setTeacherProfile] = useState(() => {
    try {
      const raw = localStorage.getItem('attendtrack_teacher_profile');
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      teacherName: '',
      subjectCode: '',
      teacherEmail: '',
      department: 'Computer Science & Engineering (CSE)',
      collegeName: ''
    };
  });
  const [isTeacherProfileCompleted, setIsTeacherProfileCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('attendtrack_teacher_profile_completed');
      const raw = localStorage.getItem('attendtrack_teacher_profile');
      const parsed = raw ? JSON.parse(raw) : null;
      return saved === 'true' && Boolean(
        parsed?.teacherName &&
        parsed?.subjectCode &&
        parsed?.teacherEmail &&
        parsed?.department &&
        parsed?.collegeName
      );
    } catch (e) {
      return false;
    }
  });

  // Hello Greeting Popup, Toasts & Confirm Dialog State
  const [welcomePopup, setWelcomePopup] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [confirmSubjectToDelete, setConfirmSubjectToDelete] = useState(null);

  const showToast = ({ type = 'success', title = '', message = '' }) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3800);
  };

  const dismissToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Student Settings & Subjects
  const [settings, setSettings] = useState(() => loadStoredSettings());
  const currentSemester = settings.semester || 'Semester 4';

  // Semester cache: stores attendance marks per semester
  const [semesterCache, setSemesterCache] = useState(() => {
    try {
      const raw = localStorage.getItem('attendtrack_sem_cache_v2');
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      'Semester 4': loadStoredSubjects()
    };
  });

  const [subjects, setSubjects] = useState(() => {
    if (semesterCache[currentSemester] && semesterCache[currentSemester].length > 0) {
      return semesterCache[currentSemester];
    }
    return loadStoredSubjects();
  });

  const [timetableBySem, setTimetableBySem] = useState(() => {
    try {
      const rawV2 = localStorage.getItem('attendtrack_timetable_v2');
      if (rawV2) return JSON.parse(rawV2);
      const rawV1 = localStorage.getItem('attendtrack_timetable_v1');
      if (rawV1) return { 'Semester 4': JSON.parse(rawV1) };
    } catch (e) {}
    return {};
  });

  const timetable = timetableBySem[currentSemester] || buildTimetableForSubjects(subjects);
  const updateCurrentTimetable = (nextTimetable) => {
    setTimetableBySem((prev) => ({
      ...prev,
      [currentSemester]: nextTimetable
    }));
  };

  // Teacher Portal Classes
  const [teacherClasses, setTeacherClasses] = useState(() => loadStoredTeacherClasses());

  // Document Verification & Enrollment Applications
  const [enrollments, setEnrollments] = useState(() => loadStoredEnrollments());
  const [notifications, setNotifications] = useState(() => loadStoredNotifications());

  const [activeTab, setActiveTab] = useState('subjects'); // 'subjects' | 'timetable'
  const [filterShortageOnly, setFilterShortageOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewingAllSemesters, setViewingAllSemesters] = useState(false);

  // Modals state
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [whatIfModalOpen, setWhatIfModalOpen] = useState(false);
  const [whatIfInitialSubject, setWhatIfInitialSubject] = useState(null);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [enrollmentModalOpen, setEnrollmentModalOpen] = useState(false);
  const [inboxModalOpen, setInboxModalOpen] = useState(false);
  const [vtuModalOpen, setVtuModalOpen] = useState(false);

  // Sync state to localStorage
  // Clean up any old saved role so every time user enters the app, it asks first!
  useEffect(() => {
    localStorage.removeItem('attendtrack_active_role');
  }, []);

  const savedStudentName = (
    isStudentProfileCompleted ||
    (settings.studentName && settings.studentName !== DEFAULT_SETTINGS.studentName)
  ) ? (settings.studentName || '').trim() : '';

  // When a returning student opens the app next time, greet them by name
  useEffect(() => {
    if (savedStudentName) {
      setWelcomePopup({
        name: savedStudentName,
        role: 'student',
        subtitle: `${settings.rollNo ? settings.rollNo + ' • ' : ''}${currentSemester}`,
        isFirstTime: false,
        onAction: () => {
          if (isStudentProfileCompleted) {
            setPortalRole('student');
          } else {
            setStudentOnboardingOpen(true);
          }
        }
      });
    }
    // Only run on initial app open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem('attendtrack_teacher_password', teacherPassword);
  }, [teacherPassword]);

  useEffect(() => {
    saveStoredSubjects(subjects);
    // keep current semester in semesterCache updated
    setSemesterCache(prev => {
      const updated = { ...prev, [currentSemester]: subjects };
      try {
        localStorage.setItem('attendtrack_sem_cache_v2', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  }, [subjects, currentSemester]);

  useEffect(() => {
    saveStoredSettings(settings);
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('attendtrack_timetable_v2', JSON.stringify(timetableBySem));
    } catch (e) {}
  }, [timetableBySem]);

  useEffect(() => {
    saveStoredTeacherClasses(teacherClasses);
  }, [teacherClasses]);

  useEffect(() => {
    saveStoredEnrollments(enrollments);
  }, [enrollments]);

  useEffect(() => {
    saveStoredNotifications(notifications);
  }, [notifications]);

  // Overall Attendance calculations
  const totalAttended = subjects.reduce((sum, s) => sum + s.attended, 0);
  const totalClasses = subjects.reduce((sum, s) => sum + s.total, 0);
  const overallMetrics = calculateAttendance(totalAttended, totalClasses, settings.targetPercentage);

  let totalSafeBunks = 0;
  let shortageCount = 0;

  subjects.forEach(s => {
    const m = calculateAttendance(s.attended, s.total, getSubjectTarget(s, settings.targetPercentage));
    totalSafeBunks += m.classesCanBunk;
    if (m.isShortage) shortageCount++;
  });

  // Switch Semester Handler: Automatically gives and loads subjects for chosen semester!
  const handleSelectSemester = (semName) => {
    const prevSem = currentSemester;
    
    // Save current semester to cache
    const updatedCache = {
      ...semesterCache,
      [prevSem]: subjects
    };

    // Check if new semester has subjects cached
    let targetSubjects = updatedCache[semName];
    if (!targetSubjects || targetSubjects.length === 0) {
      const vtuData = VTU_ALL_SEMESTERS_DATA[semName] || VTU_ALL_SEMESTERS_DATA['Semester 4'];
      targetSubjects = vtuData.map((s, idx) => ({
        id: `vtu-${semName.toLowerCase().replace(/\s+/g, '-')}-${idx}-${Date.now()}`,
        name: s.name,
        code: s.code,
        category: s.category,
        attended: s.attended,
        total: s.total,
        color: s.color,
        notes: `VTU Official Syllabus (${s.code})`,
        history: []
      }));
      updatedCache[semName] = targetSubjects;
    }

    setSemesterCache(updatedCache);
    try {
      localStorage.setItem('attendtrack_sem_cache_v2', JSON.stringify(updatedCache));
    } catch (e) {}

    setSubjects(targetSubjects);
    setSettings(prev => ({ ...prev, semester: semName }));
  };

  // Role Request Handler with Mandatory First-Time Setup + Hello Greeting
  const handleRoleSelect = (targetRole, options = {}) => {
    if (targetRole === 'teacher') {
      if (!isTeacherAuthenticated) {
        setPasswordModalOpen(true);
      } else if (!isTeacherProfileCompleted) {
        setTeacherOnboardingOpen(true);
      } else {
        setPortalRole('teacher');
        setWelcomePopup({
          name: teacherProfile.teacherName || 'Faculty',
          role: 'teacher',
          subtitle: `${teacherProfile.subjectCode ? teacherProfile.subjectCode + ' • ' : ''}${teacherProfile.department || 'Faculty Command'}`,
          isFirstTime: false
        });
      }
    } else if (targetRole.startsWith('student')) {
      // If student is entering for the first time, student details are MANDATORY!
      const isCompleted = isStudentProfileCompleted || (
        localStorage.getItem('attendtrack_student_profile_completed') === 'true' &&
        Boolean(
          settings.studentName &&
          settings.rollNo &&
          settings.studentEmail &&
          settings.collegeName &&
          settings.branch &&
          settings.division &&
          settings.semester
        )
      );

      if (!isCompleted || targetRole === 'student-custom') {
        setPendingOnboardingSemester(options.semester || null);
        setStudentOnboardingOpen(true);
        return;
      }

      const targetSem = options.semester || currentSemester;
      if (options.semester) {
        handleSelectSemester(options.semester);
      }
      setPortalRole('student');
      setWelcomePopup({
        name: settings.studentName || 'Student',
        role: 'student',
        subtitle: `${settings.rollNo ? settings.rollNo + ' • ' : ''}${targetSem}`,
        isFirstTime: false
      });
    } else {
      setPortalRole(targetRole);
    }
  };

  const handleStudentOnboardingSubmit = (details) => {
    setSettings(prev => ({
      ...prev,
      studentName: details.studentName,
      rollNo: details.rollNo,
      studentEmail: details.email,
      academicYear: details.year,
      semester: details.semester,
      branch: details.branch,
      division: details.division,
      collegeName: details.collegeName || prev.collegeName,
      targetPercentage: Number(details.targetPercentage) || 75
    }));

    // Auto-load subjects for chosen semester (or custom selection across all semesters)
    if (Array.isArray(details.selectedSubjects) && details.selectedSubjects.length > 0) {
      const customSubjects = details.selectedSubjects.map((s, idx) => ({
        id: `vtu-custom-${(s.semester || details.semester).toLowerCase().replace(/\s+/g, '-')}-${idx}-${Date.now()}`,
        name: s.name,
        code: s.code,
        category: s.category,
        attended: s.attended ?? 0,
        total: s.total ?? 0,
        color: s.color || '#6366f1',
        notes: `${s.semester || details.semester} (${s.code})`,
        history: []
      }));
      const updatedCache = {
        ...semesterCache,
        [currentSemester]: subjects,
        [details.semester]: customSubjects
      };
      setSemesterCache(updatedCache);
      try {
        localStorage.setItem('attendtrack_sem_cache_v2', JSON.stringify(updatedCache));
      } catch (e) {}
      setSubjects(customSubjects);
    } else {
      handleSelectSemester(details.semester);
    }
    setViewingAllSemesters(false);

    try {
      localStorage.setItem('attendtrack_student_profile', JSON.stringify(details));
      localStorage.setItem('attendtrack_student_profile_completed', 'true');
    } catch (e) {}

    setIsStudentProfileCompleted(true);

    // Auto-enroll this student in Teacher Portal class rosters
    setTeacherClasses(prevClasses => {
      let foundMatching = false;
      let updated = prevClasses.map(c => {
        if (c.semester === details.semester) {
          foundMatching = true;
          const already = (c.students || []).some(
            st => st.rollNo.toUpperCase() === details.rollNo.toUpperCase()
          );
          if (!already) {
            const newSt = {
              id: `st-reg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
              rollNo: details.rollNo.toUpperCase(),
              name: details.studentName,
              email: details.email || `${details.rollNo.toLowerCase()}@college.edu`,
              attended: Math.round((c.totalClassesConducted || 25) * 0.8)
            };
            return {
              ...c,
              students: [newSt, ...(c.students || [])]
            };
          }
        }
        return c;
      });

      if (!foundMatching) {
        const vtuData = VTU_ALL_SEMESTERS_DATA[details.semester] || [];
        const newClasses = vtuData.slice(0, 4).map((sub, idx) => ({
          id: `cls-${details.semester.toLowerCase().replace(/\s+/g, '-')}-${idx}-${Date.now()}`,
          name: sub.name,
          code: sub.code,
          section: `${details.division.replace('Division ', '') || 'A'}`,
          department: details.branch,
          semester: details.semester,
          totalClassesConducted: 20,
          students: [
            {
              id: `st-reg-${Date.now()}-${idx}`,
              rollNo: details.rollNo.toUpperCase(),
              name: details.studentName,
              email: details.email || `${details.rollNo.toLowerCase()}@college.edu`,
              attended: 16
            }
          ],
          sessions: []
        }));
        updated = [...updated, ...newClasses];
      }

      saveStoredTeacherClasses(updated);
      return updated;
    });

    setPendingOnboardingSemester(null);
    setStudentOnboardingOpen(false);
    setPortalRole('student');
    setWelcomePopup({
      name: details.studentName,
      role: 'student',
      subtitle: `${details.rollNo} • ${details.semester}`,
      isFirstTime: true
    });
  };

  const handleClearStudentDetails = () => {
    const previousRollNo = settings.rollNo ? settings.rollNo.trim().toUpperCase() : '';

    try {
      localStorage.removeItem('attendtrack_student_profile');
      localStorage.removeItem('attendtrack_student_profile_completed');
    } catch (e) {}

    setIsStudentProfileCompleted(false);
    setSettings(prev => ({
      ...DEFAULT_SETTINGS,
      targetPercentage: prev.targetPercentage || DEFAULT_SETTINGS.targetPercentage
    }));

    if (previousRollNo) {
      setTeacherClasses(prevClasses => {
        const cleaned = prevClasses.map(c => ({
          ...c,
          students: (c.students || []).filter(
            st => !(st.id?.startsWith('st-reg-') && st.rollNo?.toUpperCase() === previousRollNo)
          )
        }));
        saveStoredTeacherClasses(cleaned);
        return cleaned;
      });
    }

    if (portalRole === 'student') {
      setPortalRole('selection');
    }

    showToast({
      type: 'info',
      title: 'Student Details Cleared',
      message: 'Your saved student name, USN, and profile details have been cleared.'
    });
  };

  // Teacher Daily Attendance Roll Call & Student Synchronization
  const handleTeacherTakeAttendance = ({ classId, date, topic, attendanceMap }) => {
    const targetClass = teacherClasses.find(c => c.id === classId);

    // 1. Update Teacher Classes state
    setTeacherClasses(prevClasses => {
      const updatedClasses = prevClasses.map(c => {
        if (c.id !== classId) return c;
        const updatedTotal = (c.totalClassesConducted || 0) + 1;
        const updatedStudents = (c.students || []).map(st => {
          const isPresent = attendanceMap[st.id] === true;
          return {
            ...st,
            attended: isPresent ? st.attended + 1 : st.attended
          };
        });

        const presentCount = Object.values(attendanceMap).filter(Boolean).length;
        const absentCount = (c.students || []).length - presentCount;

        const newSession = {
          id: `sess-${Date.now()}`,
          date,
          topic: topic || `Lecture #${updatedTotal}`,
          presentCount,
          absentCount,
          totalStudents: (c.students || []).length,
          attendanceMap
        };

        return {
          ...c,
          totalClassesConducted: updatedTotal,
          students: updatedStudents,
          sessions: [newSession, ...(c.sessions || [])]
        };
      });

      saveStoredTeacherClasses(updatedClasses);
      return updatedClasses;
    });

    // 2. Check if the current registered student is enrolled in this class and synchronize attendance
    if (targetClass) {
      const currentStudentInClass = (targetClass.students || []).find(
        st => (settings.rollNo && st.rollNo.toUpperCase() === settings.rollNo.toUpperCase()) ||
              (settings.studentName && st.name.toLowerCase() === settings.studentName.toLowerCase())
      );

      if (currentStudentInClass) {
        const isPresent = attendanceMap[currentStudentInClass.id] === true;
        const applyClassUpdate = (subList) => subList.map(sub => {
          const normSubCode = (sub.code || '').toUpperCase().replace(/\s+/g, '');
          const normClsCode = (targetClass.code || '').toUpperCase().replace(/\s+/g, '');
          const isCodeMatch = Boolean(normSubCode && normClsCode && normSubCode === normClsCode);
          const isNameMatch = !isCodeMatch && Boolean(
            sub.name && targetClass.name &&
            sub.name.toLowerCase().includes(targetClass.name.toLowerCase().slice(0, 10))
          );

          if (isCodeMatch || isNameMatch) {
            const updatedHistory = [
              {
                id: `h-daily-${Date.now()}`,
                type: isPresent ? 'present' : 'absent',
                date: new Date(date).toISOString(),
                note: `Faculty Roll Call: ${topic || 'Daily Lecture'} (Recorded by Teacher)`
              },
              ...(sub.history || [])
            ];
            return {
              ...sub,
              attended: isPresent ? sub.attended + 1 : sub.attended,
              total: sub.total + 1,
              lastTeacherUpdate: {
                date,
                topic,
                status: isPresent ? 'present' : 'absent'
              },
              history: updatedHistory
            };
          }
          return sub;
        });

        // Update active semester subjects if matching
        setSubjects(prevSubjects => {
          const updated = applyClassUpdate(prevSubjects);
          saveStoredSubjects(updated);
          return updated;
        });

        // Also update the class's semester inside semesterCache if different from active semester
        if (targetClass.semester && targetClass.semester !== currentSemester) {
          setSemesterCache(prevCache => {
            const cachedList = prevCache[targetClass.semester];
            if (!Array.isArray(cachedList) || cachedList.length === 0) return prevCache;
            const updatedCache = {
              ...prevCache,
              [targetClass.semester]: applyClassUpdate(cachedList)
            };
            try {
              localStorage.setItem('attendtrack_sem_cache_v2', JSON.stringify(updatedCache));
            } catch (e) {}
            return updatedCache;
          });
        }

        // Deliver automated faculty notification to Student Inbox!
        const facultyEmail = {
          id: `email-att-${Date.now()}`,
          toEmail: settings.studentEmail || `${(settings.rollNo || 'student').toLowerCase()}@college.edu`,
          from: `Faculty Roll Call <faculty.${targetClass.code.toLowerCase()}@college.edu>`,
          date: new Date().toISOString(),
          status: isPresent ? 'accepted' : 'rejected',
          subject: `Daily Attendance: ${targetClass.name} (${targetClass.code}) on ${date}`,
          message: `Dear ${settings.studentName || 'Student'},\n\nYour course faculty conducted daily roll call for ${targetClass.name} on ${date}.\n\nLecture Topic: "${topic || 'Daily Lecture Session'}"\nYour Attendance Status: ${isPresent ? 'PRESENT (✅)' : 'ABSENT (❌)'}\n\nYour attendance metrics and safe bunk calculations in ROOL CALL have been updated accordingly.`
        };

        setNotifications(prev => [facultyEmail, ...prev]);
      }
    }
  };

  // Edit Past Teacher Roll-Call Session & Sync Delta to Student Subjects
  const handleEditTeacherSession = ({ sessionId, classId, date, topic, attendanceMap }) => {
    const targetClass = teacherClasses.find(c => c.id === classId);
    const oldSession = (targetClass?.sessions || []).find(s => s.id === sessionId);

    setTeacherClasses(prevClasses => {
      const updated = prevClasses.map(c => {
        if (c.id !== classId) return c;
        const prevSess = (c.sessions || []).find(s => s.id === sessionId);
        if (!prevSess) return c;
        const updatedStudents = (c.students || []).map(st => {
          const wasPresent = prevSess.attendanceMap?.[st.id] === true;
          const nowPresent = attendanceMap[st.id] === true;
          const delta = (nowPresent ? 1 : 0) - (wasPresent ? 1 : 0);
          return {
            ...st,
            attended: Math.min(c.totalClassesConducted || 0, Math.max(0, st.attended + delta))
          };
        });
        const presentCount = Object.values(attendanceMap).filter(Boolean).length;
        const absentCount = (c.students || []).length - presentCount;
        return {
          ...c,
          students: updatedStudents,
          sessions: (c.sessions || []).map(s =>
            s.id === sessionId
              ? { ...s, date, topic, presentCount, absentCount, totalStudents: (c.students || []).length, attendanceMap }
              : s
          )
        };
      });
      saveStoredTeacherClasses(updated);
      return updated;
    });

    if (targetClass && oldSession) {
      const currentStudentInClass = (targetClass.students || []).find(
        st => (settings.rollNo && st.rollNo.toUpperCase() === settings.rollNo.toUpperCase()) ||
              (settings.studentName && st.name.toLowerCase() === settings.studentName.toLowerCase())
      );
      if (currentStudentInClass) {
        const wasPresent = oldSession.attendanceMap?.[currentStudentInClass.id] === true;
        const nowPresent = attendanceMap[currentStudentInClass.id] === true;
        const delta = (nowPresent ? 1 : 0) - (wasPresent ? 1 : 0);
        if (delta !== 0) {
          const applyDelta = (subList) => subList.map(sub => {
            const normSubCode = (sub.code || '').toUpperCase().replace(/\s+/g, '');
            const normClsCode = (targetClass.code || '').toUpperCase().replace(/\s+/g, '');
            const isCodeMatch = Boolean(normSubCode && normClsCode && normSubCode === normClsCode);
            const isNameMatch = !isCodeMatch && Boolean(
              sub.name && targetClass.name &&
              sub.name.toLowerCase().includes(targetClass.name.toLowerCase().slice(0, 10))
            );
            if (!isCodeMatch && !isNameMatch) return sub;
            return {
              ...sub,
              attended: Math.min(sub.total, Math.max(0, sub.attended + delta))
            };
          });
          setSubjects(prev => {
            const updated = applyDelta(prev);
            saveStoredSubjects(updated);
            return updated;
          });
        }
      }
    }
  };

  // Delete Past Teacher Roll-Call Session & Roll Back Student Attendance
  const handleDeleteTeacherSession = ({ classId, sessionId }) => {
    const targetClass = teacherClasses.find(c => c.id === classId);
    const oldSession = (targetClass?.sessions || []).find(s => s.id === sessionId);

    setTeacherClasses(prevClasses => {
      const updated = prevClasses.map(c => {
        if (c.id !== classId) return c;
        const prevSess = (c.sessions || []).find(s => s.id === sessionId);
        if (!prevSess) return c;
        const updatedTotal = Math.max(0, (c.totalClassesConducted || 0) - 1);
        const updatedStudents = (c.students || []).map(st => {
          const wasPresent = prevSess.attendanceMap?.[st.id] === true;
          return {
            ...st,
            attended: Math.min(updatedTotal, Math.max(0, st.attended - (wasPresent ? 1 : 0)))
          };
        });
        return {
          ...c,
          totalClassesConducted: updatedTotal,
          students: updatedStudents,
          sessions: (c.sessions || []).filter(s => s.id !== sessionId)
        };
      });
      saveStoredTeacherClasses(updated);
      return updated;
    });

    if (targetClass && oldSession) {
      const currentStudentInClass = (targetClass.students || []).find(
        st => (settings.rollNo && st.rollNo.toUpperCase() === settings.rollNo.toUpperCase()) ||
              (settings.studentName && st.name.toLowerCase() === settings.studentName.toLowerCase())
      );
      if (currentStudentInClass) {
        const wasPresent = oldSession.attendanceMap?.[currentStudentInClass.id] === true;
        const rollback = (subList) => subList.map(sub => {
          const normSubCode = (sub.code || '').toUpperCase().replace(/\s+/g, '');
          const normClsCode = (targetClass.code || '').toUpperCase().replace(/\s+/g, '');
          const isCodeMatch = Boolean(normSubCode && normClsCode && normSubCode === normClsCode);
          const isNameMatch = !isCodeMatch && Boolean(
            sub.name && targetClass.name &&
            sub.name.toLowerCase().includes(targetClass.name.toLowerCase().slice(0, 10))
          );
          if (!isCodeMatch && !isNameMatch) return sub;
          const nextTotal = Math.max(0, sub.total - 1);
          return {
            ...sub,
            attended: Math.min(nextTotal, Math.max(0, sub.attended - (wasPresent ? 1 : 0))),
            total: nextTotal
          };
        });
        setSubjects(prev => {
          const updated = rollback(prev);
          saveStoredSubjects(updated);
          return updated;
        });
      }
    }
  };

  const handlePasswordSuccess = () => {
    setIsTeacherAuthenticated(true);
    setPasswordModalOpen(false);
    if (!isTeacherProfileCompleted) {
      setTeacherOnboardingOpen(true);
    } else {
      setPortalRole('teacher');
      setWelcomePopup({
        name: teacherProfile.teacherName || 'Faculty',
        role: 'teacher',
        subtitle: `${teacherProfile.subjectCode ? teacherProfile.subjectCode + ' • ' : ''}${teacherProfile.department || 'Faculty Command'}`,
        isFirstTime: false
      });
    }
  };

  const handleTeacherOnboardingSubmit = (details) => {
    setTeacherProfile(details);
    try {
      localStorage.setItem('attendtrack_teacher_profile', JSON.stringify(details));
      localStorage.setItem('attendtrack_teacher_profile_completed', 'true');
    } catch (e) {}
    setIsTeacherProfileCompleted(true);
    setTeacherOnboardingOpen(false);
    setPortalRole('teacher');
    setWelcomePopup({
      name: details.teacherName,
      role: 'teacher',
      subtitle: `${details.subjectCode ? details.subjectCode + ' • ' : ''}${details.department}`,
      isFirstTime: true
    });
  };

  const handleClearTeacherDetails = () => {
    try {
      localStorage.removeItem('attendtrack_teacher_profile');
      localStorage.removeItem('attendtrack_teacher_profile_completed');
    } catch (e) {}
    setIsTeacherProfileCompleted(false);
    setTeacherProfile({
      teacherName: '',
      subjectCode: '',
      teacherEmail: '',
      department: 'Computer Science & Engineering (CSE)',
      collegeName: ''
    });
    if (portalRole === 'teacher') {
      setPortalRole('selection');
    }
    showToast({
      type: 'info',
      title: 'Teacher Profile Cleared',
      message: 'Your saved faculty name, subject code, and profile details have been cleared.'
    });
  };

  const handleLockTeacherPortal = () => {
    setIsTeacherAuthenticated(false);
    setPortalRole('selection');
  };

  // Student Enrollment & Document Submission Handler
  const handleSubmitEnrollment = (newEnrollment) => {
    setEnrollments(prev => [newEnrollment, ...prev]);

    const receiptEmail = {
      id: `notif-${Date.now()}`,
      toEmail: newEnrollment.email,
      from: 'College Academic Directorate <admissions@college.edu>',
      subject: `Received: ${newEnrollment.docType} for ${newEnrollment.semester} (${newEnrollment.division})`,
      date: new Date().toISOString(),
      status: 'pending',
      message: `Dear ${newEnrollment.studentName},\n\nYour submission for "${newEnrollment.docType}" has been received and routed to ${newEnrollment.assignedSir || 'your subject faculty'}.\n\nAcademic Details:\n- Roll No: ${newEnrollment.rollNo}\n- Year: ${newEnrollment.year}\n- Semester: ${newEnrollment.semester}\n- Branch: ${newEnrollment.branch}\n- Division: ${newEnrollment.division}${newEnrollment.subjectName ? `\n- Subject: ${newEnrollment.subjectName} (${newEnrollment.subjectCode})` : ''}\n- Assigned Faculty: ${newEnrollment.assignedSir || 'Respected Subject Sir'}\n\nYour assigned faculty will review the attached document proof. You will receive an official notification email once accepted or rejected.`
    };

    setNotifications(prev => [receiptEmail, ...prev]);
  };

  // Teacher Review & Automated Email Dispatcher
  const handleReviewEnrollment = (enrollmentId, newStatus, remarks, condonationCredits = 0) => {
    const targetItem = enrollments.find(item => item.id === enrollmentId);
    if (!targetItem) return;

    const credits = newStatus === 'accepted' ? Math.max(0, parseInt(condonationCredits, 10) || 0) : 0;
    const reviewedItem = {
      ...targetItem,
      status: newStatus,
      teacherRemarks: remarks,
      condonationCredits: credits,
      reviewedAt: new Date().toISOString(),
      reviewedBy: teacherProfile.teacherName
        ? `${teacherProfile.teacherName}${teacherProfile.subjectCode ? ` (${teacherProfile.subjectCode})` : ''}`
        : 'Department Faculty'
    };

    setEnrollments(prev => prev.map(item => (item.id === enrollmentId ? reviewedItem : item)));

    // Apply condonation credits to Teacher rosters & matching Student subjects when granted
    if (newStatus === 'accepted' && credits > 0) {
      const targetRoll = (reviewedItem.rollNo || '').toUpperCase();
      const targetSubjectCode = (reviewedItem.subjectCode || '').toUpperCase();
      const hasSpecificSubject = Boolean(targetSubjectCode && targetSubjectCode !== 'ALL');

      setTeacherClasses(prevClasses => {
        const updatedClasses = prevClasses.map(c => {
          if (hasSpecificSubject && (c.code || '').toUpperCase() !== targetSubjectCode) {
            return c;
          }
          return {
            ...c,
            students: (c.students || []).map(st => {
              if (st.rollNo.toUpperCase() !== targetRoll) return st;
              return {
                ...st,
                attended: Math.min(c.totalClassesConducted || st.attended + credits, st.attended + credits)
              };
            })
          };
        });
        saveStoredTeacherClasses(updatedClasses);
        return updatedClasses;
      });

      const isCurrentStudent =
        (settings.rollNo && settings.rollNo.toUpperCase() === targetRoll) ||
        (settings.studentEmail && reviewedItem.email && settings.studentEmail.toLowerCase() === reviewedItem.email.toLowerCase());

      if (isCurrentStudent) {
        const distributeCredits = (subList) => {
          if (hasSpecificSubject) {
            const matchIdx = subList.findIndex(
              (s) => (s.code || '').toUpperCase() === targetSubjectCode
            );
            if (matchIdx !== -1) {
              return subList.map((s, idx) => {
                if (idx !== matchIdx) return s;
                const gap = Math.max(0, s.total - s.attended);
                const add = Math.min(credits, gap > 0 ? gap : credits);
                return {
                  ...s,
                  attended: s.attended + add,
                  history: [
                    ...(s.history || []),
                    ...Array.from({ length: add }, (_, i) => ({
                      id: `h-cond-${Date.now()}-${idx}-${i}`,
                      type: 'present',
                      date: new Date().toISOString(),
                      note: `Faculty Condonation Credit (${reviewedItem.docType})`
                    }))
                  ]
                };
              });
            }
          }

          let remaining = credits;
          // Prioritize subjects with missed classes (lowest percentage first)
          const indexed = subList.map((s, idx) => ({
            idx,
            pct: s.total > 0 ? s.attended / s.total : 1,
            gap: Math.max(0, s.total - s.attended)
          })).sort((a, b) => a.pct - b.pct);

          const addMap = {};
          indexed.forEach(({ idx, gap }) => {
            if (remaining <= 0 || gap <= 0) return;
            const add = Math.min(remaining, gap);
            addMap[idx] = add;
            remaining -= add;
          });

          return subList.map((s, idx) => {
            const add = addMap[idx] || 0;
            if (add === 0) return s;
            return {
              ...s,
              attended: s.attended + add,
              history: [
                ...(s.history || []),
                ...Array.from({ length: add }, (_, i) => ({
                  id: `h-cond-${Date.now()}-${idx}-${i}`,
                  type: 'present',
                  date: new Date().toISOString(),
                  note: `Faculty Condonation Credit (${reviewedItem.docType})`
                }))
              ]
            };
          });
        };

        setSubjects(prev => {
          const updated = distributeCredits(prev);
          saveStoredSubjects(updated);
          return updated;
        });
      }
    }

    const decisionEmail = {
      id: `email-${Date.now()}`,
      toEmail: reviewedItem.email,
      from: 'Academic Verification Board <dean.academics@college.edu>',
      date: new Date().toISOString(),
      status: newStatus,
      subject: newStatus === 'accepted'
        ? `✅ APPROVED: ${reviewedItem.docType} for ${reviewedItem.semester} (${reviewedItem.division})`
        : `❌ REJECTED: ${reviewedItem.docType} for ${reviewedItem.semester} (${reviewedItem.division})`,
      message: newStatus === 'accepted'
        ? `Dear ${reviewedItem.studentName},\n\nWe are pleased to inform you that your application for "${reviewedItem.docType}" in ${reviewedItem.semester} - ${reviewedItem.division} (${reviewedItem.branch}) has been ACCEPTED by your department faculty.${credits > 0 ? `\n\nCondonation Credits Applied: +${credits} attended class(es)` : ''}\n\nFaculty Remarks: "${remarks}"\n\nYour attendance condonation record has been granted and updated in the official college portal.`
        : `Dear ${reviewedItem.studentName},\n\nYour submission for "${reviewedItem.docType}" in ${reviewedItem.semester} - ${reviewedItem.division} (${reviewedItem.branch}) was REJECTED upon faculty inspection.\n\nFaculty Reason: "${remarks}"\n\nPlease re-upload a clear, verified certificate document or consult your department head.`
    };

    setNotifications(prev => [decisionEmail, ...prev]);
  };

  // Load VTU Semester Scheme Handler from Analyzer Modal
  const handleLoadVTUSemester = (newSubjects, semName) => {
    const updatedCache = {
      ...semesterCache,
      [currentSemester]: subjects,
      [semName]: newSubjects
    };
    setSemesterCache(updatedCache);
    try {
      localStorage.setItem('attendtrack_sem_cache_v2', JSON.stringify(updatedCache));
    } catch (e) {}
    setSubjects(newSubjects);
    setSettings(prev => ({
      ...prev,
      semester: semName,
      targetPercentage: 85,
      collegeName: prev.collegeName || 'VTU Affiliated Engineering Institute'
    }));
  };

  // Action handlers for student attendance
  const handleMarkPresent = (subjectId) => {
    setSubjects(prev => prev.map(s => {
      if (s.id !== subjectId) return s;
      const historyItem = { id: `h-${Date.now()}`, type: 'present', date: new Date().toISOString() };
      return {
        ...s,
        attended: s.attended + 1,
        total: s.total + 1,
        history: [...(s.history || []), historyItem]
      };
    }));
  };

  const handleMarkAbsent = (subjectId) => {
    setSubjects(prev => prev.map(s => {
      if (s.id !== subjectId) return s;
      const historyItem = { id: `h-${Date.now()}`, type: 'absent', date: new Date().toISOString() };
      return {
        ...s,
        total: s.total + 1,
        history: [...(s.history || []), historyItem]
      };
    }));
  };

  const handleUndo = (subjectId) => {
    setSubjects(prev => prev.map(s => {
      if (s.id !== subjectId || !s.history || s.history.length === 0) return s;
      const last = s.history[s.history.length - 1];
      const newHistory = s.history.slice(0, -1);
      if (last.type === 'present') {
        return {
          ...s,
          attended: Math.max(0, s.attended - 1),
          total: Math.max(0, s.total - 1),
          history: newHistory
        };
      } else {
        return {
          ...s,
          total: Math.max(0, s.total - 1),
          history: newHistory
        };
      }
    }));
  };

  const handleAddCatalogSubject = (catalogSub, sourceSem) => {
    const alreadyAdded = subjects.some(
      (s) => s.code && catalogSub.code && s.code.toUpperCase() === catalogSub.code.toUpperCase()
    );
    if (alreadyAdded) {
      showToast({
        type: 'info',
        title: 'Already Tracked',
        message: `${catalogSub.name} (${catalogSub.code}) is already in ${currentSemester}.`
      });
      return;
    }

    const newSub = {
      id: `vtu-pick-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: catalogSub.name,
      code: catalogSub.code,
      category: catalogSub.category || 'Core Theory',
      attended: catalogSub.attended ?? 0,
      total: catalogSub.total ?? 0,
      color: catalogSub.color || '#6366f1',
      notes: `${sourceSem} (${catalogSub.code})`,
      history: []
    };
    setSubjects((prev) => [...prev, newSub]);
    showToast({
      type: 'success',
      title: 'Subject Added',
      message: `Added ${catalogSub.name} (${sourceSem}) to ${currentSemester}.`
    });
  };

  const handleSaveSubject = (savedSubject) => {
    setSubjects(prev => {
      const exists = prev.some(s => s.id === savedSubject.id);
      if (exists) {
        return prev.map(s => (s.id === savedSubject.id ? { ...s, ...savedSubject } : s));
      } else {
        return [...prev, savedSubject];
      }
    });
    setEditingSubject(null);
  };

  const handleDeleteSubject = (subjectId) => {
    const sub = subjects.find(s => s.id === subjectId);
    setConfirmSubjectToDelete(sub || { id: subjectId, name: 'this course' });
  };

  const handleConfirmDeleteSubject = () => {
    if (!confirmSubjectToDelete) return;
    setSubjects(prev => prev.filter(s => s.id !== confirmSubjectToDelete.id));
    showToast({ type: 'info', title: 'Course Removed', message: `Removed "${confirmSubjectToDelete.name}" from tracking.` });
    setConfirmSubjectToDelete(null);
  };

  const handleResetData = () => {
    try {
      localStorage.removeItem('attendtrack_student_profile');
      localStorage.removeItem('attendtrack_student_profile_completed');
    } catch (e) {}
    setIsStudentProfileCompleted(false);
    setSubjects(INITIAL_SUBJECTS);
    setSettings(DEFAULT_SETTINGS);
    setTimetableBySem({});
    setTeacherClasses(ensureAllSemestersClasses(INITIAL_CLASSES));
    setSemesterCache({ 'Semester 4': INITIAL_SUBJECTS });
    showToast({ type: 'info', title: 'Demo Data Reset', message: 'App records have been reset to demo defaults.' });
  };

  const handleImportData = (newSubjects, newSettings, fullParsed = {}) => {
    setSubjects(newSubjects);
    if (newSettings) setSettings(newSettings);
    if (fullParsed.semesterCache && typeof fullParsed.semesterCache === 'object') {
      setSemesterCache(fullParsed.semesterCache);
      try {
        localStorage.setItem('attendtrack_sem_cache_v2', JSON.stringify(fullParsed.semesterCache));
      } catch (e) {}
    }
    if (fullParsed.timetable && typeof fullParsed.timetable === 'object') {
      updateCurrentTimetable(fullParsed.timetable);
    }
    if (Array.isArray(fullParsed.teacherClasses)) {
      setTeacherClasses(fullParsed.teacherClasses);
    }
    if (Array.isArray(fullParsed.enrollments)) {
      setEnrollments(fullParsed.enrollments);
    }
    if (Array.isArray(fullParsed.notifications)) {
      setNotifications(fullParsed.notifications);
    }
    if (fullParsed.teacherProfile && typeof fullParsed.teacherProfile === 'object') {
      setTeacherProfile(fullParsed.teacherProfile);
      try {
        localStorage.setItem('attendtrack_teacher_profile', JSON.stringify(fullParsed.teacherProfile));
        if (fullParsed.teacherProfile.teacherName) {
          localStorage.setItem('attendtrack_teacher_profile_completed', 'true');
          setIsTeacherProfileCompleted(true);
        }
      } catch (e) {}
    }
  };

  // Global Escape key support for keyboard-only modal dismissal
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (welcomePopup) { setWelcomePopup(null); return; }
      if (profileModalOpen) { setProfileModalOpen(false); return; }
      if (settingsModalOpen) { setSettingsModalOpen(false); return; }
      if (whatIfModalOpen) { setWhatIfModalOpen(false); return; }
      if (addModalOpen) { setAddModalOpen(false); setEditingSubject(null); return; }
      if (enrollmentModalOpen) { setEnrollmentModalOpen(false); return; }
      if (inboxModalOpen) { setInboxModalOpen(false); return; }
      if (vtuModalOpen) { setVtuModalOpen(false); return; }
      if (passwordModalOpen) { setPasswordModalOpen(false); return; }
      if (confirmSubjectToDelete) { setConfirmSubjectToDelete(null); return; }
      if (studentOnboardingOpen && isStudentProfileCompleted) { setStudentOnboardingOpen(false); return; }
      if (teacherOnboardingOpen && isTeacherProfileCompleted) { setTeacherOnboardingOpen(false); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    welcomePopup, profileModalOpen, settingsModalOpen, whatIfModalOpen, addModalOpen,
    enrollmentModalOpen, inboxModalOpen, vtuModalOpen, passwordModalOpen,
    confirmSubjectToDelete, studentOnboardingOpen, isStudentProfileCompleted,
    teacherOnboardingOpen, isTeacherProfileCompleted
  ]);

  const filteredSubjects = subjects.filter(s => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = s.name.toLowerCase().includes(q);
      const matchCode = s.code && s.code.toLowerCase().includes(q);
      const matchCat = s.category && s.category.toLowerCase().includes(q);
      if (!matchName && !matchCode && !matchCat) return false;
    }
    if (filterShortageOnly) {
      const m = calculateAttendance(s.attended, s.total, getSubjectTarget(s, settings.targetPercentage));
      return m.isShortage;
    }
    return true;
  });

  return (
    <div 
      data-design={designTheme}
      className={`min-h-screen relative flex flex-col selection:bg-indigo-600 selection:text-white design-transition ${
        designTheme === 'supernova'
          ? 'theme-supernova text-[#3b0764] font-sans antialiased'
          : designTheme === 'cosmic-pop'
            ? 'theme-cosmic-pop text-slate-100 font-sans antialiased'
            : 'theme-galaxy text-slate-100'
      }`}
    >
      {/* Skip Link for Keyboard & Screen Reader Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-cyan-400 focus:text-[#090b1a] focus:font-black focus:text-xs focus:shadow-xl"
      >
        Skip to main content
      </a>
      
      {/* Background: Galaxy | Cosmic Pop | Supernova Pastel */}
      {designTheme === 'galaxy' ? (
        <GalaxyBackground />
      ) : designTheme === 'supernova' ? (
        <SupernovaBackground />
      ) : (
        <CosmicPopBackground />
      )}

      {portalRole === 'selection' ? (
        /* ================= STARTING SELECTION SCREEN ================= */
        <PortalSelectionScreen 
          onSelectRole={handleRoleSelect} 
          designTheme={designTheme}
          onToggleDesign={handleToggleDesign}
          fontScale={fontScale}
          onChangeFontScale={handleChangeFontScale}
          studentName={savedStudentName}
          studentRollNo={isStudentProfileCompleted ? (settings.rollNo || '') : ''}
        />
      ) : (
        /* ================= MAIN APPLICATION VIEW ================= */
        <>
          {/* Top Navigation Bar */}
          <Navbar
            portalRole={portalRole}
            setPortalRole={handleRoleSelect}
            onResetToSelection={() => setPortalRole('selection')}
            overallPercentage={overallMetrics.formattedPercentage}
            isShortage={overallMetrics.isShortage}
            onOpenSettings={() => setSettingsModalOpen(true)}
            onOpenWhatIf={() => { setWhatIfInitialSubject(null); setWhatIfModalOpen(true); }}
            onOpenAddModal={() => { setEditingSubject(null); setAddModalOpen(true); }}
            onOpenEnrollmentModal={() => setEnrollmentModalOpen(true)}
            onOpenInboxModal={() => setInboxModalOpen(true)}
            onOpenVTUModal={() => setVtuModalOpen(true)}
            onOpenProfile={() => setProfileModalOpen(true)}
            unreadEmailCount={notifications.length}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            designTheme={designTheme}
            onToggleDesign={handleToggleDesign}
            fontScale={fontScale}
            onChangeFontScale={handleChangeFontScale}
          />

          {/* Main Content Area */}
          <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 z-10">
            
            {portalRole === 'teacher' ? (
              /* ================= TEACHER / FACULTY PORTAL ================= */
              <div>
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
                      <span>Faculty Shortage & Roster Command</span>
                      <Sparkles className="w-5 h-5 text-purple-400" />
                    </h1>
                    <p className="text-xs sm:text-sm text-indigo-300">
                      {teacherProfile.teacherName ? (
                        <>
                          <strong className="text-white font-semibold">{teacherProfile.teacherName}</strong>
                          {teacherProfile.subjectCode && <span> • Subject Code: <span className="text-cyan-300 font-mono font-bold">{teacherProfile.subjectCode}</span></span>}
                          {teacherProfile.department && <span> • {teacherProfile.department}</span>}
                        </>
                      ) : (
                        'Track course attendance, take daily roll-call, review medical certificates, and generate detention lists'
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      onClick={() => setProfileModalOpen(true)}
                      className="text-xs font-bold px-3 py-1.5 rounded-2xl bg-cyan-950/80 hover:bg-cyan-900 text-cyan-200 border border-cyan-500/40 flex items-center gap-1.5 transition-colors"
                      title="View Teacher / Faculty Profile"
                    >
                      <User className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Teacher Profile</span>
                    </button>
                    <button
                      onClick={() => setTeacherOnboardingOpen(true)}
                      className="text-xs font-bold px-3 py-1.5 rounded-2xl bg-indigo-950/80 hover:bg-indigo-900 text-indigo-200 border border-indigo-500/40 flex items-center gap-1.5 transition-colors"
                      title="Edit Faculty Profile Details"
                    >
                      <User className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Edit Details</span>
                    </button>
                    <button
                      onClick={() => setVtuModalOpen(true)}
                      className="text-xs font-bold px-3 py-1.5 rounded-2xl bg-amber-950/80 hover:bg-amber-900 text-amber-300 border border-amber-500/40 flex items-center gap-1.5 transition-colors"
                      title="Inspect VTU Curriculum Schemes"
                    >
                      <School className="w-3.5 h-3.5 text-amber-400" />
                      <span>VTU Guidelines</span>
                    </button>

                    <button
                      onClick={handleLockTeacherPortal}
                      className="text-xs font-bold px-3 py-1.5 rounded-2xl bg-purple-950/80 hover:bg-purple-900 text-purple-300 border border-purple-500/40 flex items-center gap-1.5 transition-colors"
                      title="Lock Faculty Access"
                    >
                      <Lock className="w-3.5 h-3.5 text-purple-400" />
                      <span>Lock Portal</span>
                    </button>

                    <span className="text-xs font-bold px-3.5 py-1.5 rounded-2xl bg-rose-950/80 text-rose-300 border border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.35)]">
                      Detention Cutoff: <strong className="text-rose-400 font-extrabold">{settings.targetPercentage}%</strong>
                    </span>
                  </div>
                </div>

                <TeacherPortal
                  classes={teacherClasses}
                  onUpdateClasses={setTeacherClasses}
                  targetPercentage={settings.targetPercentage}
                  enrollments={enrollments}
                  onReviewEnrollment={handleReviewEnrollment}
                  onTakeAttendance={handleTeacherTakeAttendance}
                  onEditSession={handleEditTeacherSession}
                  onDeleteSession={handleDeleteTeacherSession}
                  showToast={showToast}
                  designTheme={designTheme}
                  initialSubjectCode={teacherProfile.subjectCode}
                  initialSemester={currentSemester}
                  teacherProfile={teacherProfile}
                />
              </div>
            ) : (
              /* ================= STUDENT PORTAL ================= */
              <div>
                {/* Student Welcome Header */}
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
                      <span>Student Attendance Nebula</span>
                      <Sparkles className="w-5 h-5 text-cyan-400" />
                    </h1>
                    <p className="text-xs sm:text-sm text-indigo-300">
                      <strong className="text-white font-semibold">{settings.studentName || 'Student'}</strong>
                      {settings.rollNo && <span> • USN: <span className="text-cyan-300 font-mono font-bold">{settings.rollNo}</span></span>}
                      {settings.branch && <span> • {settings.branch}</span>}
                      {settings.division && <span> ({settings.division})</span>}
                      <span> • {currentSemester}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {/* View Student Profile Button */}
                    <button
                      onClick={() => setProfileModalOpen(true)}
                      className="text-xs font-bold px-3 py-1.5 rounded-2xl bg-cyan-950/80 hover:bg-cyan-900 text-cyan-200 border border-cyan-500/40 flex items-center gap-1.5 transition-colors"
                      title="View Student Profile"
                    >
                      <User className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Student Profile</span>
                    </button>

                    {/* Edit Student Details Button */}
                    <button
                      onClick={() => setStudentOnboardingOpen(true)}
                      className="text-xs font-bold px-3 py-1.5 rounded-2xl bg-indigo-950/80 hover:bg-indigo-900 text-indigo-200 border border-indigo-500/40 flex items-center gap-1.5 transition-colors"
                      title="Edit your Student Profile & Academic Details"
                    >
                      <User className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Edit Details</span>
                    </button>

                    {/* VTU Preset Trigger */}
                    <button
                      onClick={() => setVtuModalOpen(true)}
                      className="text-xs font-bold px-3.5 py-1.5 rounded-2xl bg-amber-950/80 hover:bg-amber-900 text-amber-300 border border-amber-500/40 flex items-center gap-1.5 shadow-[0_0_12px_rgba(245,158,11,0.25)] transition-all hover:scale-105"
                    >
                      <School className="w-3.5 h-3.5 text-amber-400" />
                      <span>VTU Schemes</span>
                    </button>

                    {/* Direct Button for Uploading Doc */}
                    <button
                      onClick={() => setEnrollmentModalOpen(true)}
                      className="text-xs font-bold px-3.5 py-1.5 rounded-2xl bg-indigo-950/80 hover:bg-indigo-900 text-cyan-300 border border-cyan-500/40 flex items-center gap-1.5 shadow-[0_0_12px_rgba(6,182,212,0.3)] transition-all hover:scale-105"
                    >
                      <FileText className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Enroll / Upload Proof</span>
                    </button>

                    <button
                      onClick={() => setInboxModalOpen(true)}
                      className="text-xs font-bold px-3 py-1.5 rounded-2xl bg-purple-950/80 hover:bg-purple-900 text-purple-300 border border-purple-500/40 flex items-center gap-1.5 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-purple-400" />
                      <span>Email Inbox ({notifications.length})</span>
                    </button>

                    <span className="text-xs font-bold px-3.5 py-1.5 rounded-2xl bg-indigo-950/80 text-cyan-300 border border-indigo-500/40 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                      Target: <strong className="text-white font-black">{settings.targetPercentage}%</strong>
                    </span>
                  </div>
                </div>

                {/* 🌟 Dynamic Semester Switcher Pill Bar (According to Sem Give Subject) 🌟 */}
                <div className="mb-6 galaxy-card p-4 rounded-3xl">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-cyan-400" />
                        <span>Active Semester: <strong className="text-white underline">{currentSemester}</strong></span>
                      </span>
                      <span className="text-[11px] text-slate-400 hidden sm:inline">
                        (Click any semester to load its official subjects & attendance)
                      </span>
                    </div>

                    <span className="text-[11px] text-indigo-300 font-bold">
                      {filteredSubjects.length} Courses in {currentSemester}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {ALL_SEMESTERS.map((sem, idx) => {
                      const isSelected = !viewingAllSemesters && currentSemester === sem;
                      return (
                        <button
                          key={sem}
                          onClick={() => {
                            setViewingAllSemesters(false);
                            handleSelectSemester(sem);
                          }}
                          className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all flex-shrink-0 flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.5)] border border-cyan-400/50 scale-[1.02]'
                              : 'bg-[#090b1c] text-slate-300 hover:text-white border border-indigo-500/20 hover:border-cyan-500/40'
                          }`}
                        >
                          <span>Sem {idx + 1}</span>
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-ping" />}
                        </button>
                      );
                    })}
                    <button
                      onClick={() => {
                        setViewingAllSemesters(true);
                        setActiveTab('subjects');
                      }}
                      className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all flex-shrink-0 flex items-center gap-1.5 ${
                        viewingAllSemesters
                          ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)] border border-cyan-400/50 scale-[1.02]'
                          : 'bg-[#090b1c] text-cyan-300 hover:text-white border border-cyan-500/30 hover:border-cyan-400'
                      }`}
                    >
                      <span>All Sems (Subjects)</span>
                    </button>
                  </div>
                </div>

                {/* Enrollment & Verification Summary Pill */}
                {enrollments.length > 0 && (
                  <div className="mb-6 p-4 rounded-3xl galaxy-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-indigo-500/30">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-2xl bg-indigo-950 text-cyan-400 border border-indigo-500/30">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-bold text-sm text-white block">
                          Document Verification & Exemption Status
                        </span>
                        <span className="text-xs text-slate-300">
                          {enrollments.filter(e => e.status === 'accepted').length} Approved • {enrollments.filter(e => e.status === 'rejected').length} Rejected • {enrollments.filter(e => e.status === 'pending').length} Pending Review
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEnrollmentModalOpen(true)}
                        className="px-3.5 py-1.5 text-xs font-bold rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30"
                      >
                        Inspect Proofs
                      </button>
                      <button
                        onClick={() => setInboxModalOpen(true)}
                        className="px-3.5 py-1.5 text-xs font-bold rounded-xl bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_10px_rgba(168,85,247,0.4)]"
                      >
                        Check Emails
                      </button>
                    </div>
                  </div>
                )}

                {/* Shortage Risk Alert Banner */}
                <ShortageAlertBanner
                  subjects={subjects}
                  targetPercentage={settings.targetPercentage}
                  overallMetrics={overallMetrics}
                  onOpenWhatIf={() => { setWhatIfInitialSubject(null); setWhatIfModalOpen(true); }}
                />

                {/* Top Summary Metrics */}
                <SummaryCards
                  overallMetrics={overallMetrics}
                  totalAttended={totalAttended}
                  totalClasses={totalClasses}
                  targetPercentage={settings.targetPercentage}
                  totalSafeBunks={totalSafeBunks}
                  shortageCount={shortageCount}
                  subjectCount={subjects.length}
                  filterShortageOnly={filterShortageOnly}
                  setFilterShortageOnly={setFilterShortageOnly}
                />

                {/* Student Navigation Sub-Tabs: Courses | Timetable | Analytics & Calendar | Faculty Daily Logs */}
                <div className="flex items-center gap-2 mb-6 border-b border-indigo-500/20 pb-3 flex-wrap">
                  <button
                    onClick={() => setActiveTab('subjects')}
                    className={`px-4 py-2 text-xs font-bold rounded-2xl transition-all flex items-center gap-2 ${
                      activeTab === 'subjects'
                        ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                        : 'galaxy-card text-slate-300 hover:text-white'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>My Courses & Shortage ({subjects.length})</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('timetable')}
                    className={`px-4 py-2 text-xs font-bold rounded-2xl transition-all flex items-center gap-2 ${
                      activeTab === 'timetable'
                        ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                        : 'galaxy-card text-slate-300 hover:text-white'
                    }`}
                  >
                    <Layers className="w-4 h-4" />
                    <span>Weekly Timetable</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('analytics')}
                    className={`px-4 py-2 text-xs font-bold rounded-2xl transition-all flex items-center gap-2 ${
                      activeTab === 'analytics'
                        ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                        : 'galaxy-card text-slate-300 hover:text-white'
                    }`}
                  >
                    <BarChart3 className="w-4 h-4 text-cyan-300" />
                    <span>Analytics &amp; Calendar</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('faculty-logs')}
                    className={`px-4 py-2 text-xs font-bold rounded-2xl transition-all flex items-center gap-2 ${
                      activeTab === 'faculty-logs'
                        ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                        : 'galaxy-card text-slate-300 hover:text-white'
                    }`}
                  >
                    <CalendarCheck className="w-4 h-4 text-cyan-300" />
                    <span>Faculty Daily Roll-Calls</span>
                  </button>
                </div>

                {/* Student Tab View Routing */}
                {activeTab === 'timetable' ? (
                  <TimetableTab
                    subjects={subjects}
                    timetable={timetable}
                    onUpdateTimetable={updateCurrentTimetable}
                    onMarkPresent={handleMarkPresent}
                    onMarkAbsent={handleMarkAbsent}
                    targetPercentage={settings.targetPercentage}
                  />
                ) : activeTab === 'analytics' ? (
                  <AnalyticsTab
                    subjects={subjects}
                    targetPercentage={settings.targetPercentage}
                    teacherClasses={teacherClasses}
                    settings={settings}
                  />
                ) : activeTab === 'faculty-logs' ? (
                  /* ================= FACULTY DAILY ATTENDANCE LOG FOR STUDENT ================= */
                  <div className="space-y-4">
                    <div className="galaxy-card p-5 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-indigo-950 text-cyan-300 border border-indigo-500/30">
                            {settings.rollNo || 'USN'}
                          </span>
                          <h3 className="text-base font-black text-white flex items-center gap-2">
                            <span>Faculty Daily Roll-Call History</span>
                            <Sparkles className="w-4 h-4 text-cyan-400" />
                          </h3>
                        </div>
                        <p className="text-xs text-indigo-300 mt-1">
                          Date-by-date attendance records submitted by teachers in the Faculty Portal. Synchronized in real-time.
                        </p>
                      </div>

                      <div className="text-xs font-bold text-slate-300">
                        Student: <span className="text-white font-extrabold">{settings.studentName}</span> • <span className="text-cyan-300">{currentSemester}</span>
                      </div>
                    </div>

                    {(() => {
                      // Collect all daily sessions where current student was marked
                      const studentSessions = [];
                      teacherClasses.forEach(cls => {
                        const stObj = (cls.students || []).find(
                          st => st.rollNo.toUpperCase() === (settings.rollNo || '').toUpperCase() ||
                                st.name.toLowerCase() === (settings.studentName || '').toLowerCase()
                        );
                        if (stObj) {
                          (cls.sessions || []).forEach(sess => {
                            if (sess.attendanceMap && sess.attendanceMap[stObj.id] !== undefined) {
                              studentSessions.push({
                                id: `${sess.id}-${cls.id}`,
                                date: sess.date,
                                courseName: cls.name,
                                courseCode: cls.code,
                                section: cls.section,
                                topic: sess.topic,
                                isPresent: sess.attendanceMap[stObj.id] === true
                              });
                            }
                          });
                        }
                      });

                      // Also collect subject history notes from faculty
                      subjects.forEach(sub => {
                        (sub.history || []).forEach(h => {
                          if (h.note && h.note.includes('Faculty') && !studentSessions.some(ss => ss.date === h.date.slice(0, 10) && ss.courseCode === sub.code)) {
                            studentSessions.push({
                              id: h.id,
                              date: h.date.slice(0, 10),
                              courseName: sub.name,
                              courseCode: sub.code,
                              section: settings.division || 'A',
                              topic: h.note,
                              isPresent: h.type === 'present'
                            });
                          }
                        });
                      });

                      studentSessions.sort((a, b) => new Date(b.date) - new Date(a.date));

                      if (studentSessions.length === 0) {
                        return (
                          <div className="py-16 text-center galaxy-card rounded-3xl p-8">
                            <CalendarCheck className="w-12 h-12 mx-auto text-indigo-400 mb-2 opacity-50" />
                            <p className="font-bold text-white text-sm">No Daily Faculty Attendance Recorded Yet</p>
                            <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-4">
                              When your course teacher opens the Faculty Portal and takes daily roll call, your official daily attendance records will be displayed here.
                            </p>
                            <button
                              onClick={() => handleRoleSelect('teacher')}
                              className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-600 text-white hover:bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                            >
                              Go to Teacher Portal & Take Attendance
                            </button>
                          </div>
                        );
                      }

                      return (
                        <div className="grid grid-cols-1 gap-3">
                          {studentSessions.map((sess) => (
                            <div
                              key={sess.id}
                              className={`p-4 rounded-3xl border transition-all galaxy-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                                sess.isPresent
                                  ? 'border-emerald-500/30 bg-emerald-950/10'
                                  : 'border-rose-500/30 bg-rose-950/10'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-white shadow-md ${
                                  sess.isPresent ? 'bg-emerald-600 shadow-[0_0_12px_#10b981]' : 'bg-rose-600 shadow-[0_0_12px_#f43f5e]'
                                }`}>
                                  {sess.isPresent ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
                                </div>

                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-bold text-white text-sm">
                                      {sess.courseName}
                                    </span>
                                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-indigo-950 text-cyan-300 border border-indigo-500/30">
                                      {sess.courseCode}
                                    </span>
                                  </div>
                                  <p className="text-xs text-slate-300 mt-0.5">
                                    {sess.topic}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-3 self-end sm:self-center">
                                <span className="font-mono text-xs text-slate-400">
                                  📅 {sess.date}
                                </span>
                                <span className={`text-xs font-black px-3 py-1 rounded-full border ${
                                  sess.isPresent
                                    ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                                    : 'bg-rose-950 text-rose-300 border-rose-500/50 shadow-[0_0_10px_rgba(244,63,94,0.3)]'
                                }`}>
                                  {sess.isPresent ? '✓ PRESENT' : '✗ ABSENT'}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      );
                    })()}
                  </div>
                ) : (
                  <div>
                    {/* Search & Shortage Filter */}
                    <div className="mb-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <div className="relative flex-1 max-w-md">
                        <Search className="w-4 h-4 text-indigo-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder={viewingAllSemesters ? 'Search subjects across all semesters...' : `Search course in ${currentSemester}...`}
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 text-xs rounded-2xl border border-indigo-500/30 bg-[#090b1c]/90 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-[0_0_15px_rgba(0,0,0,0.5)]"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setFilterShortageOnly(!filterShortageOnly)}
                          className={`px-3.5 py-2 text-xs font-bold rounded-2xl border transition-all flex items-center gap-1.5 ${
                            filterShortageOnly
                              ? 'bg-rose-600 text-white border-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.5)]'
                              : 'galaxy-card text-indigo-200 hover:text-white'
                          }`}
                        >
                          <Filter className="w-3.5 h-3.5" />
                          <span>Only Shortages ({shortageCount})</span>
                        </button>

                        <button
                          onClick={() => { setEditingSubject(null); setAddModalOpen(true); }}
                          className="px-4 py-2 text-xs font-bold rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white flex items-center gap-1.5 shadow-[0_0_20px_rgba(6,182,212,0.45)] transition-all hover:scale-105 active:scale-95"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Course</span>
                        </button>
                      </div>
                    </div>

                    {/* Course Grid or All-Semesters Subjects Catalog */}
                    {viewingAllSemesters ? (
                      <div className="space-y-6">
                        <div className="galaxy-card p-4 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-cyan-500/30">
                          <div>
                            <h3 className="text-sm font-black text-white">
                              All Semesters Subject Options (Sem 1 – Sem 8)
                            </h3>
                            <p className="text-xs text-slate-300">
                              Browse subjects from every semester and add any course into your active {currentSemester} tracker.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setViewingAllSemesters(false)}
                            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#090b1c] text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/20 self-start sm:self-center"
                          >
                            Back to {currentSemester}
                          </button>
                        </div>

                        {ALL_SEMESTERS.map((sem) => {
                          const semSubjects = (VTU_ALL_SEMESTERS_DATA[sem] || []).filter((sub) => {
                            if (!searchQuery.trim()) return true;
                            const q = searchQuery.toLowerCase();
                            return (
                              sub.name.toLowerCase().includes(q) ||
                              sub.code.toLowerCase().includes(q) ||
                              (sub.category || '').toLowerCase().includes(q) ||
                              sem.toLowerCase().includes(q)
                            );
                          });
                          if (semSubjects.length === 0) return null;
                          return (
                            <div key={sem} className="galaxy-card p-5 rounded-3xl space-y-3 border border-indigo-500/25">
                              <div className="flex items-center justify-between">
                                <h4 className="text-sm font-black text-cyan-300 flex items-center gap-2">
                                  <span>{sem}</span>
                                  {sem === currentSemester && (
                                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                                      Your Active Sem
                                    </span>
                                  )}
                                </h4>
                                <span className="text-[11px] text-slate-400">{semSubjects.length} subjects</span>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                {semSubjects.map((sub) => {
                                  const isTracked = subjects.some(
                                    (s) => s.code && sub.code && s.code.toUpperCase() === sub.code.toUpperCase()
                                  );
                                  return (
                                    <div
                                      key={`${sem}-${sub.code}`}
                                      className="p-3.5 rounded-2xl bg-[#090b1c] border border-indigo-500/25 flex flex-col justify-between gap-3"
                                    >
                                      <div>
                                        <div className="flex items-center justify-between gap-2 mb-1.5">
                                          <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-950 text-cyan-300 border border-indigo-500/30">
                                            {sub.code}
                                          </span>
                                          <span className="text-[10px] text-slate-400">{sub.category}</span>
                                        </div>
                                        <p className="text-xs font-bold text-white leading-snug">{sub.name}</p>
                                      </div>
                                      <button
                                        type="button"
                                        disabled={isTracked}
                                        onClick={() => handleAddCatalogSubject(sub, sem)}
                                        className={`w-full py-1.5 px-3 rounded-xl text-xs font-bold transition-all ${
                                          isTracked
                                            ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/40 cursor-default'
                                            : 'bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white'
                                        }`}
                                      >
                                        {isTracked ? `✓ In ${currentSemester}` : `+ Add to ${currentSemester}`}
                                      </button>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : filteredSubjects.length === 0 ? (
                      <div className="py-16 text-center galaxy-card rounded-3xl p-8">
                        <BookOpen className="w-12 h-12 mx-auto text-indigo-400 mb-3 opacity-60" />
                        <h3 className="text-base font-bold text-white">
                          {filterShortageOnly ? 'No Shortage Subjects' : 'No Courses Found'}
                        </h3>
                        <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-4">
                          {filterShortageOnly
                            ? `Great job! None of your ${currentSemester} courses are currently below the required criteria.`
                            : `Load official VTU courses for ${currentSemester} or add custom courses.`}
                        </p>
                        <button
                          onClick={() => handleSelectSemester(currentSemester)}
                          className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 text-white hover:bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                        >
                          Reload {currentSemester} VTU Scheme
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filteredSubjects.map(sub => (
                          <SubjectCard
                            key={sub.id}
                            subject={sub}
                            targetPercentage={settings.targetPercentage}
                            onMarkPresent={handleMarkPresent}
                            onMarkAbsent={handleMarkAbsent}
                            onUndo={handleUndo}
                            onEdit={(s) => { setEditingSubject(s); setAddModalOpen(true); }}
                            onDelete={handleDeleteSubject}
                            onOpenWhatIfForSubject={(s) => { setWhatIfInitialSubject(s); setWhatIfModalOpen(true); }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

          </main>

          {/* Footer */}
          <footer className={`mt-12 border-t py-6 text-center text-xs backdrop-blur-md z-10 ${
            designTheme === 'supernova'
              ? 'border-t-2 border-[#3b0764] text-[#3b0764] bg-white font-bold'
              : designTheme === 'cosmic-pop'
                ? 'border-t-2 border-cyan-400 text-cyan-200 bg-[#090b1a]'
                : 'border-indigo-500/20 text-indigo-300/60 bg-[#060714]/70'
          }`}>
            <p>
              {designTheme === 'supernova'
                ? 'ROOL CALL • Supernova Pastel Edition'
                : designTheme === 'cosmic-pop'
                  ? 'ROOL CALL • Cosmic Pop (Neo-Galaxy)'
                  : 'ROOL CALL • Galaxy Edition'} • VTU Belagavi IT/ISE Attendance & Condonation System
            </p>
          </footer>
        </>
      )}

      {/* VTU Scheme Analyzer Modal */}
      <VTUAnalyzerModal
        isOpen={vtuModalOpen}
        onClose={() => setVtuModalOpen(false)}
        onLoadVTUSemester={handleLoadVTUSemester}
        onSetTargetPercentage={(val) => setSettings(prev => ({ ...prev, targetPercentage: val }))}
        currentSemester={currentSemester}
      />

      {/* Teacher Authentication Modal */}
      <TeacherPasswordModal
        isOpen={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        onSuccess={handlePasswordSuccess}
        teacherPassword={teacherPassword}
      />

      {/* Teacher Details Prompt / First-Time Onboarding Modal */}
      <TeacherOnboardingModal
        isOpen={teacherOnboardingOpen}
        onClose={() => {
          if (!isTeacherProfileCompleted) {
            setPortalRole('selection');
          }
          setTeacherOnboardingOpen(false);
        }}
        isMandatory={!isTeacherProfileCompleted}
        onSubmitDetails={handleTeacherOnboardingSubmit}
        onClearDetails={handleClearTeacherDetails}
        hasSavedDetails={isTeacherProfileCompleted}
        initialData={teacherProfile}
      />

      {/* Student & Teacher Profile Modal */}
      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        role={portalRole === 'teacher' ? 'teacher' : 'student'}
        studentData={settings}
        teacherData={teacherProfile}
        stats={portalRole === 'teacher'
          ? {
              classCount: teacherClasses.length,
              studentCount: teacherClasses.reduce((sum, c) => sum + (c.students?.length || 0), 0),
              pendingDocs: enrollments.filter((e) => e.status === 'pending').length
            }
          : {
              overallPercentage: overallMetrics.formattedPercentage,
              subjectCount: subjects.length
            }}
        onEdit={() => {
          setProfileModalOpen(false);
          if (portalRole === 'teacher') {
            setTeacherOnboardingOpen(true);
          } else {
            setStudentOnboardingOpen(true);
          }
        }}
        onClear={() => {
          setProfileModalOpen(false);
          if (portalRole === 'teacher') {
            handleClearTeacherDetails();
          } else {
            handleClearStudentDetails();
          }
        }}
      />

      {/* Hello Greeting Popup on Portal Entry */}
      <WelcomeHelloPopup
        greeting={welcomePopup}
        onClose={() => setWelcomePopup(null)}
        designTheme={designTheme}
      />

      {/* Student Details Prompt / Mandatory Onboarding Modal */}
      <StudentOnboardingModal
        isOpen={studentOnboardingOpen}
        onClose={() => {
          if (!isStudentProfileCompleted) {
            setPortalRole('selection');
          }
          setPendingOnboardingSemester(null);
          setStudentOnboardingOpen(false);
        }}
        isMandatory={!isStudentProfileCompleted}
        onSubmitDetails={handleStudentOnboardingSubmit}
        onClearDetails={handleClearStudentDetails}
        hasSavedDetails={Boolean(isStudentProfileCompleted || settings.rollNo || (settings.studentName && settings.studentName !== DEFAULT_SETTINGS.studentName))}
        initialData={{
          studentName: isStudentProfileCompleted || settings.studentName !== DEFAULT_SETTINGS.studentName ? settings.studentName : '',
          rollNo: settings.rollNo,
          email: settings.studentEmail,
          studentEmail: settings.studentEmail,
          year: settings.academicYear,
          academicYear: settings.academicYear,
          semester: pendingOnboardingSemester || settings.semester,
          branch: settings.branch,
          division: settings.division,
          collegeName: isStudentProfileCompleted ? settings.collegeName : '',
          targetPercentage: settings.targetPercentage
        }}
      />

      {/* Student Enrollment & Document Upload Modal */}
      <StudentEnrollmentModal
        isOpen={enrollmentModalOpen}
        onClose={() => setEnrollmentModalOpen(false)}
        studentProfile={{ 
          name: settings.studentName, 
          rollNo: settings.rollNo || 'CS2202', 
          email: settings.studentEmail || 'student@college.edu',
          year: settings.academicYear || '2nd Year',
          semester: settings.semester || 'Semester 4',
          branch: settings.branch || 'Information Science & Engineering (ISE)',
          division: settings.division || 'Division A'
        }}
        enrollments={enrollments}
        subjects={subjects}
        teacherProfile={teacherProfile}
        onSubmitEnrollment={handleSubmitEnrollment}
        onOpenInbox={() => { setEnrollmentModalOpen(false); setInboxModalOpen(true); }}
        unreadEmailCount={notifications.length}
      />

      {/* Student Official Email Inbox Modal */}
      <StudentInboxModal
        isOpen={inboxModalOpen}
        onClose={() => setInboxModalOpen(false)}
        notifications={notifications}
        studentEmail={settings.studentEmail || 'student@college.edu'}
      />

      {/* Student Modals */}
      <AddSubjectModal
        isOpen={addModalOpen}
        onClose={() => { setAddModalOpen(false); setEditingSubject(null); }}
        onSave={handleSaveSubject}
        editingSubject={editingSubject}
      />

      <WhatIfCalculatorModal
        isOpen={whatIfModalOpen}
        onClose={() => setWhatIfModalOpen(false)}
        subjects={subjects}
        targetPercentage={settings.targetPercentage}
        initialSubject={whatIfInitialSubject}
      />

      <SettingsModal
        isOpen={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        portalRole={portalRole}
        settings={settings}
        onSaveSettings={(nextSettings) => {
          setSettings(nextSettings);
          if (nextSettings.semester && nextSettings.semester !== currentSemester) {
            handleSelectSemester(nextSettings.semester);
          }
        }}
        subjects={subjects}
        onResetData={handleResetData}
        onClearStudentDetails={handleClearStudentDetails}
        onImportData={handleImportData}
        teacherPassword={teacherPassword}
        onSaveTeacherPassword={setTeacherPassword}
        designTheme={designTheme}
        onToggleDesign={handleToggleDesign}
        fullBackupData={{ semesterCache, timetable, teacherClasses, enrollments, notifications, teacherProfile }}
        showToast={showToast}
      />

      {/* Themed Confirm Dialog & Toast Notifications */}
      <ConfirmDialog
        isOpen={Boolean(confirmSubjectToDelete)}
        title="Remove Course"
        message={`Are you sure you want to remove "${confirmSubjectToDelete?.name}" from attendance tracking?`}
        confirmText="Remove"
        onConfirm={handleConfirmDeleteSubject}
        onCancel={() => setConfirmSubjectToDelete(null)}
        designTheme={designTheme}
      />

      <ToastContainer
        toasts={toasts}
        onDismiss={dismissToast}
        designTheme={designTheme}
      />

    </div>
  );
}
