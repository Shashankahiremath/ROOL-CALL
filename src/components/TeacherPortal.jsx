import React, { useState } from 'react';
import { 
  Users, 
  GraduationCap, 
  AlertTriangle, 
  CheckCircle2, 
  Download, 
  UserPlus, 
  CalendarCheck, 
  Search, 
  Plus, 
  Trash2, 
  ShieldAlert,
  FileText,
  Eye,
  Check,
  X,
  Send,
  Sparkles,
  Layers,
  Inbox,
  Edit3,
  User,
  Hash,
  Calendar
} from 'lucide-react';
import TakeAttendanceModal from './TakeAttendanceModal';
import AddStudentModal from './AddStudentModal';
import ConfirmDialog from './ConfirmDialog';
import TeacherTimetableTab from './TeacherTimetableTab';
import { exportClassShortageToCSV } from '../utils/teacherStorage';
import { calculateAttendance } from '../utils/calculator';
import { ALL_SEMESTERS } from '../utils/vtuPresets';
import confetti from 'canvas-confetti';

export default function TeacherPortal({ 
  classes, 
  onUpdateClasses, 
  targetPercentage,
  enrollments = [],
  onReviewEnrollment,
  onTakeAttendance,
  onEditSession,
  onDeleteSession,
  showToast,
  designTheme = 'cosmic-pop',
  initialSubjectCode = '',
  initialSemester = '',
  teacherProfile = null
}) {
  const resolveInitialSemester = () => {
    if (initialSubjectCode) {
      const matched = classes.find(
        (c) => (c.code || '').toUpperCase() === initialSubjectCode.toUpperCase()
      );
      if (matched?.semester) return matched.semester;
    }
    if (initialSemester && ALL_SEMESTERS.includes(initialSemester)) return initialSemester;
    return classes[0]?.semester || 'Semester 1';
  };

  const [selectedSemester, setSelectedSemester] = useState(resolveInitialSemester);
  const [selectedClassId, setSelectedClassId] = useState(() => {
    if (initialSubjectCode) {
      const matched = classes.find(
        (c) => (c.code || '').toUpperCase() === initialSubjectCode.toUpperCase()
      );
      if (matched) return matched.id;
    }
    const initSem = resolveInitialSemester();
    return classes.find((c) => c.semester === initSem)?.id || classes[0]?.id || '';
  });

  React.useEffect(() => {
    if (!initialSubjectCode) return;
    const matched = classes.find(
      (c) => (c.code || '').toUpperCase() === initialSubjectCode.toUpperCase()
    );
    if (matched) {
      if (matched.semester) setSelectedSemester(matched.semester);
      setSelectedClassId(matched.id);
    }
  }, [initialSubjectCode, classes]);
  const [activeTab, setActiveTab] = useState('roster'); // 'roster' | 'sessions' | 'verifications'
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'shortage' | 'condonation' | 'safe'
  const [searchQuery, setSearchQuery] = useState('');
  const [verificationScope, setVerificationScope] = useState(() =>
    initialSubjectCode ? 'my-subject' : 'all'
  );

  React.useEffect(() => {
    if (initialSubjectCode) {
      setVerificationScope('my-subject');
    }
  }, [initialSubjectCode]);

  // Modals & Document Inspection
  const [rollCallOpen, setRollCallOpen] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [addStudentOpen, setAddStudentOpen] = useState(false);
  const [newClassModalOpen, setNewClassModalOpen] = useState(false);
  const [previewDocUrl, setPreviewDocUrl] = useState(null);
  const [confirmState, setConfirmState] = useState(null);
  
  // Reject reason dialog
  const [rejectingItem, setRejectingItem] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  // Accept dialog
  const [acceptingItem, setAcceptingItem] = useState(null);
  const [acceptRemarks, setAcceptRemarks] = useState('');
  const [acceptCredits, setAcceptCredits] = useState('0');

  // New Class Form
  const [newClassName, setNewClassName] = useState('');
  const [newClassCode, setNewClassCode] = useState('');
  const [newClassSection, setNewClassSection] = useState('');

  // Quick Add Student State (Direct inline entry for teachers)
  const [quickName, setQuickName] = useState('');
  const [quickRollNo, setQuickRollNo] = useState('');
  const [quickAttended, setQuickAttended] = useState('0');
  const [quickError, setQuickError] = useState('');
  const [quickSuccess, setQuickSuccess] = useState('');

  // Edit Student State
  const [editingStudent, setEditingStudent] = useState(null);

  const visibleClasses = selectedSemester === 'ALL'
    ? classes
    : classes.filter((c) => c.semester === selectedSemester);

  const currentClass = visibleClasses.find(c => c.id === selectedClassId) || visibleClasses[0] || classes[0];

  const handleSelectTeacherSemester = (sem) => {
    setSelectedSemester(sem);
    const matchingList = sem === 'ALL' ? classes : classes.filter((c) => c.semester === sem);
    if (matchingList.length > 0) {
      const preferred = initialSubjectCode
        ? matchingList.find((c) => (c.code || '').toUpperCase() === initialSubjectCode.toUpperCase())
        : null;
      setSelectedClassId((preferred || matchingList[0]).id);
    }
  };

  if (!currentClass) {
    return <div className="p-8 text-center text-slate-400">No classes configured.</div>;
  }

  const students = currentClass.students || [];
  const totalClasses = currentClass.totalClassesConducted || 0;

  // Calculate statistics
  let totalAttendedAcrossClass = 0;
  let shortageCount = 0;
  let condonationCount = 0;
  let safeCount = 0;

  students.forEach(st => {
    totalAttendedAcrossClass += st.attended;
    const pct = totalClasses > 0 ? (st.attended / totalClasses) * 100 : 100;
    if (pct < 65) {
      shortageCount++;
    } else if (pct < targetPercentage) {
      condonationCount++;
      shortageCount++;
    } else {
      safeCount++;
    }
  });

  const classAvgPct = (students.length > 0 && totalClasses > 0)
    ? ((totalAttendedAcrossClass / (students.length * totalClasses)) * 100).toFixed(1)
    : '100.0';

  const matchesSirSubject = (item, targetCode) => {
    if (!targetCode) return true;
    const itemCode = (item.subjectCode || '').toUpperCase();
    const normTarget = targetCode.toUpperCase();
    if (itemCode === normTarget || itemCode === 'ALL') return true;
    if (!itemCode && item.semester && currentClass?.semester && item.semester === currentClass.semester) {
      return true;
    }
    if (
      teacherProfile?.teacherName &&
      item.assignedSir &&
      item.assignedSir.toLowerCase().includes(teacherProfile.teacherName.toLowerCase())
    ) {
      return true;
    }
    return false;
  };

  const scopedEnrollments = verificationScope === 'my-subject' && initialSubjectCode
    ? enrollments.filter((e) => matchesSirSubject(e, initialSubjectCode))
    : verificationScope === 'course' && currentClass?.code
      ? enrollments.filter((e) => matchesSirSubject(e, currentClass.code))
      : enrollments;

  // Pending document verifications count (for respected sir's subject when set)
  const pendingEnrollmentsCount = (initialSubjectCode
    ? enrollments.filter((e) => e.status === 'pending' && matchesSirSubject(e, initialSubjectCode))
    : enrollments.filter((e) => e.status === 'pending')
  ).length;

  // Roll Call (Create or Edit Session)
  const handleSaveRollCall = ({ sessionId, classId, date, topic, attendanceMap }) => {
    if (sessionId) {
      if (onEditSession) {
        onEditSession({ sessionId, classId, date, topic, attendanceMap });
      } else {
        onUpdateClasses(prevClasses => prevClasses.map(c => {
          if (c.id !== classId) return c;
          const oldSess = (c.sessions || []).find(s => s.id === sessionId);
          if (!oldSess) return c;
          const updatedStudents = (c.students || []).map(st => {
            const wasPresent = oldSess.attendanceMap?.[st.id] === true;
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
        }));
      }
      showToast?.({ title: 'Session Updated', message: `Roll call for ${date} updated.` });
      setEditingSession(null);
      return;
    }

    if (onTakeAttendance) {
      onTakeAttendance({ classId, date, topic, attendanceMap });
    } else {
      onUpdateClasses(prevClasses => prevClasses.map(c => {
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
          attendanceMap,
          totalStudents: (c.students || []).length
        };
        return {
          ...c,
          totalClassesConducted: updatedTotal,
          students: updatedStudents,
          sessions: [newSession, ...(c.sessions || [])]
        };
      }));
    }
    showToast?.({ title: 'Roll Call Recorded', message: `Saved attendance for ${date}.` });
  };

  const handleConfirmDeleteSession = (session) => {
    if (onDeleteSession) {
      onDeleteSession({ classId: currentClass.id, sessionId: session.id });
    } else {
      onUpdateClasses(prevClasses => prevClasses.map(c => {
        if (c.id !== currentClass.id) return c;
        const updatedTotal = Math.max(0, (c.totalClassesConducted || 0) - 1);
        const updatedStudents = (c.students || []).map(st => {
          const wasPresent = session.attendanceMap?.[st.id] === true;
          return {
            ...st,
            attended: Math.min(updatedTotal, Math.max(0, st.attended - (wasPresent ? 1 : 0)))
          };
        });
        return {
          ...c,
          totalClassesConducted: updatedTotal,
          students: updatedStudents,
          sessions: (c.sessions || []).filter(s => s.id !== session.id)
        };
      }));
    }
    showToast?.({ type: 'info', title: 'Session Removed', message: `Removed roll-call log for ${session.date}.` });
  };

  const handleAddStudents = (newStudents) => {
    onUpdateClasses(prevClasses => prevClasses.map(c => {
      if (c.id !== currentClass.id) return c;
      return {
        ...c,
        students: [...c.students, ...newStudents]
      };
    }));
  };

  const handleQuickAddStudent = (e) => {
    if (e) e.preventDefault();
    if (!quickName.trim()) {
      setQuickError('Please enter student full name.');
      return;
    }
    if (!quickRollNo.trim()) {
      setQuickError('Please enter Roll Number or USN.');
      return;
    }

    const cleanRoll = quickRollNo.trim().toUpperCase();
    const cleanName = quickName.trim();
    const numAttended = Math.min(
      totalClasses,
      Math.max(0, parseInt(quickAttended, 10) || 0)
    );

    const exists = students.some(s => s.rollNo.toUpperCase() === cleanRoll);
    if (exists) {
      setQuickError(`Student with Roll No / USN "${cleanRoll}" already exists in this class.`);
      return;
    }

    const newStudent = {
      id: `st-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      rollNo: cleanRoll,
      name: cleanName,
      attended: numAttended,
      email: `${cleanRoll.toLowerCase().replace(/[^a-z0-9]/g, '')}@college.edu`
    };

    handleAddStudents([newStudent]);
    setQuickName('');
    setQuickRollNo('');
    setQuickAttended('0');
    setQuickError('');
    setQuickSuccess(`✓ Added "${cleanName}" (${cleanRoll}) to roster!`);
    setTimeout(() => setQuickSuccess(''), 4000);
  };

  const handleSaveEditStudent = (e) => {
    if (e) e.preventDefault();
    if (!editingStudent) return;
    if (!editingStudent.name.trim() || !editingStudent.rollNo.trim()) {
      return;
    }

    const cleanRoll = editingStudent.rollNo.trim().toUpperCase();
    const cleanName = editingStudent.name.trim();
    const numAttended = Math.min(
      totalClasses,
      Math.max(0, parseInt(editingStudent.attended, 10) || 0)
    );

    onUpdateClasses(prevClasses => prevClasses.map(c => {
      if (c.id !== currentClass.id) return c;
      return {
        ...c,
        students: c.students.map(st => {
          if (st.id !== editingStudent.id) return st;
          return {
            ...st,
            name: cleanName,
            rollNo: cleanRoll,
            attended: numAttended,
            email: `${cleanRoll.toLowerCase().replace(/[^a-z0-9]/g, '')}@college.edu`
          };
        })
      };
    }));

    setEditingStudent(null);
  };

  const handleAdjustStudent = (studentId, delta) => {
    onUpdateClasses(prevClasses => prevClasses.map(c => {
      if (c.id !== currentClass.id) return c;
      return {
        ...c,
        students: c.students.map(st => {
          if (st.id !== studentId) return st;
          return {
            ...st,
            attended: Math.min(totalClasses, Math.max(0, st.attended + delta))
          };
        })
      };
    }));
  };

  const handleDeleteStudent = (student) => {
    setConfirmState({
      type: 'student',
      target: student,
      title: 'Remove Student',
      message: `Remove ${student.name} (${student.rollNo}) from ${currentClass.name}?`
    });
  };

  const handleExecuteConfirm = () => {
    if (!confirmState) return;
    if (confirmState.type === 'student') {
      const studentId = confirmState.target.id;
      onUpdateClasses(prevClasses => prevClasses.map(c => {
        if (c.id !== currentClass.id) return c;
        return {
          ...c,
          students: c.students.filter(st => st.id !== studentId)
        };
      }));
      showToast?.({ type: 'info', title: 'Student Removed', message: `${confirmState.target.name} removed from roster.` });
    } else if (confirmState.type === 'session') {
      handleConfirmDeleteSession(confirmState.target);
    }
    setConfirmState(null);
  };

  // Review Actions
  const handleConfirmAccept = () => {
    if (!acceptingItem) return;
    const credits = Math.max(0, parseInt(acceptCredits, 10) || 0);
    onReviewEnrollment(
      acceptingItem.id, 
      'accepted', 
      acceptRemarks.trim() || 'Approved by Department Faculty. Attendance shortage waiver granted.',
      credits
    );
    try {
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
    } catch (e) {}
    setAcceptingItem(null);
    setAcceptRemarks('');
    setAcceptCredits('0');
  };

  const handleConfirmReject = () => {
    if (!rejectingItem) return;
    onReviewEnrollment(
      rejectingItem.id, 
      'rejected', 
      rejectReason.trim() || 'Documentation rejected: Proof is unverified or dates mismatch.'
    );
    setRejectingItem(null);
    setRejectReason('');
  };

  const handleSaveClassTimetableConfig = (classId, timetableConfig) => {
    const updated = classes.map((c) => (
      c.id === classId ? { ...c, timetableConfig } : c
    ));
    onUpdateClasses(updated);
  };

  const handleApplyCalculatedTotal = (classId, newTotal) => {
    const safeTotal = Math.max(0, parseInt(newTotal, 10) || 0);
    const updated = classes.map((c) => {
      if (c.id !== classId) return c;
      return {
        ...c,
        totalClassesConducted: safeTotal,
        students: (c.students || []).map((st) => ({
          ...st,
          attended: Math.min(safeTotal, st.attended)
        }))
      };
    });
    onUpdateClasses(updated);
    if (showToast) {
      showToast({
        type: 'success',
        title: 'Total Classes Updated',
        message: `Updated ${currentClass.code} total conducted classes to ${safeTotal}.`
      });
    }
  };

  const handleCreateNewClass = (e) => {
    e.preventDefault();
    if (!newClassName.trim()) return;

    const newObj = {
      id: `cls-${Date.now()}`,
      name: newClassName.trim(),
      code: newClassCode.trim().toUpperCase() || 'COURSE',
      section: newClassSection.trim() || 'Sec-A',
      department: 'Engineering',
      semester: selectedSemester === 'ALL' ? (initialSemester || 'Semester 1') : selectedSemester,
      totalClassesConducted: 0,
      students: []
    };

    onUpdateClasses([...classes, newObj]);
    setSelectedClassId(newObj.id);
    setNewClassName('');
    setNewClassCode('');
    setNewClassSection('');
    setNewClassModalOpen(false);
  };

  const filteredStudents = students.filter(st => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchRoll = st.rollNo.toLowerCase().includes(q);
      const matchName = st.name.toLowerCase().includes(q);
      if (!matchRoll && !matchName) return false;
    }

    const pct = totalClasses > 0 ? (st.attended / totalClasses) * 100 : 100;
    if (activeFilter === 'shortage') return pct < targetPercentage;
    if (activeFilter === 'condonation') return pct >= 65 && pct < targetPercentage;
    if (activeFilter === 'safe') return pct >= targetPercentage;
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Main Navigation Tabs between Roster, Daily Sessions, and Document Verifications */}
      <div className="flex items-center gap-3 border-b border-indigo-500/20 pb-3 flex-wrap">
        <button
          onClick={() => setActiveTab('roster')}
          className={`px-4 py-2 text-xs font-bold rounded-2xl transition-all flex items-center gap-2 ${
            activeTab === 'roster'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
              : 'galaxy-card text-slate-300 hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Class Roster & Shortages</span>
        </button>

        <button
          onClick={() => setActiveTab('sessions')}
          className={`px-4 py-2 text-xs font-bold rounded-2xl transition-all flex items-center gap-2 ${
            activeTab === 'sessions'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
              : 'galaxy-card text-slate-300 hover:text-white'
          }`}
        >
          <CalendarCheck className="w-4 h-4 text-emerald-400" />
          <span>Daily Attendance Logs ({(currentClass.sessions || []).length})</span>
        </button>

        <button
          onClick={() => setActiveTab('verifications')}
          className={`px-4 py-2 text-xs font-bold rounded-2xl transition-all flex items-center gap-2 relative ${
            activeTab === 'verifications'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
              : 'galaxy-card text-slate-300 hover:text-white'
          }`}
        >
          <FileText className="w-4 h-4 text-cyan-400" />
          <span>Student Document Verifications</span>
          {pendingEnrollmentsCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-black animate-pulse shadow-[0_0_8px_#f43f5e]">
              {pendingEnrollmentsCount} Pending
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('timetable')}
          className={`px-4 py-2 text-xs font-bold rounded-2xl transition-all flex items-center gap-2 ${
            activeTab === 'timetable'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
              : 'galaxy-card text-slate-300 hover:text-white'
          }`}
        >
          <Calendar className="w-4 h-4 text-cyan-400" />
          <span>Class Timetable &amp; Calculator</span>
        </button>
      </div>

      {activeTab === 'timetable' ? (
        <div className="space-y-4">
          <div className="galaxy-card p-4 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-bold text-indigo-300">
              Editing Timetable for Course ({selectedSemester === 'ALL' ? 'All Semesters' : selectedSemester}):
            </span>
            <select
              value={currentClass.id}
              onChange={(e) => setSelectedClassId(e.target.value)}
              aria-label="Select course for timetable upload and calculation"
              className="px-3.5 py-2 rounded-xl border border-indigo-500/30 bg-[#090b1c] text-xs font-bold text-white"
            >
              {visibleClasses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code} — {c.name} ({c.section})
                </option>
              ))}
            </select>
          </div>
          <TeacherTimetableTab
            currentClass={currentClass}
            onSaveTimetableConfig={handleSaveClassTimetableConfig}
            onApplyTotalClasses={handleApplyCalculatedTotal}
            showToast={showToast}
          />
        </div>
      ) : activeTab === 'sessions' ? (
        /* ================= DAILY ATTENDANCE SESSIONS & LOGS TAB ================= */
        <div className="space-y-4">
          <div className="galaxy-card p-5 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-indigo-950 text-cyan-300 border border-indigo-500/30">
                  {currentClass.code}
                </span>
                <h3 className="text-base font-black text-white flex items-center gap-2">
                  <span>Daily Attendance History & Logs</span>
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </h3>
              </div>
              <p className="text-xs text-indigo-300 mt-1">
                Conducted lectures for <strong>{currentClass.name}</strong> ({currentClass.section}). Attendance saved here automatically updates enrolled student dashboards!
              </p>
            </div>
            <button
              onClick={() => setRollCallOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-[0_0_15px_rgba(168,85,247,0.4)] flex items-center gap-2 transition-transform active:scale-95"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>+ Take Daily Roll Call</span>
            </button>
          </div>

          {(currentClass.sessions || []).length === 0 ? (
            <div className="py-16 text-center galaxy-card rounded-3xl p-8">
              <CalendarCheck className="w-12 h-12 mx-auto text-indigo-400 mb-2 opacity-50" />
              <p className="font-bold text-white text-sm">No Daily Sessions Recorded Yet</p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-4">
                Record today's lecture attendance. Every roll-call you conduct will automatically update the students' attendance records and safe-bunk meter.
              </p>
              <button
                onClick={() => setRollCallOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)]"
              >
                Take Today's Attendance
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {(currentClass.sessions || []).map((session, sIdx) => {
                const totalSt = session.totalStudents || students.length;
                const pct = totalSt > 0 ? ((session.presentCount / totalSt) * 100).toFixed(1) : '100.0';

                return (
                  <div key={session.id || sIdx} className="p-5 rounded-3xl galaxy-card border border-indigo-500/30 space-y-3">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 text-white flex items-center justify-center font-bold">
                          <Check className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white text-sm">
                              {session.topic || `Lecture #${(currentClass.sessions || []).length - sIdx}`}
                            </span>
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-cyan-300 border border-indigo-500/30">
                              📅 {session.date}
                            </span>
                          </div>
                          <p className="text-xs text-slate-300 mt-0.5">
                            Recorded by Faculty • Synced with Student Portals
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                          ✓ {session.presentCount} Present
                        </span>
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-rose-950 text-rose-300 border border-rose-500/40">
                          ✗ {session.absentCount} Absent
                        </span>
                        <span className="text-xs font-black px-3 py-1 rounded-full bg-indigo-950 text-cyan-300 border border-indigo-500/40">
                          {pct}% Turnout
                        </span>
                        <button
                          type="button"
                          onClick={() => { setEditingSession(session); setRollCallOpen(true); }}
                          className="p-1.5 rounded-xl bg-indigo-950/70 text-cyan-300 border border-indigo-500/30 hover:bg-indigo-900 transition-colors"
                          title="Edit Roll Call Session"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmState({
                            type: 'session',
                            target: session,
                            title: 'Delete Roll-Call Session',
                            message: `Delete "${session.topic}" (${session.date}) and roll back its attendance counts?`
                          })}
                          className="p-1.5 rounded-xl bg-rose-950/60 text-rose-300 border border-rose-500/30 hover:bg-rose-900/70 transition-colors"
                          title="Delete Roll Call Session"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : activeTab === 'verifications' ? (
        /* ================= STUDENT DOCUMENT VERIFICATIONS & APPROVALS TAB ================= */
        <div className="space-y-4">
          <div className="galaxy-card p-5 rounded-3xl flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-black text-white flex items-center gap-2">
                  <span>Student Leave & Enrollment Approvals</span>
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </h3>
                <p className="text-xs text-indigo-300">
                  Uploaded medical proof pictures are routed to the respected subject sir for review.
                </p>
              </div>
              <div className="text-xs font-bold text-slate-300">
                Showing: <span className="text-cyan-300 font-black">{scopedEnrollments.length}</span> of {enrollments.length}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {initialSubjectCode && (
                <button
                  type="button"
                  onClick={() => setVerificationScope('my-subject')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    verificationScope === 'my-subject'
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                      : 'bg-[#090b1c] text-cyan-300 border border-cyan-500/30 hover:text-white'
                  }`}
                >
                  My Subject ({initialSubjectCode})
                </button>
              )}
              {currentClass?.code && (
                <button
                  type="button"
                  onClick={() => setVerificationScope('course')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    verificationScope === 'course'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.4)]'
                      : 'bg-[#090b1c] text-slate-300 border border-indigo-500/30 hover:text-white'
                  }`}
                >
                  Selected Course ({currentClass.code})
                </button>
              )}
              <button
                type="button"
                onClick={() => setVerificationScope('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  verificationScope === 'all'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    : 'bg-[#090b1c] text-slate-300 border border-indigo-500/30 hover:text-white'
                }`}
              >
                All Applications ({enrollments.length})
              </button>
            </div>
          </div>

          {scopedEnrollments.length === 0 ? (
            <div className="py-16 text-center galaxy-card rounded-3xl p-8">
              <Inbox className="w-12 h-12 mx-auto text-indigo-400 mb-2 opacity-50" />
              <p className="font-bold text-white text-sm">No Document Applications for This Subject</p>
              <p className="text-xs text-slate-400 mt-1">
                Student proofs uploaded for {verificationScope === 'my-subject' ? initialSubjectCode : verificationScope === 'course' ? currentClass?.code : 'any subject'} will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {scopedEnrollments.map(item => {
                const isPending = item.status === 'pending';
                const isAccepted = item.status === 'accepted';
                const isRejected = item.status === 'rejected';

                return (
                  <div 
                    key={item.id}
                    className={`p-5 rounded-3xl border transition-all galaxy-card ${
                      isAccepted 
                        ? 'border-emerald-500/40 bg-emerald-950/20' 
                        : isRejected 
                          ? 'border-rose-500/40 bg-rose-950/20' 
                          : 'border-indigo-500/40'
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
                      
                      {/* Left: Student Meta */}
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-black text-base text-white">{item.studentName}</span>
                          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-indigo-950 text-cyan-300 border border-indigo-500/30">
                            {item.rollNo}
                          </span>
                          <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${
                            isAccepted 
                              ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50' 
                              : isRejected 
                                ? 'bg-rose-950 text-rose-300 border-rose-500/50' 
                                : 'bg-amber-950 text-amber-300 border-amber-500/50 animate-pulse'
                          }`}>
                            {isAccepted ? '✓ ACCEPTED' : isRejected ? '✗ REJECTED' : '⏳ PENDING REVIEW'}
                          </span>
                        </div>

                        {/* Academics: Sem, Year, Branch, Division */}
                        <div className="text-xs text-slate-300 flex flex-wrap items-center gap-2 font-medium">
                          <span className="text-cyan-300">{item.year}</span>
                          <span>•</span>
                          <span className="text-purple-300">{item.semester}</span>
                          <span>•</span>
                          <span className="text-indigo-300 font-bold">{item.division}</span>
                          <span>•</span>
                          <span>{item.branch}</span>
                        </div>

                        <div className="text-xs text-slate-400">
                          Email: <strong className="text-slate-200">{item.email}</strong> • Submitted: {new Date(item.submittedAt).toLocaleString()}
                        </div>

                        {/* Document Type & Student Reason */}
                        <div className="p-3 rounded-2xl bg-[#080a1c] border border-indigo-500/20 text-xs text-slate-200">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="font-bold text-cyan-300">
                              📄 {item.docType}
                            </span>
                            {item.subjectName && (
                              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-indigo-950 text-cyan-300 border border-cyan-500/30">
                                {item.subjectCode && item.subjectCode !== 'ALL' ? `${item.subjectCode} • ` : ''}{item.subjectName}
                              </span>
                            )}
                            {item.assignedSir && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-purple-950 text-purple-200 border border-purple-500/30">
                                Respected Sir: {item.assignedSir}
                              </span>
                            )}
                          </div>
                          {item.notes ? `"${item.notes}"` : 'No additional student comments provided.'}
                        </div>

                        {/* Faculty Feedback if reviewed */}
                        {item.teacherRemarks && (
                          <div className={`p-2.5 rounded-xl text-xs font-semibold border ${
                            isAccepted 
                              ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200' 
                              : 'bg-rose-950/60 border-rose-500/40 text-rose-200'
                          }`}>
                            <strong>Faculty Feedback:</strong> {item.teacherRemarks}
                          </div>
                        )}
                      </div>

                      {/* Right: Document Thumbnail & Accept / Reject Controls */}
                      <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                        
                        {/* Thumbnail View */}
                        {item.docUrl && (
                          <div 
                            onClick={() => setPreviewDocUrl(item.docUrl)}
                            className="cursor-pointer group relative rounded-2xl border border-indigo-500/40 overflow-hidden w-28 h-20 bg-black flex-shrink-0"
                            title="Click to view full picture"
                          >
                            <img src={item.docUrl} alt="Doc preview" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-cyan-300 font-bold text-[10px] gap-1">
                              <Eye className="w-3.5 h-3.5" />
                              <span>View Doc</span>
                            </div>
                          </div>
                        )}

                        {/* Accept & Reject Action Buttons */}
                        {isPending ? (
                          <div className="flex flex-col gap-2 w-full sm:w-auto">
                            <button
                              onClick={() => { setAcceptingItem(item); setAcceptRemarks(''); setAcceptCredits('0'); }}
                              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-[0_0_12px_rgba(16,185,129,0.4)] flex items-center justify-center gap-1.5 transition-transform active:scale-95"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Accept & Notify</span>
                            </button>

                            <button
                              onClick={() => { setRejectingItem(item); setRejectReason(''); }}
                              className="px-4 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 border border-rose-500/50 text-rose-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Reject Application</span>
                            </button>
                          </div>
                        ) : (
                          <div className="text-right flex flex-col items-end">
                            <span className="text-xs font-bold text-slate-400">Reviewed on:</span>
                            <span className="text-[11px] text-cyan-300">{new Date(item.reviewedAt).toLocaleDateString()}</span>
                          </div>
                        )}

                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      ) : (
        /* ================= ORIGINAL ROSTER & SHORTAGES VIEW ================= */
        <>
          {/* Semester-Wise Subject Switcher */}
          <div className="galaxy-card p-4 rounded-3xl space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-black text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>
                  Semester Subjects:{' '}
                  <strong className="text-white underline">
                    {selectedSemester === 'ALL' ? 'All Semesters' : selectedSemester}
                  </strong>
                </span>
              </span>
              <span className="text-[11px] text-indigo-300 font-bold">
                {visibleClasses.length} Course{visibleClasses.length === 1 ? '' : 's'}
              </span>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {ALL_SEMESTERS.map((sem, idx) => {
                const isSelected = selectedSemester === sem;
                return (
                  <button
                    key={sem}
                    type="button"
                    onClick={() => handleSelectTeacherSemester(sem)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
                      isSelected
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.45)] border border-purple-400/50'
                        : 'bg-[#090b1c] text-slate-300 hover:text-white border border-indigo-500/20 hover:border-purple-400/40'
                    }`}
                  >
                    Sem {idx + 1}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleSelectTeacherSemester('ALL')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
                  selectedSemester === 'ALL'
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                    : 'bg-[#090b1c] text-cyan-300 hover:text-white border border-cyan-500/30'
                }`}
              >
                All Sems ({classes.length})
              </button>
            </div>
          </div>

          {/* Top Class Switcher & Quick Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 galaxy-card p-5 rounded-3xl">
            
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center font-bold shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-indigo-300 uppercase tracking-wider">
                  Selected Course & Batch ({selectedSemester === 'ALL' ? 'All Semesters' : selectedSemester})
                </label>
                <div className="flex items-center gap-2 mt-0.5">
                  <select
                    value={currentClass.id}
                    onChange={(e) => setSelectedClassId(e.target.value)}
                    className="font-black text-base text-white bg-transparent border-none focus:outline-none cursor-pointer"
                  >
                    {visibleClasses.map(c => (
                      <option key={c.id} value={c.id} className="bg-[#0f1124] text-white">
                        {c.code} — {c.name} ({c.section})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => setRollCallOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all hover:scale-105"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Take Roll Call</span>
              </button>

              <button
                onClick={() => exportClassShortageToCSV(currentClass, targetPercentage)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800/80 hover:bg-slate-750 text-cyan-300 border border-cyan-500/30 font-bold text-xs transition-colors shadow-[0_0_10px_rgba(6,182,212,0.15)]"
                title="Download CSV for HOD / Notice Board"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span className="hidden sm:inline">Export Shortage CSV</span>
                <span className="sm:hidden">CSV</span>
              </button>

              <button
                onClick={() => setAddStudentOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-slate-800/80 hover:bg-slate-750 text-slate-200 border border-indigo-500/30 font-bold text-xs transition-colors"
              >
                <UserPlus className="w-4 h-4 text-indigo-400" />
                <span>Add Student</span>
              </button>

              <button
                onClick={() => setNewClassModalOpen(true)}
                className="p-2.5 rounded-2xl bg-slate-800/80 border border-indigo-500/30 text-indigo-300 hover:text-white transition-colors"
                title="Create New Class / Section"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Class Statistics Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="p-5 rounded-3xl galaxy-card">
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                Enrolled Students
              </span>
              <div className="mt-2 text-3xl font-black text-white">
                {students.length}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                {currentClass.section} • {currentClass.semester}
              </p>
            </div>

            <div className="p-5 rounded-3xl galaxy-card">
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                Lectures Conducted
              </span>
              <div className="mt-2 text-3xl font-black text-white">
                {totalClasses}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Current semester count
              </p>
            </div>

            <div className="p-5 rounded-3xl galaxy-card">
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                Class Average
              </span>
              <div className="mt-2 text-3xl font-black text-cyan-400">
                {classAvgPct}%
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Across {students.length} students
              </p>
            </div>

            <div 
              onClick={() => setActiveFilter(activeFilter === 'shortage' ? 'all' : 'shortage')}
              className={`p-5 rounded-3xl border cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
                shortageCount > 0 
                  ? 'bg-rose-950/50 border-rose-500/60 shadow-[0_0_20px_rgba(244,63,94,0.3)]' 
                  : 'galaxy-card'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-rose-300 uppercase tracking-wider">
                  Shortage / Detention List
                </span>
                <ShieldAlert className="w-4 h-4 text-rose-400" />
              </div>
              <div className="mt-2 text-3xl font-black text-rose-400">
                {shortageCount}
              </div>
              <p className="mt-1 text-xs text-rose-300/80 font-medium">
                Students below {targetPercentage}% requirement
              </p>
            </div>

          </div>

          {/* Direct Quick Add Student Bar */}
          <div className="galaxy-card p-5 rounded-3xl border border-indigo-500/30 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-purple-950/80 text-cyan-400 border border-purple-500/40 shadow-[0_0_10px_rgba(168,85,247,0.3)]">
                  <UserPlus className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-white flex items-center gap-1.5">
                    <span>Quick Add Student to {currentClass.section}</span>
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  </h4>
                  <p className="text-[11px] text-indigo-300">
                    Enter student Name and Roll No or USN to immediately add them to this class.
                  </p>
                </div>
              </div>
              <span className="text-[11px] text-slate-400 hidden sm:inline">
                Instant add • Press Enter when done
              </span>
            </div>

            <form onSubmit={handleQuickAddStudent} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-5">
                <label className="block text-[11px] font-bold text-indigo-300 mb-1 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Student Full Name *</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={quickName}
                  onChange={(e) => { setQuickName(e.target.value); setQuickError(''); }}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#090b1c] text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                />
              </div>

              <div className="sm:col-span-4">
                <label className="block text-[11px] font-bold text-indigo-300 mb-1 flex items-center gap-1">
                  <Hash className="w-3.5 h-3.5 text-purple-400" />
                  <span>Roll No or USN *</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. 1MS21CS045 or CS2215"
                  value={quickRollNo}
                  onChange={(e) => { setQuickRollNo(e.target.value); setQuickError(''); }}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#090b1c] text-cyan-300 font-mono uppercase placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                />
              </div>

              <div className="sm:col-span-1">
                <label className="block text-[11px] font-bold text-indigo-300 mb-1 truncate" title="Attended Classes">
                  Attended
                </label>
                <input
                  type="number"
                  min="0"
                  max={totalClasses}
                  value={quickAttended}
                  onChange={(e) => setQuickAttended(e.target.value)}
                  className="w-full px-2 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#090b1c] text-white text-center focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full py-2 px-3 text-xs font-bold rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-[0_0_12px_rgba(168,85,247,0.4)] flex items-center justify-center gap-1.5 transition-all hover:scale-102 active:scale-95 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Add Student</span>
                </button>
              </div>
            </form>

            {quickError && (
              <div className="mt-3 p-2.5 text-xs rounded-xl bg-rose-950/70 text-rose-300 border border-rose-500/40 flex items-center gap-1.5 animate-fadeIn">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                <span>{quickError}</span>
              </div>
            )}

            {quickSuccess && (
              <div className="mt-3 p-2.5 text-xs rounded-xl bg-emerald-950/70 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5 animate-fadeIn">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>{quickSuccess}</span>
              </div>
            )}
          </div>

          {/* Roster & Shortage Table Container */}
          <div className="galaxy-card rounded-3xl overflow-hidden">
            
            <div className="p-5 border-b border-indigo-500/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <button
                  onClick={() => setActiveFilter('all')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activeFilter === 'all'
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.4)]'
                      : 'bg-slate-800/60 text-slate-400 hover:text-white'
                  }`}
                >
                  All ({students.length})
                </button>
                <button
                  onClick={() => setActiveFilter('shortage')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeFilter === 'shortage'
                      ? 'bg-rose-600 text-white shadow-[0_0_12px_rgba(244,63,94,0.5)]'
                      : 'bg-rose-950/40 text-rose-400 border border-rose-500/30 hover:bg-rose-950/80'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Shortage &lt;{targetPercentage}% ({shortageCount})</span>
                </button>
                <button
                  onClick={() => setActiveFilter('condonation')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activeFilter === 'condonation'
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'bg-amber-950/40 text-amber-400 border border-amber-500/30'
                  }`}
                >
                  Medical (65-74%)
                </button>
                <button
                  onClick={() => setActiveFilter('safe')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activeFilter === 'safe'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/30'
                  }`}
                >
                  Eligible ≥{targetPercentage}% ({safeCount})
                </button>
              </div>

              <div className="relative min-w-[220px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by student name, roll no or USN..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-indigo-500/30 bg-[#090b1c] text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-indigo-500/20 text-[11px] font-bold text-indigo-300 uppercase tracking-wider bg-slate-900/60">
                    <th className="py-3.5 px-4">Roll No / USN</th>
                    <th className="py-3.5 px-4">Student Name</th>
                    <th className="py-3.5 px-4">Attended / Total</th>
                    <th className="py-3.5 px-4">Percentage</th>
                    <th className="py-3.5 px-4">Shortage Status & Recovery</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-indigo-500/10 text-xs">
                  {filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-400">
                        No students match the current filter.
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map(st => {
                      const metrics = calculateAttendance(st.attended, totalClasses, targetPercentage);
                      const isCritical = metrics.percentage < 65;
                      const isShortage = metrics.isShortage;

                      return (
                        <tr 
                          key={st.id} 
                          className={`hover:bg-indigo-950/40 transition-colors ${
                            isCritical ? 'bg-rose-950/20' : ''
                          }`}
                        >
                          <td className="py-3.5 px-4 font-mono font-bold text-cyan-300">
                            {st.rollNo}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-bold text-white">
                              {st.name}
                            </div>
                            {st.email && (
                              <div className="text-[11px] text-slate-400">
                                {st.email}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 font-medium text-slate-300">
                            <span className="font-bold text-white">{st.attended}</span> / {totalClasses}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <span className={`font-black ${
                                isCritical 
                                  ? 'text-rose-400' 
                                  : isShortage 
                                    ? 'text-amber-400' 
                                    : 'text-emerald-400'
                              }`}>
                                {metrics.formattedPercentage}%
                              </span>
                              <div className="w-16 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                                <div 
                                  className={`h-full rounded-full ${
                                    isCritical ? 'bg-rose-500' : isShortage ? 'bg-amber-500' : 'bg-emerald-500'
                                  }`}
                                  style={{ width: `${Math.min(100, metrics.percentage)}%` }}
                                />
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            {isShortage ? (
                              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-rose-950/70 border border-rose-500/50 text-rose-300 text-[11px]">
                                <AlertTriangle className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                                <span>
                                  <strong>Detained:</strong> Needs <strong>{metrics.classesToAttend}</strong> {metrics.classesToAttend === 1 ? 'class' : 'classes'}
                                </span>
                              </div>
                            ) : (
                              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-[11px]">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                                <span>
                                  <strong>Eligible</strong> ({metrics.classesCanBunk} safe bunks)
                                </span>
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-1.5 justify-end">
                              <button
                                onClick={() => setEditingStudent({
                                  id: st.id,
                                  name: st.name,
                                  rollNo: st.rollNo,
                                  attended: st.attended
                                })}
                                className="p-1.5 text-slate-400 hover:text-cyan-300 rounded-lg hover:bg-slate-800 transition-colors"
                                title="Edit Student (Name, Roll No / USN)"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleAdjustStudent(st.id, 1)}
                                className="w-7 h-7 rounded-lg bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 font-bold text-xs flex items-center justify-center hover:bg-emerald-900"
                                title="Add +1 attended class"
                              >
                                +1
                              </button>
                              <button
                                onClick={() => handleAdjustStudent(st.id, -1)}
                                className="w-7 h-7 rounded-lg bg-rose-950/80 text-rose-300 border border-rose-500/40 font-bold text-xs flex items-center justify-center hover:bg-rose-900"
                                title="Minus -1 attended class"
                              >
                                -1
                              </button>
                              <button
                                onClick={() => handleDeleteStudent(st)}
                                className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition-colors"
                                title="Delete student"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </>
      )}

      {/* Accept Confirmation Dialog with Custom Remarks */}
      {acceptingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="galaxy-card rounded-3xl border border-emerald-500/40 p-6 shadow-2xl w-full max-w-md text-white">
            <h3 className="font-black text-lg text-emerald-300 flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-5 h-5" />
              <span>Approve Document & Send Email</span>
            </h3>
            <p className="text-xs text-slate-300 mb-4">
              You are approving <strong>{acceptingItem.studentName}</strong> ({acceptingItem.rollNo}) for {acceptingItem.docType}.
            </p>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-emerald-300 mb-1">
                  Condonation Classes Credited (Optional)
                </label>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={acceptCredits}
                  onChange={(e) => setAcceptCredits(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-emerald-500/30 bg-[#090b1c] text-emerald-300 font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  Adds excused attendance credits (capped at total conducted) to this student's roster records.
                </p>
              </div>
              <div>
                <label className="block text-xs font-bold text-indigo-300 mb-1">
                  Optional Approval Remarks (Sent in Email to Student)
                </label>
                <textarea
                  rows={3}
                  value={acceptRemarks}
                  onChange={(e) => setAcceptRemarks(e.target.value)}
                  placeholder="e.g. Medical certificate verified. Attendance exemption granted for 8 missed classes."
                  className="w-full p-2.5 text-xs rounded-xl border border-indigo-500/30 bg-[#090b1c] text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAcceptingItem(null)}
                  className="px-4 py-2 text-xs font-bold text-slate-400 rounded-xl hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmAccept}
                  className="px-5 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.4)] flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Acceptance Email</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reject Confirmation Dialog with Reason */}
      {rejectingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="galaxy-card rounded-3xl border border-rose-500/40 p-6 shadow-2xl w-full max-w-md text-white">
            <h3 className="font-black text-lg text-rose-400 flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5" />
              <span>Reject Application & Notify Student</span>
            </h3>
            <p className="text-xs text-slate-300 mb-4">
              Specify reason for rejecting <strong>{rejectingItem.studentName}</strong>'s submission:
            </p>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-rose-300 mb-1">
                  Rejection Reason *
                </label>
                <textarea
                  rows={3}
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="e.g. Doctor's registration number and clinic stamp missing. Please resubmit an official certificate."
                  className="w-full p-2.5 text-xs rounded-xl border border-rose-500/40 bg-[#090b1c] text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRejectingItem(null)}
                  className="px-4 py-2 text-xs font-bold text-slate-400 rounded-xl hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReject}
                  className="px-5 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white rounded-xl shadow-[0_0_15px_rgba(244,63,94,0.4)] flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Rejection Email</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Document Lightbox Preview */}
      {previewDocUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg animate-fadeIn">
          <div className="galaxy-card rounded-3xl border border-indigo-500/40 p-4 max-w-xl w-full relative">
            <button
              onClick={() => setPreviewDocUrl(null)}
              className="absolute top-3 right-3 p-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h4 className="text-sm font-bold text-white mb-3">Student Document High-Resolution Proof</h4>
            <div className="max-h-[75vh] overflow-auto rounded-xl border border-slate-700 bg-black flex items-center justify-center p-2">
              {previewDocUrl.startsWith('data:application/pdf') ? (
                <iframe src={previewDocUrl} title="Document Proof" className="w-full h-[65vh] rounded-lg bg-white" />
              ) : (
                <img src={previewDocUrl} alt="Document Proof" className="max-w-full h-auto rounded-lg" />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <TakeAttendanceModal
        isOpen={rollCallOpen}
        onClose={() => { setRollCallOpen(false); setEditingSession(null); }}
        currentClass={currentClass}
        onSaveSession={handleSaveRollCall}
        onAddStudent={handleAddStudents}
        editingSession={editingSession}
      />

      <ConfirmDialog
        isOpen={Boolean(confirmState)}
        title={confirmState?.title}
        message={confirmState?.message}
        confirmText="Delete"
        onConfirm={handleExecuteConfirm}
        onCancel={() => setConfirmState(null)}
        designTheme={designTheme}
      />

      <AddStudentModal
        isOpen={addStudentOpen}
        onClose={() => setAddStudentOpen(false)}
        currentClass={currentClass}
        onAddStudents={handleAddStudents}
      />

      {/* Edit Student Record Modal */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0e1024] rounded-3xl border border-cyan-500/40 shadow-2xl w-full max-w-md overflow-hidden text-white">
            <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-indigo-950/40">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                  <Edit3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">
                    Edit Student Record
                  </h3>
                  <p className="text-[11px] text-indigo-300">
                    Update student full name, roll number, or USN
                  </p>
                </div>
              </div>
              <button
                onClick={() => setEditingStudent(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditStudent} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-indigo-300 mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Student Full Name *</span>
                </label>
                <input
                  type="text"
                  value={editingStudent.name}
                  onChange={(e) => setEditingStudent({ ...editingStudent, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-indigo-500/30 bg-[#080916] text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-indigo-300 mb-1 flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-purple-400" />
                  <span>Roll No or USN *</span>
                </label>
                <input
                  type="text"
                  value={editingStudent.rollNo}
                  onChange={(e) => setEditingStudent({ ...editingStudent, rollNo: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-indigo-500/30 bg-[#080916] text-cyan-300 text-sm font-mono uppercase focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-indigo-300 mb-1">
                  Classes Attended (out of {totalClasses})
                </label>
                <input
                  type="number"
                  min="0"
                  max={totalClasses}
                  value={editingStudent.attended}
                  onChange={(e) => setEditingStudent({ ...editingStudent, attended: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-indigo-500/30 bg-[#080916] text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingStudent(null)}
                  className="px-4 py-2 text-xs font-bold rounded-xl border border-indigo-500/30 text-slate-300 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create New Class Modal */}
      {newClassModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
          <div className="galaxy-card rounded-3xl border border-indigo-500/40 p-6 shadow-2xl w-full max-w-sm">
            <h3 className="font-black text-lg text-white mb-4">
              Add New Class / Batch
            </h3>
            <form onSubmit={handleCreateNewClass} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Course Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Cloud Computing"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-indigo-500/30 bg-[#090b1c] text-xs text-white"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Code
                  </label>
                  <input
                    type="text"
                    placeholder="CS405"
                    value={newClassCode}
                    onChange={(e) => setNewClassCode(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-indigo-500/30 bg-[#090b1c] text-xs font-mono uppercase text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Section
                  </label>
                  <input
                    type="text"
                    placeholder="CSE-4A"
                    value={newClassSection}
                    onChange={(e) => setNewClassSection(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-indigo-500/30 bg-[#090b1c] text-xs text-white"
                  />
                </div>
              </div>
              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNewClassModalOpen(false)}
                  className="px-3.5 py-1.5 text-xs text-slate-400 rounded-xl hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-[0_0_12px_rgba(99,102,241,0.4)]"
                >
                  Create Batch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
