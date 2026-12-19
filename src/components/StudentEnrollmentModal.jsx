import React, { useState } from 'react';
import { 
  X, 
  Upload, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Send, 
  Sparkles,
  Building,
  Mail,
  User,
  Hash,
  Eye
} from 'lucide-react';
import { BRANCHES, YEARS, SEMESTERS, DIVISIONS, DOC_TYPES } from '../utils/enrollmentStorage';
import { VTU_ALL_SEMESTERS_DATA } from '../utils/vtuPresets';
import confetti from 'canvas-confetti';

export default function StudentEnrollmentModal({ 
  isOpen, 
  onClose, 
  studentProfile,
  subjects = [],
  teacherProfile = null,
  enrollments, 
  onSubmitEnrollment,
  onOpenInbox,
  unreadEmailCount 
}) {
  const [activeTab, setActiveTab] = useState('new'); // 'new' | 'history'
  
  // Form fields
  const [name, setName] = useState(studentProfile?.name || 'Alex Sharma');
  const [rollNo, setRollNo] = useState(studentProfile?.rollNo || 'CS2202');
  const [email, setEmail] = useState(studentProfile?.email || 'alex.sharma@college.edu');
  const [year, setYear] = useState(studentProfile?.year || '2nd Year');
  const [semester, setSemester] = useState(studentProfile?.semester || 'Semester 4');
  const [branch, setBranch] = useState(studentProfile?.branch || BRANCHES[0]);
  const [division, setDivision] = useState(studentProfile?.division || DIVISIONS[0]);
  const [docType, setDocType] = useState(DOC_TYPES[0]);
  const [selectedSubjectCode, setSelectedSubjectCode] = useState('');
  const [assignedSir, setAssignedSir] = useState('');
  const [notes, setNotes] = useState('');

  // Available subjects for selected semester (include student's tracked subjects when on active semester)
  const availableSubjects = React.useMemo(() => {
    const presetList = VTU_ALL_SEMESTERS_DATA[semester] || [];
    const base = semester === studentProfile?.semester && subjects.length > 0
      ? [...subjects, ...presetList]
      : presetList;
    const seen = new Set();
    return base.filter((sub) => {
      const key = (sub.code || sub.name || '').toUpperCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [semester, studentProfile?.semester, subjects]);

  // Sync with studentProfile whenever it changes or modal opens
  React.useEffect(() => {
    if (studentProfile) {
      if (studentProfile.name) setName(studentProfile.name);
      if (studentProfile.rollNo) setRollNo(studentProfile.rollNo);
      if (studentProfile.email) setEmail(studentProfile.email);
      if (studentProfile.year) setYear(studentProfile.year);
      if (studentProfile.semester) setSemester(studentProfile.semester);
      if (studentProfile.branch) setBranch(studentProfile.branch);
      if (studentProfile.division) setDivision(studentProfile.division);
    }
  }, [studentProfile, isOpen]);

  // Keep selected subject valid when semester or available subjects change
  React.useEffect(() => {
    if (availableSubjects.length === 0) {
      setSelectedSubjectCode('');
      return;
    }
    const stillValid = selectedSubjectCode === 'ALL' || availableSubjects.some(
      (s) => s.code === selectedSubjectCode
    );
    if (!stillValid) {
      setSelectedSubjectCode(availableSubjects[0].code);
    }
  }, [availableSubjects, selectedSubjectCode]);

  // Auto-route to the respected faculty / sir handling the selected subject
  React.useEffect(() => {
    if (!selectedSubjectCode) {
      setAssignedSir('');
      return;
    }
    if (
      teacherProfile?.teacherName &&
      teacherProfile?.subjectCode &&
      (teacherProfile.subjectCode.toUpperCase() === selectedSubjectCode.toUpperCase() ||
        selectedSubjectCode === 'ALL')
    ) {
      setAssignedSir(teacherProfile.teacherName);
    } else if (selectedSubjectCode === 'ALL') {
      setAssignedSir(`All ${semester} Faculty`);
    } else {
      setAssignedSir(`Respected Sir (${selectedSubjectCode})`);
    }
  }, [selectedSubjectCode, semester, teacherProfile?.teacherName, teacherProfile?.subjectCode]);
  
  // File upload state
  const [docFile, setDocFile] = useState(null);
  const [docPreview, setDocPreview] = useState(null);
  const [previewModalDoc, setPreviewModalDoc] = useState(null);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be under 5MB.');
      return;
    }

    setDocFile(file);
    setError('');

    const reader = new FileReader();
    reader.onload = (event) => {
      setDocPreview(event.target?.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !rollNo.trim() || !email.trim()) {
      setError('Name, Roll Number, and Email are required.');
      return;
    }

    if (!selectedSubjectCode) {
      setError('Please select the subject for this document / medical proof.');
      return;
    }

    if (!docPreview) {
      setError('Please upload a picture or document of your certificate/form.');
      return;
    }

    const chosenSub = availableSubjects.find((s) => s.code === selectedSubjectCode);

    const newEnrollment = {
      id: `enr-${Date.now()}`,
      studentName: name.trim(),
      rollNo: rollNo.trim().toUpperCase(),
      email: email.trim().toLowerCase(),
      year,
      semester,
      branch,
      division,
      subjectCode: selectedSubjectCode,
      subjectName: selectedSubjectCode === 'ALL'
        ? `All Subjects (${semester})`
        : (chosenSub?.name || selectedSubjectCode),
      assignedSir: assignedSir.trim() || `Respected Sir (${selectedSubjectCode})`,
      docType,
      docName: docFile ? docFile.name : 'document_proof.png',
      docUrl: docPreview,
      notes: notes.trim(),
      status: 'pending',
      submittedAt: new Date().toISOString(),
      reviewedAt: null,
      reviewedBy: null,
      teacherRemarks: ''
    };

    onSubmitEnrollment(newEnrollment);

    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    } catch (err) {}

    setSuccessMsg('Your document has been submitted to the faculty! You will receive an email upon review.');
    setNotes('');
    setDocFile(null);
    setDocPreview(null);
    setActiveTab('history');
  };

  const studentSubmissions = enrollments.filter(e => 
    e.email?.toLowerCase() === email.toLowerCase() || e.rollNo?.toUpperCase() === rollNo.toUpperCase()
  );

  return (
    <div role="dialog" aria-modal="true" aria-label="Semester Enrollment and Document Verification" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="galaxy-card rounded-3xl border border-indigo-500/40 shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden transition-all text-white">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-indigo-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <span>Semester Enrollment & Document Verification</span>
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </h2>
              <p className="text-xs text-indigo-300">
                Upload medical certificates & leave passes for teacher approval
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenInbox}
              className="px-3 py-1.5 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-500/40 text-purple-300 text-xs font-bold flex items-center gap-1.5 relative shadow-[0_0_10px_rgba(168,85,247,0.3)]"
            >
              <Mail className="w-3.5 h-3.5 text-purple-400" />
              <span>Received Emails</span>
              {unreadEmailCount > 0 && (
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close document verification modal"
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="px-6 pt-4 flex gap-2 border-b border-indigo-500/10">
          <button
            onClick={() => { setActiveTab('new'); setError(''); setSuccessMsg(''); }}
            className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'new'
                ? 'border-cyan-400 text-cyan-300 shadow-[0_4px_10px_rgba(6,182,212,0.2)]'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            + New Enrollment / Document Upload
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'history'
                ? 'border-cyan-400 text-cyan-300 shadow-[0_4px_10px_rgba(6,182,212,0.2)]'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <span>My Submissions</span>
            <span className="px-1.5 py-0.5 rounded-full bg-indigo-950 text-cyan-300 text-[10px] border border-indigo-500/30">
              {studentSubmissions.length}
            </span>
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-6">
          
          {activeTab === 'new' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {error && (
                <div className="p-3 text-xs font-bold rounded-xl bg-rose-950/80 text-rose-300 border border-rose-500/50 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Student Identification Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-indigo-300 mb-1">
                    Full Student Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#090b1c] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="e.g. Alex Sharma"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-indigo-300 mb-1">
                    Roll Number *
                  </label>
                  <input
                    type="text"
                    value={rollNo}
                    onChange={(e) => setRollNo(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-mono uppercase rounded-xl border border-indigo-500/30 bg-[#090b1c] text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="CS2202"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-indigo-300 mb-1">
                    Student Email (for updates) *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#090b1c] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="alex.sharma@college.edu"
                    required
                  />
                </div>
              </div>

              {/* Academic Details (Year, Sem, Branch, Division) */}
              <div className="p-4 rounded-2xl bg-[#090b1c] border border-indigo-500/30 space-y-3">
                <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider block">
                  Academic Classification
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Year *
                    </label>
                    <select
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white"
                    >
                      {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Semester *
                    </label>
                    <select
                      value={semester}
                      onChange={(e) => setSemester(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white"
                    >
                      {SEMESTERS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Division / Section *
                    </label>
                    <select
                      value={division}
                      onChange={(e) => setDivision(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white"
                    >
                      {DIVISIONS.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Branch *
                    </label>
                    <select
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white truncate"
                    >
                      {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>

                {/* Subject Selection for Medical / Leave Proof */}
                <div className="pt-2 border-t border-indigo-500/20 space-y-2">
                  <label className="block text-xs font-bold text-cyan-300">
                    Select Subject for Medical / Proof *
                  </label>
                  <select
                    required
                    value={selectedSubjectCode}
                    onChange={(e) => setSelectedSubjectCode(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/40 bg-[#0e1024] text-white font-semibold focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    {availableSubjects.map((sub) => (
                      <option key={sub.code} value={sub.code}>
                        {sub.code} — {sub.name}
                      </option>
                    ))}
                    <option value="ALL">ALL — All Subjects ({semester})</option>
                  </select>
                  <div className="flex flex-wrap gap-1.5">
                    {availableSubjects.map((sub) => {
                      const isPicked = selectedSubjectCode === sub.code;
                      return (
                        <button
                          key={sub.code}
                          type="button"
                          onClick={() => setSelectedSubjectCode(sub.code)}
                          className={`text-[10px] font-medium px-2.5 py-1 rounded-lg border transition-all ${
                            isPicked
                              ? 'bg-cyan-500/25 border-cyan-400 text-white shadow-[0_0_8px_rgba(6,182,212,0.35)]'
                              : 'bg-indigo-950/80 text-slate-300 border-indigo-500/30 hover:border-cyan-400/50 hover:text-white'
                          }`}
                        >
                          <strong className="text-cyan-300 font-mono">{sub.code}</strong>: {sub.name}
                        </button>
                      );
                    })}
                  </div>

                  {/* Respected Sir / Faculty Routing */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-2">
                    <div className="flex-1">
                      <label className="block text-[11px] font-bold text-indigo-300 mb-1">
                        Send To Respected Sir / Subject Faculty *
                      </label>
                      <input
                        type="text"
                        required
                        value={assignedSir}
                        onChange={(e) => setAssignedSir(e.target.value)}
                        placeholder="e.g. Prof. Meera Nair"
                        className="w-full px-3 py-1.5 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                    <div className="text-[11px] px-3 py-2 rounded-xl bg-cyan-950/50 border border-cyan-500/30 text-cyan-200 sm:mt-4">
                      Routed to <strong className="font-mono text-cyan-300">{selectedSubjectCode}</strong> Sir
                    </div>
                  </div>
                </div>
              </div>

              {/* Document Type Selection */}
              <div>
                <label className="block text-xs font-bold text-indigo-300 mb-1">
                  Purpose / Document Type *
                </label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#090b1c] text-cyan-300 font-semibold"
                >
                  {DOC_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              {/* Picture / Document Upload Area */}
              <div>
                <label className="block text-xs font-bold text-indigo-300 mb-1.5">
                  Upload Picture of Document / Medical Proof *
                </label>

                {!docPreview ? (
                  <label className="border-2 border-dashed border-indigo-500/40 hover:border-cyan-400 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all bg-[#090b1c]/80 hover:bg-indigo-950/30 group">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-950 flex items-center justify-center text-cyan-400 mb-3 group-hover:scale-110 transition-transform">
                      <Upload className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-white">Click or drag & drop to upload picture</span>
                    <span className="text-[11px] text-slate-400 mt-1">PNG, JPG, or PDF (Max 5MB)</span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="p-4 rounded-2xl bg-[#090b1c] border border-cyan-500/40 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={docPreview}
                        alt="Doc preview"
                        className="w-16 h-12 object-cover rounded-lg border border-slate-700 bg-black"
                      />
                      <div>
                        <span className="font-bold text-xs text-white block truncate max-w-[240px]">
                          {docFile ? docFile.name : 'Uploaded Document'}
                        </span>
                        <span className="text-[11px] text-cyan-400">Ready for faculty review</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewModalDoc(docPreview)}
                        className="p-1.5 text-xs text-slate-300 hover:text-white rounded-lg bg-slate-800"
                        title="View Full Document"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => { setDocFile(null); setDocPreview(null); }}
                        className="p-1.5 text-xs text-rose-400 hover:text-rose-300 rounded-lg bg-rose-950/60"
                        title="Remove"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Explanatory Notes */}
              <div>
                <label className="block text-xs font-bold text-indigo-300 mb-1">
                  Reason & Details for Teacher Review
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Missed 5 lectures between Oct 22-26 due to hospitalized treatment. Please grant condonation."
                  className="w-full p-3 text-xs rounded-xl border border-indigo-500/30 bg-[#090b1c] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-slate-500"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-bold rounded-xl border border-indigo-500/20 text-slate-300 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center gap-2 transition-transform active:scale-95"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit to Teacher</span>
                </button>
              </div>

            </form>
          ) : (
            /* ================= SUBMISSIONS HISTORY ================= */
            <div className="space-y-3">
              {successMsg && (
                <div className="p-3 text-xs font-bold rounded-xl bg-emerald-950/80 text-emerald-300 border border-emerald-500/50 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {studentSubmissions.length === 0 ? (
                <div className="py-12 text-center text-slate-400">
                  <FileText className="w-12 h-12 mx-auto text-indigo-400 mb-2 opacity-50" />
                  <p className="font-bold text-slate-200">No Submissions Found</p>
                  <p className="text-xs text-slate-400 mt-1">Upload your enrollment or medical document in the previous tab.</p>
                </div>
              ) : (
                studentSubmissions.map(sub => {
                  const isAccepted = sub.status === 'accepted';
                  const isRejected = sub.status === 'rejected';

                  return (
                    <div 
                      key={sub.id} 
                      className={`p-4 rounded-2xl border transition-all ${
                        isAccepted 
                          ? 'bg-emerald-950/30 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                          : isRejected 
                            ? 'bg-rose-950/30 border-rose-500/40 shadow-[0_0_15px_rgba(244,63,94,0.15)]' 
                            : 'galaxy-card border-indigo-500/30'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white">{sub.docType}</span>
                            <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${
                              isAccepted 
                                ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50' 
                                : isRejected 
                                  ? 'bg-rose-950 text-rose-300 border-rose-500/50' 
                                  : 'bg-amber-950 text-amber-300 border-amber-500/50 animate-pulse'
                            }`}>
                              {isAccepted ? '✓ ACCEPTED' : isRejected ? '✗ REJECTED' : '⏳ PENDING REVIEW'}
                            </span>
                          </div>

                          <div className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-2">
                            {sub.subjectName && (
                              <>
                                <span className="px-2 py-0.5 rounded-md bg-cyan-950/70 text-cyan-300 border border-cyan-500/30 font-mono font-bold text-[10px]">
                                  {sub.subjectCode && sub.subjectCode !== 'ALL' ? `${sub.subjectCode} • ` : ''}{sub.subjectName}
                                </span>
                                <span>•</span>
                              </>
                            )}
                            {sub.assignedSir && (
                              <>
                                <span className="px-2 py-0.5 rounded-md bg-purple-950/70 text-purple-200 border border-purple-500/30 font-bold text-[10px]">
                                  Sent to: {sub.assignedSir}
                                </span>
                                <span>•</span>
                              </>
                            )}
                            <span className="text-cyan-300 font-mono">{sub.semester} ({sub.division})</span>
                            <span>•</span>
                            <span>{sub.branch}</span>
                            <span>•</span>
                            <span>Submitted: {new Date(sub.submittedAt).toLocaleDateString()}</span>
                          </div>

                          {sub.notes && (
                            <p className="text-xs text-slate-300 mt-2 bg-[#090b1c]/80 p-2.5 rounded-xl border border-indigo-500/20">
                              "{sub.notes}"
                            </p>
                          )}

                          {sub.teacherRemarks && (
                            <div className={`mt-2 p-2.5 rounded-xl text-xs font-semibold border ${
                              isAccepted 
                                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200' 
                                : 'bg-rose-950/60 border-rose-500/40 text-rose-200'
                            }`}>
                              <strong>Faculty Response:</strong> {sub.teacherRemarks}
                            </div>
                          )}
                        </div>

                        {sub.docUrl && (
                          <button
                            type="button"
                            onClick={() => setPreviewModalDoc(sub.docUrl)}
                            className="flex-shrink-0 p-2 rounded-xl bg-indigo-950 hover:bg-indigo-900 border border-indigo-500/30 text-cyan-300 text-xs font-bold flex items-center gap-1.5 transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Inspect Doc</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

        </div>

      </div>

      {previewModalDoc && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg animate-fadeIn">
          <div className="galaxy-card rounded-3xl border border-indigo-500/40 p-4 max-w-lg w-full relative">
            <button
              onClick={() => setPreviewModalDoc(null)}
              className="absolute top-3 right-3 p-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h4 className="text-sm font-bold text-white mb-3">Uploaded Certificate Document Preview</h4>
            <div className="max-h-[70vh] overflow-auto rounded-xl border border-slate-700 bg-black flex items-center justify-center p-2">
              {previewModalDoc.startsWith('data:application/pdf') ? (
                <iframe src={previewModalDoc} title="Document Proof" className="w-full h-[65vh] rounded-lg bg-white" />
              ) : (
                <img src={previewModalDoc} alt="Document Proof" className="max-w-full h-auto rounded-lg" />
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
