import React from 'react';
import {
  X,
  User,
  Mail,
  School,
  Hash,
  BookOpen,
  Building2,
  Calendar,
  Layers,
  Edit3,
  Trash2,
  GraduationCap,
  Users,
  ShieldCheck
} from 'lucide-react';

function getInitials(name, fallback) {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return fallback;
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function ProfileField({ icon: Icon, label, value, mono = false }) {
  return (
    <div className="p-3 rounded-2xl bg-[#090b1c] border border-indigo-500/25 flex items-start gap-2.5">
      <div className="p-2 rounded-xl bg-indigo-950/80 text-cyan-400 border border-indigo-500/30 flex-shrink-0">
        <Icon className="w-4 h-4" />
      </div>
      <div className="min-w-0 flex-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
          {label}
        </span>
        <span className={`text-xs font-bold text-white break-words block mt-0.5 ${mono ? 'font-mono text-cyan-300' : ''}`}>
          {value || 'Not set'}
        </span>
      </div>
    </div>
  );
}

/**
 * Displays the Student Profile or Teacher/Faculty Profile card with edit and clear actions.
 */
export default function ProfileModal({
  isOpen,
  onClose,
  role,
  studentData,
  teacherData,
  stats = {},
  onEdit,
  onClear
}) {
  if (!isOpen) return null;

  const isTeacher = role === 'teacher';
  const displayName = isTeacher
    ? (teacherData?.teacherName || 'Faculty Member')
    : (studentData?.studentName || 'Student');
  const initials = getInitials(displayName, isTeacher ? 'FC' : 'ST');

  return (
    <div role="dialog" aria-modal="true" aria-label={isTeacher ? 'Teacher Profile' : 'Student Profile'} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="galaxy-card rounded-3xl border border-indigo-500/40 shadow-2xl w-full max-w-xl max-h-[92vh] flex flex-col overflow-hidden text-white">

        {/* Header */}
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-indigo-950/40">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-base text-white shadow-lg ${
              isTeacher
                ? 'bg-gradient-to-tr from-purple-600 via-indigo-600 to-rose-600 shadow-[0_0_20px_rgba(168,85,247,0.45)]'
                : 'bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 shadow-[0_0_20px_rgba(6,182,212,0.45)]'
            }`}>
              {initials}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg font-black text-white">
                  {isTeacher ? 'Teacher / Faculty Profile' : 'Student Profile'}
                </h2>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border flex items-center gap-1 ${
                  isTeacher
                    ? 'bg-purple-950 text-purple-300 border-purple-500/40'
                    : 'bg-cyan-950 text-cyan-300 border-cyan-500/40'
                }`}>
                  {isTeacher ? <Users className="w-3 h-3" /> : <GraduationCap className="w-3 h-3" />}
                  <span>{isTeacher ? 'Faculty' : 'Student'}</span>
                </span>
              </div>
              <p className="text-xs text-indigo-300">
                {displayName}
                {isTeacher && teacherData?.subjectCode ? ` • ${teacherData.subjectCode}` : ''}
                {!isTeacher && studentData?.rollNo ? ` • ${studentData.rollNo}` : ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close profile"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">

          {/* Quick Stats Strip */}
          {isTeacher ? (
            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-2xl bg-[#090b1c] border border-purple-500/30 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Courses</span>
                <span className="text-xl font-black text-purple-300">{stats.classCount ?? 0}</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#090b1c] border border-cyan-500/30 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Students</span>
                <span className="text-xl font-black text-cyan-300">{stats.studentCount ?? 0}</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#090b1c] border border-amber-500/30 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Pending Docs</span>
                <span className="text-xl font-black text-amber-300">{stats.pendingDocs ?? 0}</span>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-2xl bg-[#090b1c] border border-cyan-500/30 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Attendance</span>
                <span className="text-xl font-black text-cyan-300">{stats.overallPercentage ?? '0.0'}%</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#090b1c] border border-indigo-500/30 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Subjects</span>
                <span className="text-xl font-black text-white">{stats.subjectCount ?? 0}</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#090b1c] border border-emerald-500/30 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Target</span>
                <span className="text-xl font-black text-emerald-300">{studentData?.targetPercentage || 75}%</span>
              </div>
            </div>
          )}

          {/* Profile Fields Grid */}
          {isTeacher ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ProfileField icon={User} label="Faculty Full Name" value={teacherData?.teacherName} />
              <ProfileField icon={BookOpen} label="Subject Code" value={teacherData?.subjectCode} mono />
              <ProfileField icon={Mail} label="Faculty Email" value={teacherData?.teacherEmail} />
              <ProfileField icon={School} label="College / University" value={teacherData?.collegeName} />
              <div className="sm:col-span-2">
                <ProfileField icon={Building2} label="Department / Branch" value={teacherData?.department} />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ProfileField icon={User} label="Student Full Name" value={studentData?.studentName} />
              <ProfileField icon={Hash} label="USN / Roll Number" value={studentData?.rollNo} mono />
              <ProfileField icon={Mail} label="Email Address" value={studentData?.studentEmail} />
              <ProfileField icon={School} label="College / University" value={studentData?.collegeName} />
              <ProfileField icon={Calendar} label="Academic Year" value={studentData?.academicYear} />
              <ProfileField icon={Layers} label="Semester & Division" value={`${studentData?.semester || ''} • ${studentData?.division || ''}`} />
              <div className="sm:col-span-2">
                <ProfileField icon={Building2} label="Department / Branch" value={studentData?.branch} />
              </div>
            </div>
          )}

          {/* Verification Badge */}
          <div className="p-3 rounded-2xl bg-indigo-950/50 border border-indigo-500/30 flex items-center gap-2.5 text-xs text-indigo-200">
            <ShieldCheck className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <span>
              {isTeacher
                ? 'Faculty profile is synced with daily roll-call logs and student approval notifications.'
                : 'Student profile is synced across attendance tracking, VTU schemes, and faculty roll-calls.'}
            </span>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-indigo-500/20">
            {onClear ? (
              <button
                type="button"
                onClick={onClear}
                className="w-full sm:w-auto px-4 py-2 rounded-xl border border-rose-500/40 bg-rose-950/40 text-rose-300 hover:text-white hover:bg-rose-600/40 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Profile</span>
              </button>
            ) : <div />}

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-initial px-4 py-2 rounded-xl border border-indigo-500/30 text-slate-300 hover:bg-slate-800 text-xs font-bold"
              >
                Close
              </button>
              {onEdit && (
                <button
                  type="button"
                  onClick={onEdit}
                  className="flex-1 sm:flex-initial px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center justify-center gap-1.5"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
