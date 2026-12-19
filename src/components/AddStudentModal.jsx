import React, { useState, useEffect } from 'react';
import { X, UserPlus, CheckCircle, Sparkles, Hash, User, Upload } from 'lucide-react';

export default function AddStudentModal({ isOpen, onClose, currentClass, onAddStudents }) {
  const [mode, setMode] = useState('single');
  const [rollNo, setRollNo] = useState('');
  const [name, setName] = useState('');
  const [attended, setAttended] = useState('0');
  const [bulkText, setBulkText] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setMode('single');
      setRollNo('');
      setName('');
      setAttended('0');
      setBulkText('');
      setError('');
      setSuccessMsg('');
    }
  }, [isOpen, currentClass?.id]);

  if (!isOpen || !currentClass) return null;

  const handleSingleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter the student full name.');
      return;
    }
    if (!rollNo.trim()) {
      setError('Please enter the Roll Number or USN.');
      return;
    }

    const numAttended = Math.min(
      currentClass.totalClassesConducted || 0, 
      Math.max(0, parseInt(attended, 10) || 0)
    );

    const cleanRoll = rollNo.trim().toUpperCase();
    const cleanName = name.trim();

    onAddStudents([{
      id: `st-${Date.now()}`,
      rollNo: cleanRoll,
      name: cleanName,
      attended: numAttended,
      email: `${cleanRoll.toLowerCase().replace(/[^a-z0-9]/g, '')}@college.edu`
    }]);

    setSuccessMsg(`Student ${cleanName} (${cleanRoll}) added!`);
    setTimeout(() => {
      onClose();
    }, 600);
  };

    const handleCsvFileUpload = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const text = String(ev.target?.result || '');
        setBulkText(text);
        setError('');
      };
      reader.readAsText(file);
    };

    const handleBulkSubmit = (e) => {
    e.preventDefault();
    const lines = bulkText.split('\n').map(l => l.trim()).filter(Boolean);
    if (lines.length === 0) {
      setError('Please paste or upload at least one student line.');
      return;
    }

    const existingRolls = new Set((currentClass.students || []).map(s => s.rollNo.toUpperCase()));
    const newStudents = [];
    let skipped = 0;

    lines.forEach((line, idx) => {
      // Allow comma, tab, or pipe separator and strip quotes
      const parts = line.split(/[,\t|]/).map(p => p.trim().replace(/^["']|["']$/g, ''));
      if (parts.length >= 2) {
        // Skip header row if detected
        const firstLower = parts[0].toLowerCase();
        const secondLower = parts[1].toLowerCase();
        if (idx === 0 && (firstLower.includes('roll') || firstLower.includes('usn') || secondLower === 'name' || secondLower.includes('student name'))) {
          return;
        }

        let rNo = parts[0];
        let stName = parts[1];
        let att = parts[2] ? parseInt(parts[2], 10) || 0 : 0;

        // If part[0] has space and part[1] doesn't, likely Name, USN format
        if (parts[0].includes(' ') && !parts[1].includes(' ')) {
          stName = parts[0];
          rNo = parts[1];
        }

        const cleanRoll = rNo.toUpperCase();
        if (!cleanRoll || !stName) return;
        if (existingRolls.has(cleanRoll)) {
          skipped++;
          return;
        }
        existingRolls.add(cleanRoll);

        newStudents.push({
          id: `st-${Date.now()}-${idx}`,
          rollNo: cleanRoll,
          name: stName,
          attended: Math.min(currentClass.totalClassesConducted || 0, Math.max(0, att)),
          email: `${cleanRoll.toLowerCase().replace(/[^a-z0-9]/g, '')}@college.edu`
        });
      }
    });

    if (newStudents.length === 0) {
      setError(skipped > 0
        ? `All ${skipped} students in this list already exist in the class.`
        : 'Could not parse any students. Format should be: RollNo / USN, Student Name');
      return;
    }

    onAddStudents(newStudents);
    setSuccessMsg(`Imported ${newStudents.length} students${skipped > 0 ? ` (${skipped} duplicate skipped)` : ''}!`);
    setTimeout(() => {
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0e1024] rounded-3xl border border-indigo-500/40 shadow-2xl w-full max-w-md overflow-hidden transition-all text-white">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-indigo-950/40">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-950 text-cyan-400 border border-purple-500/30">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-1.5">
                <span>Add Student to {currentClass.section}</span>
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              </h2>
              <p className="text-[11px] text-indigo-300">
                {currentClass.name} ({currentClass.code})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="px-6 pt-4 flex gap-2">
          <button
            type="button"
            onClick={() => { setMode('single'); setError(''); setSuccessMsg(''); }}
            className={`flex-1 py-1.5 text-xs font-bold rounded-xl border transition-all ${
              mode === 'single'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.4)]'
                : 'border-indigo-500/20 text-slate-400 hover:text-white'
            }`}
          >
            Single Student
          </button>
          <button
            type="button"
            onClick={() => { setMode('bulk'); setError(''); setSuccessMsg(''); }}
            className={`flex-1 py-1.5 text-xs font-bold rounded-xl border transition-all ${
              mode === 'bulk'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.4)]'
                : 'border-indigo-500/20 text-slate-400 hover:text-white'
            }`}
          >
            Bulk Roster Import
          </button>
        </div>

        {error && (
          <div className="mx-6 mt-3 p-3 text-xs rounded-xl bg-rose-950/70 text-rose-300 border border-rose-500/40">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="mx-6 mt-3 p-3 text-xs rounded-xl bg-emerald-950/70 text-emerald-300 border border-emerald-500/40 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {mode === 'single' ? (
          <form onSubmit={handleSingleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-indigo-300 mb-1 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-cyan-400" />
                <span>Student Full Name *</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Rahul Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-indigo-500/30 bg-[#080916] text-white text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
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
                placeholder="e.g. 1MS21CS045 or CS2215"
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-indigo-500/30 bg-[#080916] text-cyan-300 text-sm font-mono uppercase focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                Enter college USN (e.g. 1RV22CS010) or Class Roll Number
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-indigo-300 mb-1">
                Classes Attended So Far (out of {currentClass.totalClassesConducted || 0})
              </label>
              <input
                type="number"
                min="0"
                max={currentClass.totalClassesConducted || 0}
                value={attended}
                onChange={(e) => setAttended(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-indigo-500/30 bg-[#080916] text-white text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
              <p className="text-[10px] text-slate-400 mt-1">
                Leave as 0 for new student joining with 0 attended classes.
              </p>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-bold rounded-xl border border-indigo-500/30 text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-[0_0_12px_rgba(168,85,247,0.4)] active:scale-95 transition-transform"
              >
                Add Student
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleBulkSubmit} className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <label className="block text-xs font-bold text-indigo-300">
                Upload CSV or Paste Roster
              </label>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-950/80 hover:bg-indigo-900 text-cyan-300 border border-cyan-500/40 text-[11px] font-bold cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload .CSV / .TXT</span>
                <input
                  type="file"
                  accept=".csv,.txt"
                  onChange={handleCsvFileUpload}
                  className="hidden"
                />
              </label>
            </div>
            <div>
              <p className="text-[11px] text-slate-400 mb-2">
                Format: <code>RollNo/USN, Full Name, Attended (optional)</code>
                <br />
                <span className="text-cyan-300 font-mono text-[11px]">1MS21CS030, Aditya Kapoor, 18</span>
              </p>
              <textarea
                rows={6}
                placeholder="1MS21CS030, Aditya Kapoor&#10;1MS21CS031, Riya Mukherjee&#10;CS2232, Sneha Rao"
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                className="w-full p-3 rounded-xl border border-indigo-500/30 bg-[#080916] text-white font-mono text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-bold rounded-xl border border-indigo-500/30 text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-[0_0_12px_rgba(168,85,247,0.4)] active:scale-95 transition-transform"
              >
                Import All
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
