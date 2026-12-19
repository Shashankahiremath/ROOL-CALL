import React, { useState, useEffect } from 'react';
import { X, Check, Search, UserCheck, UserX, UserPlus, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TakeAttendanceModal({ 
  isOpen, 
  onClose, 
  currentClass, 
  onSaveSession,
  onAddStudent,
  editingSession = null
}) {
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [topic, setTopic] = useState('');
  const [search, setSearch] = useState('');
  const [attendanceMap, setAttendanceMap] = useState({});

  // Quick add student within roll call
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentRoll, setNewStudentRoll] = useState('');
  const [addError, setAddError] = useState('');

  useEffect(() => {
    if (isOpen && currentClass) {
      if (editingSession) {
        setDate(editingSession.date || new Date().toISOString().slice(0, 10));
        setTopic(editingSession.topic || '');
        const map = {};
        (currentClass.students || []).forEach(st => {
          map[st.id] = editingSession.attendanceMap?.[st.id] === true;
        });
        setAttendanceMap(map);
      } else {
        setDate(new Date().toISOString().slice(0, 10));
        setTopic('');
        const map = {};
        (currentClass.students || []).forEach(st => {
          map[st.id] = true;
        });
        setAttendanceMap(map);
      }
      setSearch('');
      setShowAddForm(false);
      setNewStudentName('');
      setNewStudentRoll('');
      setAddError('');
    }
  }, [isOpen, currentClass?.id, editingSession?.id]);

  if (!isOpen || !currentClass) return null;

  const students = currentClass.students || [];

  const handleToggle = (id) => {
    setAttendanceMap(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleMarkAll = (status) => {
    const map = {};
    students.forEach(st => {
      map[st.id] = status;
    });
    setAttendanceMap(map);
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!newStudentName.trim()) {
      setAddError('Please enter student full name.');
      return;
    }
    if (!newStudentRoll.trim()) {
      setAddError('Please enter Roll No or USN.');
      return;
    }

    const cleanRoll = newStudentRoll.trim().toUpperCase();
    const cleanName = newStudentName.trim();

    // Check duplicate
    if (students.some(s => s.rollNo.toUpperCase() === cleanRoll)) {
      setAddError(`Student with USN / Roll No "${cleanRoll}" is already in this class.`);
      return;
    }

    const newSt = {
      id: `st-${Date.now()}`,
      rollNo: cleanRoll,
      name: cleanName,
      attended: 0,
      email: `${cleanRoll.toLowerCase().replace(/[^a-z0-9]/g, '')}@college.edu`
    };

    if (onAddStudent) {
      onAddStudent([newSt]);
    }
    // Automatically mark this new student as present in the current session
    setAttendanceMap(prev => ({
      ...prev,
      [newSt.id]: true
    }));

    setNewStudentName('');
    setNewStudentRoll('');
    setAddError('');
    setShowAddForm(false);
  };

  const presentCount = Object.values(attendanceMap).filter(Boolean).length;
  const absentCount = students.length - presentCount;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveSession({
      sessionId: editingSession?.id || null,
      classId: currentClass.id,
      date,
      topic: topic.trim() || (editingSession?.topic || `Lecture #${currentClass.totalClassesConducted + 1}`),
      attendanceMap
    });
    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    } catch (e) {}
    onClose();
  };

  const filteredStudents = students.filter(st => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return st.name.toLowerCase().includes(q) || st.rollNo.toLowerCase().includes(q);
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0e1024] rounded-3xl border border-indigo-500/40 shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden transition-all text-white">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-indigo-950/40">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-indigo-950 text-cyan-300 border border-indigo-500/30">
                {currentClass.code} - {currentClass.section}
              </span>
              <h2 className="text-lg font-black text-white">
                {editingSession ? 'Edit Roll Call Session' : 'Daily Roll Call Session'}
              </h2>
            </div>
            <p className="text-xs text-indigo-300 mt-0.5">
              {editingSession ? `Updating ${editingSession.date}` : `Lecture #${currentClass.totalClassesConducted + 1}`} • {currentClass.name}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Controls Bar */}
        <div className="p-4 border-b border-indigo-500/20 bg-[#090b1c] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-indigo-300 mb-1">
                Session Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-indigo-500/30 bg-[#0e1024] text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-indigo-300 mb-1">
                Lecture Topic (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Memory Management & Paging"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-indigo-500/30 bg-[#0e1024] text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Quick Actions & Live Counter */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-indigo-500/20">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleMarkAll(true)}
                className="px-2.5 py-1 rounded-xl text-xs font-bold bg-emerald-950/70 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-900/80 flex items-center gap-1 transition-colors"
              >
                <UserCheck className="w-3.5 h-3.5" />
                All Present
              </button>
              <button
                type="button"
                onClick={() => handleMarkAll(false)}
                className="px-2.5 py-1 rounded-xl text-xs font-bold bg-rose-950/70 text-rose-300 border border-rose-500/40 hover:bg-rose-900/80 flex items-center gap-1 transition-colors"
              >
                <UserX className="w-3.5 h-3.5" />
                All Absent
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(!showAddForm)}
                className="px-2.5 py-1 rounded-xl text-xs font-bold bg-indigo-950/80 text-cyan-300 border border-indigo-500/40 hover:bg-indigo-900/80 flex items-center gap-1 transition-colors"
              >
                <UserPlus className="w-3.5 h-3.5" />
                {showAddForm ? 'Cancel Add' : '+ Add Student'}
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs font-black">
              <span className="text-emerald-400">
                ✓ {presentCount} Present
              </span>
              <span className="text-rose-400">
                ✗ {absentCount} Absent
              </span>
            </div>
          </div>

          {/* Collapsible Quick Add Student inside Roll Call */}
          {showAddForm && (
            <form onSubmit={handleQuickAdd} className="p-3 rounded-2xl bg-indigo-950/50 border border-indigo-500/40 space-y-2.5 animate-fadeIn">
              <div className="text-[11px] font-bold text-cyan-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Add Missing Student & Mark Present</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <input
                    type="text"
                    placeholder="Student Full Name (e.g. Rahul Sharma)"
                    value={newStudentName}
                    onChange={(e) => { setNewStudentName(e.target.value); setAddError(''); }}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-indigo-500/30 bg-[#080916] text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
                    autoFocus
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Roll No or USN (e.g. 1MS21CS045)"
                    value={newStudentRoll}
                    onChange={(e) => { setNewStudentRoll(e.target.value); setAddError(''); }}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-indigo-500/30 bg-[#080916] text-cyan-300 font-mono uppercase focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
              </div>
              {addError && (
                <p className="text-[11px] text-rose-400">{addError}</p>
              )}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 py-1 text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs"
                >
                  Add & Mark Present
                </button>
              </div>
            </form>
          )}

          {/* Search bar */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-indigo-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by student name, roll no or USN..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-indigo-500/30 bg-[#0e1024] text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Student Roll Call List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {filteredStudents.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">No students match your search.</div>
          ) : (
            filteredStudents.map(st => {
              const isPresent = attendanceMap[st.id] === true;
              return (
                <div
                  key={st.id}
                  onClick={() => handleToggle(st.id)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between select-none ${
                    isPresent
                      ? 'bg-emerald-950/30 border-emerald-500/40 hover:bg-emerald-950/50'
                      : 'bg-rose-950/30 border-rose-500/40 hover:bg-rose-950/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs transition-colors ${
                      isPresent
                        ? 'bg-emerald-600 text-white shadow-[0_0_10px_#10b981]'
                        : 'bg-rose-600 text-white shadow-[0_0_10px_#f43f5e]'
                    }`}>
                      {isPresent ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-cyan-300 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-500/30">
                          {st.rollNo}
                        </span>
                        <span className="font-bold text-xs text-white">
                          {st.name}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        Current: {st.attended}/{currentClass.totalClassesConducted} attended
                      </span>
                    </div>
                  </div>

                  <span className={`text-xs font-black px-2.5 py-1 rounded-full border ${
                    isPresent
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                      : 'bg-rose-950 text-rose-300 border-rose-500/40'
                  }`}>
                    {isPresent ? 'PRESENT' : 'ABSENT'}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-indigo-950/40 border-t border-indigo-500/20 flex items-center justify-between">
          <span className="text-xs text-indigo-300">
            Total {students.length} students enrolled
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-[0_0_15px_rgba(168,85,247,0.4)]"
            >
              {editingSession ? 'Save Updated Session' : 'Submit Attendance Session'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
