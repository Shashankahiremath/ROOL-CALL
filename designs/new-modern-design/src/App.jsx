import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PortalSelectionScreen from './components/PortalSelectionScreen';
import GalaxyBackground from './components/GalaxyBackground';
import ModernBackground from './components/ModernBackground';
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
import { 
  loadStoredSubjects, 
  saveStoredSubjects, 
  loadStoredSettings, 
  saveStoredSettings, 
  INITIAL_SUBJECTS, 
  DEFAULT_SETTINGS,
  INITIAL_TIMETABLE 
} from './utils/storage';
import { 
  loadStoredTeacherClasses, 
  saveStoredTeacherClasses, 
  INITIAL_CLASSES 
} from './utils/teacherStorage';
import { 
  loadStoredEnrollments, 
  saveStoredEnrollments, 
  loadStoredNotifications, 
  saveStoredNotifications 
} from './utils/enrollmentStorage';
import { ALL_SEMESTERS, VTU_ALL_SEMESTERS_DATA } from './utils/vtuPresets';
import { calculateAttendance } from './utils/calculator';
import { Plus, Filter, BookOpen, Search, Sparkles, Lock, FileText, Mail, CheckCircle2, AlertTriangle, School, Layers, User, CalendarCheck, Check, X } from 'lucide-react';

