import React, { useState } from 'react';
import { 
  GraduationCap, 
  User, 
  Hash, 
  Mail, 
  School, 
  Layers, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  BookOpen,
  X,
  Target,
  Zap,
  AlertCircle,
  ShieldCheck
} from 'lucide-react';
import { BRANCHES, YEARS, SEMESTERS, DIVISIONS } from '../utils/enrollmentStorage';
import { VTU_ALL_SEMESTERS_DATA } from '../utils/vtuPresets';
import confetti from 'canvas-confetti';

export default function StudentOnboardingModal({ 
  isOpen, 
  onClose, 
  onSubmitDetails, 
  initialData,
  isMandatory = false
}) {
  const [name, setName] = useState(initialData?.studentName || '');
  const [rollNo, setRollNo] = useState(initialData?.rollNo || '');
  const [email, setEmail] = useState(initialData?.studentEmail || initialData?.email || '');
  const [year, setYear] = useState(initialData?.academicYear || initialData?.year || '2nd Year');
  const [semester, setSemester] = useState(initialData?.semester || 'Semester 4');
  const [branch, setBranch] = useState(initialData?.branch || BRANCHES[0]);
  const [division, setDivision] = useState(initialData?.division || DIVISIONS[0]);
  const [collegeName, setCollegeName] = useState(initialData?.collegeName || 'VTU Engineering College');
  const [targetPercentage, setTargetPercentage] = useState(initialData?.targetPercentage || 75);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const currentSemesterSubjects = VTU_ALL_SEMESTERS_DATA[semester] || [];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please enter your full name (Mandatory).');
      return;
    }
    if (!rollNo.trim()) {
      setErrorMsg('Please enter your College USN / Roll Number (Mandatory).');
      return;
    }
    setErrorMsg('');

    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    } catch (e) {}

    const payload = {
      studentName: name.trim(),
      rollNo: rollNo.trim().toUpperCase(),
      email: email.trim().toLowerCase() || `${rollNo.trim().toLowerCase()}@college.edu`,
      year,
      semester,
      branch,
      division,
      collegeName: collegeName.trim() || 'VTU Engineering College',
      targetPercentage: Number(targetPercentage) || 75
    };

    onSubmitDetails(payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="galaxy-card rounded-3xl border border-cyan-500/50 shadow-2xl w-full max-w-2xl max-h-[94vh] flex flex-col overflow-hidden transition-all text-white">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-indigo-950/40">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-[0_0_20px_rgba(6,182,212,0.5)]">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-white">
                  {isMandatory ? 'Mandatory Student Registration' : 'Student Academic Details'}
                </h2>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-cyan-400" />
                  <span>{isMandatory ? 'Required Step' : 'Student Profile'}</span>
                </span>
              </div>
              <p className="text-xs text-indigo-300">
                {isMandatory 
                  ? 'Please fill in your details below before entering. All fields marked with * are required.' 
                  : 'Update your official student record and semester syllabus settings.'}
              </p>
            </div>
          </div>

          {!isMandatory && onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Close window"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Mandatory Information Banner */}
        <div className="px-5 py-3 bg-gradient-to-r from-indigo-950/90 to-purple-950/90 border-b border-indigo-500/20 flex items-center gap-3 text-xs text-slate-300">
          <Sparkles className="w-4 h-4 text-cyan-400 flex-shrink-0" />
          <span>
            These details automatically link with faculty daily attendance roll-calls and load your VTU courses for <strong className="text-cyan-300">{semester}</strong>.
          </span>
        </div>

        {/* Validation Error Alert */}
        {errorMsg && (
          <div className="mx-6 mt-4 p-3 rounded-2xl bg-rose-950/80 border border-rose-500/60 flex items-center gap-2.5 text-rose-200 text-xs font-bold animate-shake">
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <form onSubmit={handleFormSubmit} className="space-y-4">

            {/* Semester Selection Grid */}
            <div className="p-4 rounded-2xl bg-[#090b1c] border border-indigo-500/30">
              <label className="block text-xs font-bold text-cyan-300 mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <School className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Current Semester *</span>
                </span>
                <span className="text-[11px] text-slate-400">Selected: <strong className="text-white">{semester}</strong></span>
              </label>

              <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                {SEMESTERS.map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSemester(s)}
                    className={`py-2 px-1 rounded-xl text-xs font-bold transition-all text-center ${
                      semester === s
                        ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_12px_rgba(6,182,212,0.5)] scale-105 border border-cyan-400'
                        : 'bg-[#0e1024] text-slate-300 hover:text-white border border-indigo-500/20 hover:border-indigo-500/50'
                    }`}
                  >
                    {s.replace('Semester ', 'Sem ')}
                  </button>
                ))}
              </div>

              {/* Dynamic Course list preview */}
              <div className="mt-3 pt-2.5 border-t border-indigo-500/20 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  Includes <strong className="text-cyan-300 font-bold">{currentSemesterSubjects.length} courses</strong> for {semester}
                </span>
                <div className="flex gap-1 overflow-hidden">
                  {currentSemesterSubjects.slice(0, 3).map((sub, i) => (
                    <span key={i} className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-950 text-slate-300 border border-indigo-500/20">
                      {sub.code}
                    </span>
                  ))}
                  {currentSemesterSubjects.length > 3 && (
                    <span className="text-[10px] px-1.5 py-0.5 text-slate-400">+{currentSemesterSubjects.length - 3} more</span>
                  )}
                </div>
              </div>
            </div>

            {/* Student Mandatory Credentials */}
            <div className="p-4 rounded-2xl bg-[#090b1c] border border-indigo-500/30 space-y-3">
              <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
                Official Student Identity
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Student Full Name *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={name}
                    onChange={(e) => { setName(e.target.value); setErrorMsg(''); }}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-slate-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                    <Hash className="w-3.5 h-3.5 text-cyan-400" />
                    <span>USN / College Roll Number *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 1MS22CS045"
                    value={rollNo}
                    onChange={(e) => { setRollNo(e.target.value); setErrorMsg(''); }}
                    className="w-full px-3 py-2 text-xs font-mono uppercase rounded-xl border border-indigo-500/30 bg-[#0e1024] text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-slate-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Email Address</span>
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. rahul.cs22@college.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-slate-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                    <School className="w-3.5 h-3.5 text-cyan-400" />
                    <span>College / University</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. VTU Engineering College"
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-slate-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Department / Branch *
                  </label>
                  <select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white truncate"
                  >
                    {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Section / Division *
                  </label>
                  <select
                    value={division}
                    onChange={(e) => setDivision(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white"
                  >
                    {DIVISIONS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Target Attendance & Threshold */}
            <div className="p-4 rounded-2xl bg-[#090b1c] border border-indigo-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-cyan-400" />
                  <span>Target Minimum Attendance %</span>
                </span>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  75% is the mandatory university threshold (85% standard).
                </p>
              </div>

              <div className="flex items-center gap-2">
                {[75, 80, 85].map((pct) => (
                  <button
                    type="button"
                    key={pct}
                    onClick={() => setTargetPercentage(pct)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      Number(targetPercentage) === pct
                        ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                        : 'bg-[#0e1024] text-slate-400 border border-indigo-500/30 hover:text-white'
                    }`}
                  >
                    {pct}% {pct === 75 ? '(Minimum)' : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Submit Button */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3">
              {isMandatory && onClose ? (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-4 py-2 text-xs font-bold rounded-xl border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  Return to Role Selection
                </button>
              ) : <div />}

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-black text-sm shadow-[0_0_20px_rgba(6,182,212,0.5)] flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <span>Save Details & Enter Student Hub</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}
