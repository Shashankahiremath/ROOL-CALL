import React, { useState, useEffect } from 'react';
import {
  Users,
  User,
  Hash,
  Mail,
  School,
  ArrowRight,
  Sparkles,
  X,
  AlertCircle,
  ShieldCheck,
  BookOpen,
  Trash2
} from 'lucide-react';
import { BRANCHES } from '../utils/enrollmentStorage';
import { ALL_SEMESTERS, VTU_ALL_SEMESTERS_DATA } from '../utils/vtuPresets';
import confetti from 'canvas-confetti';

const ALL_SUBJECT_SUGGESTIONS = ALL_SEMESTERS.flatMap((sem) =>
  (VTU_ALL_SEMESTERS_DATA[sem] || []).map((s) => ({ code: s.code, name: s.name, semester: sem }))
);

export default function TeacherOnboardingModal({
  isOpen,
  onClose,
  onSubmitDetails,
  onClearDetails,
  hasSavedDetails = false,
  initialData,
  isMandatory = false
}) {
  const [name, setName] = useState(initialData?.teacherName || '');
  const [subjectCode, setSubjectCode] = useState(initialData?.subjectCode || '');
  const [email, setEmail] = useState(initialData?.teacherEmail || '');
  const [department, setDepartment] = useState(initialData?.department || BRANCHES[0]);
  const [collegeName, setCollegeName] = useState(initialData?.collegeName || '');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName(initialData?.teacherName || '');
      setSubjectCode(initialData?.subjectCode || '');
      setEmail(initialData?.teacherEmail || '');
      setDepartment(initialData?.department || BRANCHES[0]);
      setCollegeName(initialData?.collegeName || '');
      setErrorMsg('');
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please enter your full name (Mandatory).');
      return;
    }
    if (!subjectCode.trim()) {
      setErrorMsg('Please enter your Subject Code (Mandatory).');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid Faculty Email (Mandatory).');
      return;
    }
    if (!collegeName.trim()) {
      setErrorMsg('Please enter your College / University name (Mandatory).');
      return;
    }
    if (!department) {
      setErrorMsg('Please select your Department / Branch (Mandatory).');
      return;
    }
    setErrorMsg('');

    try {
      confetti({ particleCount: 45, spread: 60, origin: { y: 0.7 } });
    } catch (err) {}

    onSubmitDetails({
      teacherName: name.trim(),
      subjectCode: subjectCode.trim().toUpperCase(),
      teacherEmail: email.trim().toLowerCase(),
      department,
      collegeName: collegeName.trim()
    });
  };

  const handleClear = () => {
    setName('');
    setSubjectCode('');
    setEmail('');
    setDepartment(BRANCHES[0]);
    setCollegeName('');
    setErrorMsg('');
    if (onClearDetails) {
      onClearDetails();
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Faculty Registration and Profile" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="galaxy-card rounded-3xl border border-purple-500/50 shadow-2xl w-full max-w-xl max-h-[92vh] flex flex-col overflow-hidden transition-all text-white">

        {/* Header */}
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-indigo-950/40">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-rose-600 flex items-center justify-center text-white shadow-[0_0_20px_rgba(168,85,247,0.5)]">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-white">
                  {isMandatory ? 'Hello! 👋 Faculty Registration' : 'Faculty Profile Details'}
                </h2>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/40 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-purple-400" />
                  <span>{isMandatory ? 'First-Time Setup' : 'Teacher Profile'}</span>
                </span>
              </div>
              <p className="text-xs text-indigo-300">
                {isMandatory
                  ? 'Hello! Please enter all required faculty details (*) before entering Faculty Command.'
                  : 'Update your faculty name, subject code, email, college, and department details.'}
              </p>
            </div>
          </div>

          {!isMandatory && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close faculty profile modal"
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Close window"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Info Banner */}
        <div className="px-5 py-3 bg-gradient-to-r from-purple-950/90 to-indigo-950/90 border-b border-indigo-500/20 flex items-center gap-3 text-xs text-slate-300">
          <Sparkles className="w-4 h-4 text-purple-400 flex-shrink-0" />
          <span>
            Your name and department appear on daily roll-calls, approval notices, and shortage exports.
          </span>
        </div>

        {/* Validation Error Alert */}
        {errorMsg && (
          <div className="mx-6 mt-4 p-3 rounded-2xl bg-rose-950/80 border border-rose-500/60 flex items-center gap-2.5 text-rose-200 text-xs font-bold">
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#090b1c] border border-indigo-500/30 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-purple-400" />
                    <span>Faculty Full Name *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Prof. Meera Nair"
                    value={name}
                    onChange={(e) => { setName(e.target.value); setErrorMsg(''); }}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-slate-500"
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Subject Code *</span>
                  </label>
                  <input
                    type="text"
                    required
                    list="vtu-subject-codes"
                    placeholder="e.g. BCS401 or BMAT101"
                    value={subjectCode}
                    onChange={(e) => { setSubjectCode(e.target.value); setErrorMsg(''); }}
                    className="w-full px-3 py-2 text-xs font-mono uppercase rounded-xl border border-indigo-500/30 bg-[#0e1024] text-cyan-300 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-slate-500"
                  />
                  <datalist id="vtu-subject-codes">
                    {ALL_SUBJECT_SUGGESTIONS.map((s) => (
                      <option key={`${s.semester}-${s.code}`} value={s.code}>
                        {s.name} ({s.semester})
                      </option>
                    ))}
                  </datalist>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Faculty Email *</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. meera.cs@college.edu"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setErrorMsg(''); }}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-slate-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                    <School className="w-3.5 h-3.5 text-cyan-400" />
                    <span>College / University *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. VTU Engineering College"
                    value={collegeName}
                    onChange={(e) => { setCollegeName(e.target.value); setErrorMsg(''); }}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Department / Branch *
                </label>
                <select
                  required
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white"
                >
                  {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                {isMandatory && onClose && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-4 py-2 text-xs font-bold rounded-xl border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  >
                    Return to Role Selection
                  </button>
                )}
                {onClearDetails && (hasSavedDetails || name || subjectCode || email) && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="w-full sm:w-auto px-4 py-2 text-xs font-bold rounded-xl border border-rose-500/40 bg-rose-950/40 text-rose-300 hover:text-white hover:bg-rose-600/40 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear Saved Details</span>
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 text-white font-black text-sm shadow-[0_0_20px_rgba(168,85,247,0.45)] flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <span>Save Details & Enter Faculty Command</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