export default function App() {
  // Always start by asking: Student or Teacher first!
  const [portalRole, setPortalRole] = useState('selection');

  // Visual Design Theme: 'galaxy' (Old Design) | 'modern' (New Design)
  const [designTheme, setDesignTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('attendtrack_design_theme');
      if (saved === 'galaxy' || saved === 'modern') return saved;
    } catch (e) {}
    return 'modern'; // Default to the brand new Modern Studio design!
  });

  const handleToggleDesign = (newTheme) => {
    const target = newTheme || (designTheme === 'galaxy' ? 'modern' : 'galaxy');
    setDesignTheme(target);
    try {
      localStorage.setItem('attendtrack_design_theme', target);
      document.documentElement.setAttribute('data-design', target);
    } catch (e) {}
  };

  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-design', designTheme);
    } catch (e) {}
  }, [designTheme]);

  // Student Onboarding Details Modal State
  const [studentOnboardingOpen, setStudentOnboardingOpen] = useState(false);
  const [isStudentProfileCompleted, setIsStudentProfileCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('attendtrack_student_profile_completed');
      const profile = localStorage.getItem('attendtrack_student_profile');
      return saved === 'true' && Boolean(profile);
    } catch (e) {
      return false;
    }
  });

  // Teacher Security & Authentication (Default: 123456789)
  const [teacherPassword, setTeacherPassword] = useState(() => {
    const saved = localStorage.getItem('attendtrack_teacher_password');
    if (!saved || saved === 'teacher123') return '123456789';
    return saved;
  });
  const [isTeacherAuthenticated, setIsTeacherAuthenticated] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);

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

  const [timetable, setTimetable] = useState(() => {
    try {
      const raw = localStorage.getItem('attendtrack_timetable_v1');
      return raw ? JSON.parse(raw) : INITIAL_TIMETABLE;
    } catch (e) {
      return INITIAL_TIMETABLE;
    }
  });

  // Teacher Portal Classes
  const [teacherClasses, setTeacherClasses] = useState(() => loadStoredTeacherClasses());

  // Document Verification & Enrollment Applications
  const [enrollments, setEnrollments] = useState(() => loadStoredEnrollments());
  const [notifications, setNotifications] = useState(() => loadStoredNotifications());

  const [activeTab, setActiveTab] = useState('subjects'); // 'subjects' | 'timetable'
  const [filterShortageOnly, setFilterShortageOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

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
    localStorage.setItem('attendtrack_timetable_v1', JSON.stringify(timetable));
  }, [timetable]);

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
    const m = calculateAttendance(s.attended, s.total, settings.targetPercentage);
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

  // Role Request Handler with Mandatory First-Time Student Setup
  const handleRoleSelect = (targetRole, options = {}) => {
    if (targetRole === 'teacher') {
      if (!isTeacherAuthenticated) {
        setPasswordModalOpen(true);
      } else {
        setPortalRole('teacher');
      }
    } else if (targetRole.startsWith('student')) {
      // If student is entering for the first time, student details are MANDATORY!
      const isCompleted = isStudentProfileCompleted || (
        localStorage.getItem('attendtrack_student_profile_completed') === 'true' &&
        settings.studentName && settings.rollNo
      );

      if (!isCompleted || targetRole === 'student-custom') {
        setStudentOnboardingOpen(true);
        return;
      }

      if (options.semester) {
        handleSelectSemester(options.semester);
      }
      setPortalRole('student');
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

    // Auto-load subjects for chosen semester
    handleSelectSemester(details.semester);

    try {
      localStorage.setItem('attendtrack_student_profile', JSON.stringify(details));
      localStorage.setItem('attendtrack_student_profile_completed', 'true');
    } catch (e) {}

    setIsStudentProfileCompleted(true);

    // Auto-enroll this student in Teacher Portal class rosters
    setTeacherClasses(prevClasses => {
      let foundMatching = false;
      let updated = prevClasses.map(c => {
        if (c.semester === details.semester || c.department?.includes(details.branch?.slice(0, 8))) {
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

    setStudentOnboardingOpen(false);
    setPortalRole('student');
  };

  // Teacher Daily Attendance Roll Call & Student Synchronization
  const handleTeacherTakeAttendance = ({ classId, date, topic, attendanceMap }) => {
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

    // 2. Check if the current registered student is enrolled in this class and synchronize attendance!
    const targetClass = teacherClasses.find(c => c.id === classId);
    if (targetClass) {
      const currentStudentInClass = (targetClass.students || []).find(
        st => st.rollNo.toUpperCase() === (settings.rollNo || '').toUpperCase() ||
              st.name.toLowerCase() === (settings.studentName || '').toLowerCase()
      );

      if (currentStudentInClass) {
        const isPresent = attendanceMap[currentStudentInClass.id] === true;

        // Update student personal subject records
        setSubjects(prevSubjects => {
          const updated = prevSubjects.map(sub => {
            const isCodeMatch = sub.code && targetClass.code && 
              sub.code.toUpperCase().replace(/\s+/g, '') === targetClass.code.toUpperCase().replace(/\s+/g, '');
            const isNameMatch = sub.name && targetClass.name &&
              sub.name.toLowerCase().includes(targetClass.name.toLowerCase().slice(0, 10));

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

          saveStoredSubjects(updated);
          return updated;
        });

        // Deliver automated faculty notification to Student Inbox!
        const facultyEmail = {
          id: `email-att-${Date.now()}`,
          toEmail: settings.studentEmail || `${(settings.rollNo || 'student').toLowerCase()}@college.edu`,
          from: `Faculty Roll Call <faculty.${targetClass.code.toLowerCase()}@college.edu>`,
          date: new Date().toISOString(),
          status: isPresent ? 'accepted' : 'rejected',
          subject: `Daily Attendance: ${targetClass.name} (${targetClass.code}) on ${date}`,
          message: `Dear ${settings.studentName || 'Student'},\n\nYour course faculty conducted daily roll call for ${targetClass.name} on ${date}.\n\nLecture Topic: "${topic || 'Daily Lecture Session'}"\nYour Attendance Status: ${isPresent ? 'PRESENT (✅)' : 'ABSENT (❌)'}\n\nYour attendance metrics and safe bunk calculations in AstroRoll have been updated accordingly.`
        };

        setNotifications(prev => [facultyEmail, ...prev]);
      }
    }
  };

  const handlePasswordSuccess = () => {
    setIsTeacherAuthenticated(true);
    setPasswordModalOpen(false);
    setPortalRole('teacher');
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
      message: `Dear ${newEnrollment.studentName},\n\nYour submission for "${newEnrollment.docType}" has been received into the Faculty Verification System.\n\nAcademic Details:\n- Roll No: ${newEnrollment.rollNo}\n- Year: ${newEnrollment.year}\n- Semester: ${newEnrollment.semester}\n- Branch: ${newEnrollment.branch}\n- Division: ${newEnrollment.division}\n\nYour assigned department teacher will review the attached document proof. You will receive an official notification email once accepted or rejected.`
    };

    setNotifications(prev => [receiptEmail, ...prev]);
  };

  // Teacher Review & Automated Email Dispatcher
  const handleReviewEnrollment = (enrollmentId, newStatus, remarks) => {
    let reviewedItem = null;

    setEnrollments(prev => prev.map(item => {
      if (item.id !== enrollmentId) return item;
      reviewedItem = {
        ...item,
        status: newStatus,
        teacherRemarks: remarks,
        reviewedAt: new Date().toISOString(),
        reviewedBy: 'Department Faculty'
      };
      return reviewedItem;
    }));

    if (reviewedItem) {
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
          ? `Dear ${reviewedItem.studentName},\n\nWe are pleased to inform you that your application for "${reviewedItem.docType}" in ${reviewedItem.semester} - ${reviewedItem.division} (${reviewedItem.branch}) has been ACCEPTED by your department faculty.\n\nFaculty Remarks: "${remarks}"\n\nYour attendance condonation record has been granted and updated in the official college portal.`
          : `Dear ${reviewedItem.studentName},\n\nYour submission for "${reviewedItem.docType}" in ${reviewedItem.semester} - ${reviewedItem.division} (${reviewedItem.branch}) was REJECTED upon faculty inspection.\n\nFaculty Reason: "${remarks}"\n\nPlease re-upload a clear, verified certificate document or consult your department head.`
      };

      setNotifications(prev => [decisionEmail, ...prev]);
    }
  };

  // Load VTU Semester Scheme Handler from Analyzer Modal
  const handleLoadVTUSemester = (newSubjects, semName) => {
    setSubjects(newSubjects);
    setSettings(prev => ({
      ...prev,
      semester: semName,
      targetPercentage: 85,
      collegeName: 'VTU Affiliated Engineering Institute'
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
    if (window.confirm('Are you sure you want to remove this course from tracking?')) {
      setSubjects(prev => prev.filter(s => s.id !== subjectId));
    }
  };

  const handleResetData = () => {
    setSubjects(INITIAL_SUBJECTS);
    setSettings(DEFAULT_SETTINGS);
    setTimetable(INITIAL_TIMETABLE);
    setTeacherClasses(INITIAL_CLASSES);
    setSemesterCache({ 'Semester 4': INITIAL_SUBJECTS });
  };

  const handleImportData = (newSubjects, newSettings) => {
    setSubjects(newSubjects);
    if (newSettings) setSettings(newSettings);
  };

  const filteredSubjects = subjects.filter(s => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = s.name.toLowerCase().includes(q);
      const matchCode = s.code && s.code.toLowerCase().includes(q);
      const matchCat = s.category && s.category.toLowerCase().includes(q);
      if (!matchName && !matchCode && !matchCat) return false;
    }
    if (filterShortageOnly) {
      const m = calculateAttendance(s.attended, s.total, settings.targetPercentage);
      return m.isShortage;
    }
    return true;
  });

  return (
    <div 
      data-design={designTheme}
      className={`min-h-screen relative flex flex-col text-slate-100 selection:bg-indigo-600 selection:text-white design-transition ${
        designTheme === 'modern' ? 'theme-modern font-sans antialiased' : 'theme-galaxy'
      }`}
    >
      
      {/* Background: Galaxy Particle Canvas (Old Design) OR Modern Ambient Studio Mesh (New Design) */}
      {designTheme === 'galaxy' ? <GalaxyBackground /> : <ModernBackground />}

      {portalRole === 'selection' ? (
        /* ================= STARTING SELECTION SCREEN ================= */
        <PortalSelectionScreen 
          onSelectRole={handleRoleSelect} 
          designTheme={designTheme}
          onToggleDesign={handleToggleDesign}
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
            unreadEmailCount={notifications.length}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            designTheme={designTheme}
            onToggleDesign={handleToggleDesign}
          />

          {/* Main Content Area */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 z-10">
            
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
                      Track course attendance, take daily roll-call, review medical certificates, and generate detention lists
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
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
                      const isSelected = currentSemester === sem;
                      return (
                        <button
                          key={sem}
                          onClick={() => handleSelectSemester(sem)}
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

                {/* Student Navigation Sub-Tabs: Courses | Timetable | Faculty Daily Logs */}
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
                    onUpdateTimetable={setTimetable}
                    onMarkPresent={handleMarkPresent}
                    onMarkAbsent={handleMarkAbsent}
                    targetPercentage={settings.targetPercentage}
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
                              onClick={() => {
                                setIsTeacherAuthenticated(true);
                                setPortalRole('teacher');
                              }}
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
                          placeholder={`Search course in ${currentSemester}...`}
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

                    {/* Course Grid */}
                    {filteredSubjects.length === 0 ? (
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
          <footer className="mt-12 border-t border-indigo-500/20 py-6 text-center text-xs text-indigo-300/60 bg-[#060714]/70 backdrop-blur-md z-10">
            <p>AstroRoll • Galaxy Edition • VTU Belagavi IT/ISE Attendance & Condonation System</p>
          </footer>
        </>
      )}

      {/* VTU Scheme Analyzer Modal */}
      <VTUAnalyzerModal
        isOpen={vtuModalOpen}
        onClose={() => setVtuModalOpen(false)}
        onLoadVTUSemester={handleLoadVTUSemester}
        onSetTargetPercentage={(val) => setSettings(prev => ({ ...prev, targetPercentage: val }))}
      />

      {/* Teacher Authentication Modal */}
      <TeacherPasswordModal
        isOpen={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        onSuccess={handlePasswordSuccess}
        teacherPassword={teacherPassword}
      />

      {/* Student Details Prompt / Mandatory Onboarding Modal */}
      <StudentOnboardingModal
        isOpen={studentOnboardingOpen}
        onClose={() => {
          if (!isStudentProfileCompleted) {
            setPortalRole('selection');
          }
          setStudentOnboardingOpen(false);
        }}
        isMandatory={!isStudentProfileCompleted}
        onSubmitDetails={handleStudentOnboardingSubmit}
        initialData={{
          studentName: settings.studentName,
          rollNo: settings.rollNo,
          email: settings.studentEmail,
          year: settings.academicYear,
          semester: settings.semester,
          branch: settings.branch,
          division: settings.division,
          collegeName: settings.collegeName,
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
        settings={settings}
        onSaveSettings={setSettings}
        subjects={subjects}
        onResetData={handleResetData}
        onImportData={handleImportData}
        teacherPassword={teacherPassword}
        onSaveTeacherPassword={setTeacherPassword}
        designTheme={designTheme}
        onToggleDesign={handleToggleDesign}
      />

    </div>
  );
}
