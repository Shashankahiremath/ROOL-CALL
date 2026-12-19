import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  User, 
  Hash, 
  Mail, 
  School, 
  ArrowRight, 
  Sparkles, 
  X,
  Target,
  AlertCircle,
  ShieldCheck,
  Trash2,
  Layers,
  Check
} from 'lucide-react';
import { BRANCHES, SEMESTERS, DIVISIONS, YEARS } from '../utils/enrollmentStorage';
import { VTU_ALL_SEMESTERS_DATA } from '../utils/vtuPresets';
import confetti from 'canvas-confetti';

export default function StudentOnboardingModal({ 
  isOpen, 
  onClose, 
  onSubmitDetails, 
  onClearDetails,
  hasSavedDetails = false,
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
  const [collegeName, setCollegeName] = useState(initialData?.collegeName || '');
  const [targetPercentage, setTargetPercentage] = useState(initialData?.targetPercentage || 75);
  const [showAllSemPicker, setShowAllSemPicker] = useState(false);
  const [pickerSemFilter, setPickerSemFilter] = useState('ALL');
  const [selectedSubjectKeys, setSelectedSubjectKeys] = useState(() =>
    (VTU_ALL_SEMESTERS_DATA[initialData?.semester || 'Semester 4'] || []).map(
      (s) => `${initialData?.semester || 'Semester 4'}::${s.code}`
    )
  );
  const [hasCustomizedSubjects, setHasCustomizedSubjects] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      const initSem = SEMESTERS.includes(initialData?.semester) ? initialData.semester : 'Semester 4';
      setName(initialData?.studentName || '');
      setRollNo(initialData?.rollNo || '');
      setEmail(initialData?.studentEmail || initialData?.email || '');
      setYear(initialData?.academicYear || initialData?.year || '2nd Year');
      setSemester(initSem);
      setBranch(initialData?.branch || BRANCHES[0]);
      setDivision(initialData?.division || DIVISIONS[0]);
      setCollegeName(initialData?.collegeName || '');
      setTargetPercentage(initialData?.targetPercentage || 75);
      setShowAllSemPicker(false);
      setPickerSemFilter('ALL');
      setHasCustomizedSubjects(false);
      setSelectedSubjectKeys(
        (VTU_ALL_SEMESTERS_DATA[initSem] || []).map((s) => `${initSem}::${s.code}`)
      );
      setErrorMsg('');
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const currentSemesterSubjects = VTU_ALL_SEMESTERS_DATA[semester] || [];

  const allCatalogSubjects = SEMESTERS.flatMap((sem) =>
    (VTU_ALL_SEMESTERS_DATA[sem] || []).map((sub) => ({ ...sub, semester: sem }))
  );

  const visiblePickerSubjects = pickerSemFilter === 'ALL'
    ? allCatalogSubjects
    : allCatalogSubjects.filter((s) => s.semester === pickerSemFilter);

  const handleSemesterPick = (nextSem) => {
    setSemester(nextSem);
    if (!hasCustomizedSubjects) {
      setSelectedSubjectKeys(
        (VTU_ALL_SEMESTERS_DATA[nextSem] || []).map((s) => `${nextSem}::${s.code}`)
      );
    }
  };

  const toggleSubjectKey = (key) => {
    setHasCustomizedSubjects(true);
    setSelectedSubjectKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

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
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid Email Address (Mandatory).');
      return;
    }
    if (!collegeName.trim()) {
      setErrorMsg('Please enter your College / University name (Mandatory).');
      return;
    }
    if (!year || !semester || !branch || !division) {
      setErrorMsg('Please complete Academic Year, Semester, Branch, and Division.');
      return;
    }
    setErrorMsg('');

    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    } catch (e) {}

    const chosenSubjects = hasCustomizedSubjects && selectedSubjectKeys.length > 0
      ? allCatalogSubjects.filter((s) => selectedSubjectKeys.includes(`${s.semester}::${s.code}`))
      : null;

    const payload = {
      studentName: name.trim(),
      rollNo: rollNo.trim().toUpperCase(),
      email: email.trim().toLowerCase(),
      year,
      semester,
      branch,
      division,
      collegeName: collegeName.trim(),
      targetPercentage: Number(targetPercentage) || 75,
      selectedSubjects: chosenSubjects
    };

    onSubmitDetails(payload);
  };

  const handleClear = () => {
    setName('');
    setRollNo('');
    setEmail('');
    setYear('2nd Year');
    setSemester('Semester 4');
    setBranch(BRANCHES[0]);
    setDivision(DIVISIONS[0]);
    setCollegeName('');
    setTargetPercentage(75);
    setErrorMsg('');
    if (onClearDetails) {
      onClearDetails();
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Student Registration and Details" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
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
                  {isMandatory ? 'Hello! 👋 Student Registration' : 'Student Academic Details'}
                </h2>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-cyan-400" />
                  <span>{isMandatory ? 'Required Step' : 'Student Profile'}</span>
                </span>
              </div>
              <p className="text-xs text-indigo-300">
                {isMandatory 
                  ? 'Hello! Please fill in your details below before entering. All fields marked with * are required.' 
                  : 'Update your official student record and semester syllabus settings.'}
              </p>
            </div>
          </div>

          {!isMandatory && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close student details modal"
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Close window"
            >
              <X className="w-5 h-5" aria-hidden="true" />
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
                    onClick={() => handleSemesterPick(s)}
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

              {/* Dynamic Course list preview + All Semesters Subject Picker */}
              <div className="mt-3 pt-2.5 border-t border-indigo-500/20 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-400">
                    Selected <strong className="text-cyan-300 font-bold">{selectedSubjectKeys.length} courses</strong>
                    {hasCustomizedSubjects ? ' (custom across semesters)' : ` for ${semester}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAllSemPicker((prev) => !prev)}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-indigo-950/90 hover:bg-indigo-900 text-cyan-300 border border-cyan-500/40 flex items-center gap-1 transition-colors"
                  >
                    <Layers className="w-3 h-3 text-cyan-400" />
                    <span>{showAllSemPicker ? 'Hide All-Sem Subject Options' : 'Pick Subjects from All Semesters (Sem 1–8)'}</span>
                  </button>
                </div>

                {!showAllSemPicker ? (
                  <div className="flex flex-wrap gap-1 overflow-hidden">
                    {currentSemesterSubjects.slice(0, 4).map((sub, i) => (
                      <span key={i} className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-950 text-slate-300 border border-indigo-500/20">
                        {sub.code}
                      </span>
                    ))}
                    {currentSemesterSubjects.length > 4 && (
                      <span className="text-[10px] px-1.5 py-0.5 text-slate-400">+{currentSemesterSubjects.length - 4} more</span>
                    )}
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-[#0e1024] border border-indigo-500/30 space-y-2.5">
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      <button
                        type="button"
                        onClick={() => setPickerSemFilter('ALL')}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold flex-shrink-0 ${
                          pickerSemFilter === 'ALL'
                            ? 'bg-cyan-500 text-black'
                            : 'bg-[#090b1c] text-slate-300 border border-indigo-500/20'
                        }`}
                      >
                        All Sems ({allCatalogSubjects.length})
                      </button>
                      {SEMESTERS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setPickerSemFilter(s)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold flex-shrink-0 ${
                            pickerSemFilter === s
                              ? 'bg-cyan-500 text-black'
                              : 'bg-[#090b1c] text-slate-300 border border-indigo-500/20'
                          }`}
                        >
                          {s.replace('Semester ', 'Sem ')}
                        </button>
                      ))}
                    </div>

                    <div className="max-h-44 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5 pr-1">
                      {visiblePickerSubjects.map((sub) => {
                        const key = `${sub.semester}::${sub.code}`;
                        const checked = selectedSubjectKeys.includes(key);
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => toggleSubjectKey(key)}
                            className={`p-2 rounded-xl border text-left text-[11px] flex items-center gap-2 transition-all ${
                              checked
                                ? 'bg-cyan-950/60 border-cyan-400/60 text-white'
                                : 'bg-[#090b1c] border-indigo-500/20 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            <span className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 border ${
                              checked ? 'bg-cyan-500 border-cyan-400 text-black' : 'border-slate-600'
                            }`}>
                              {checked && <Check className="w-3 h-3" />}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="font-bold truncate">{sub.name}</div>
                              <div className="text-[10px] font-mono text-cyan-300/80">
                                {sub.semester.replace('Semester ', 'Sem ')} • {sub.code}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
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
                    <span>Email Address *</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. rahul.cs22@college.edu"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setErrorMsg(''); }}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-slate-500"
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
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-slate-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Department / Branch *
                  </label>
                  <select
                    required
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white truncate"
                  >
                    {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Academic Year *
                  </label>
                  <select
                    required
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white"
                  >
                    {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Section / Division *
                  </label>
                  <select
                    required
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
                {onClearDetails && (hasSavedDetails || name || rollNo || email) && (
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
