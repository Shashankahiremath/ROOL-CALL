import React, { useState, useEffect } from 'react';
import { X, BookOpen, Layers } from 'lucide-react';
import { ALL_SEMESTERS, VTU_ALL_SEMESTERS_DATA } from '../utils/vtuPresets';

const COLOR_PRESETS = [
  '#6366f1', // Indigo
  '#06b6d4', // Cyan
  '#8b5cf6', // Violet
  '#ec4899', // Pink
  '#10b981', // Emerald
  '#f59e0b', // Amber
  '#ef4444', // Red
  '#f97316', // Orange
];

const CATEGORIES = ['Core Theory', 'Laboratory', 'Elective', 'Tutorial', 'Seminar'];

export default function AddSubjectModal({ isOpen, onClose, onSave, editingSubject }) {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [category, setCategory] = useState('Core Theory');
  const [attended, setAttended] = useState('');
  const [total, setTotal] = useState('');
  const [customTarget, setCustomTarget] = useState('');
  const [color, setColor] = useState('#6366f1');
  const [notes, setNotes] = useState('');
  const [presetSemFilter, setPresetSemFilter] = useState('ALL');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingSubject) {
      setName(editingSubject.name || '');
      setCode(editingSubject.code || '');
      setCategory(editingSubject.category || 'Core Theory');
      setAttended(editingSubject.attended !== undefined ? editingSubject.attended.toString() : '');
      setTotal(editingSubject.total !== undefined ? editingSubject.total.toString() : '');
      setCustomTarget(editingSubject.target ? editingSubject.target.toString() : '');
      setColor(editingSubject.color || '#6366f1');
      setNotes(editingSubject.notes || '');
    } else {
      setName('');
      setCode('');
      setCategory('Core Theory');
      setAttended('0');
      setTotal('0');
      setCustomTarget('');
      setColor('#6366f1');
      setNotes('');
      setPresetSemFilter('ALL');
    }
    setError('');
  }, [editingSubject, isOpen]);

  if (!isOpen) return null;

  const catalogSubjects = (presetSemFilter === 'ALL'
    ? ALL_SEMESTERS.flatMap(sem =>
        (VTU_ALL_SEMESTERS_DATA[sem] || []).map(sub => ({ ...sub, semester: sem }))
      )
    : (VTU_ALL_SEMESTERS_DATA[presetSemFilter] || []).map(sub => ({ ...sub, semester: presetSemFilter }))
  );

  const handlePickPreset = (sub) => {
    setName(sub.name);
    setCode(sub.code);
    setCategory(CATEGORIES.includes(sub.category) ? sub.category : 'Core Theory');
    setColor(sub.color || '#6366f1');
    setNotes(`${sub.semester} (${sub.code})`);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please provide a course name.');
      return;
    }

    const numAttended = parseInt(attended, 10) || 0;
    const numTotal = parseInt(total, 10) || 0;

    if (numAttended > numTotal) {
      setError('Attended classes cannot exceed total classes conducted.');
      return;
    }

    const parsedTarget = customTarget.trim() ? parseInt(customTarget, 10) : undefined;
    if (parsedTarget !== undefined && (Number.isNaN(parsedTarget) || parsedTarget < 1 || parsedTarget > 100)) {
      setError('Custom target percentage must be between 1 and 100.');
      return;
    }

    onSave({
      id: editingSubject ? editingSubject.id : `sub-${Date.now()}`,
      name: name.trim(),
      code: code.trim().toUpperCase(),
      category,
      attended: numAttended,
      total: numTotal,
      target: parsedTarget,
      color,
      notes: notes.trim(),
      history: editingSubject ? editingSubject.history || [] : []
    });

    onClose();
  };

  return (
    <div role="dialog" aria-modal="true" aria-label={editingSubject ? 'Edit Course' : 'Add New Course'} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0e1024] rounded-3xl border border-indigo-500/40 shadow-2xl w-full max-w-lg max-h-[92vh] flex flex-col overflow-hidden transition-all text-white">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-indigo-950/40">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-950 text-cyan-400 border border-indigo-500/30">
              <BookOpen className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-black text-white">
              {editingSubject ? 'Edit Course' : 'Add New Course'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close course modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          {error && (
            <div className="p-3 text-xs rounded-xl bg-rose-950/70 text-rose-300 border border-rose-500/40">
              {error}
            </div>
          )}

          {!editingSubject && (
            <div className="p-3.5 rounded-2xl bg-[#090b1c] border border-cyan-500/30 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-cyan-300 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Quick Pick Subject (All Semesters)</span>
                </span>
                <select
                  value={presetSemFilter}
                  onChange={(e) => setPresetSemFilter(e.target.value)}
                  className="px-2 py-1 rounded-lg border border-indigo-500/30 bg-[#0e1024] text-[11px] font-bold text-cyan-300 focus:outline-none"
                  aria-label="Filter catalog by semester"
                >
                  <option value="ALL">All Semesters (Sem 1–8)</option>
                  {ALL_SEMESTERS.map((sem) => (
                    <option key={sem} value={sem}>{sem}</option>
                  ))}
                </select>
              </div>
              <select
                value=""
                onChange={(e) => {
                  const chosen = catalogSubjects.find(s => `${s.semester}::${s.code}` === e.target.value);
                  if (chosen) handlePickPreset(chosen);
                }}
                className="w-full px-3 py-2 rounded-xl border border-indigo-500/30 bg-[#0e1024] text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                aria-label="Choose a subject from any semester"
              >
                <option value="">-- Choose a subject from {presetSemFilter === 'ALL' ? 'any semester' : presetSemFilter} ({catalogSubjects.length}) --</option>
                {catalogSubjects.map((sub) => (
                  <option key={`${sub.semester}-${sub.code}`} value={`${sub.semester}::${sub.code}`}>
                    [{sub.semester.replace('Semester ', 'Sem ')}] {sub.code} — {sub.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-indigo-300 mb-1.5">
              Subject Name *
            </label>
            <input
              type="text"
              placeholder="e.g. Operating Systems"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-indigo-500/30 bg-[#080916] text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-indigo-300 mb-1.5">
                Course Code
              </label>
              <input
                type="text"
                placeholder="CS401"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-indigo-500/30 bg-[#080916] text-white text-sm uppercase font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-indigo-300 mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-indigo-500/30 bg-[#080916] text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat} className="bg-[#0e1024] text-white">{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[#090b1c] border border-indigo-500/30">
            <div>
              <label className="block text-xs font-bold text-emerald-400 mb-1">
                Attended Classes
              </label>
              <input
                type="number"
                min="0"
                value={attended}
                onChange={(e) => setAttended(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-emerald-500/40 bg-[#0e1024] text-emerald-300 font-black text-base focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-indigo-300 mb-1">
                Total Conducted
              </label>
              <input
                type="number"
                min="0"
                value={total}
                onChange={(e) => setTotal(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-indigo-500/40 bg-[#0e1024] text-white font-black text-base focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-indigo-300 mb-1.5">
              Custom Target % (Optional — defaults to global setting)
            </label>
            <input
              type="number"
              min="1"
              max="100"
              placeholder="Leave blank to use global target (e.g. 85 for Labs)"
              value={customTarget}
              onChange={(e) => setCustomTarget(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-indigo-500/30 bg-[#080916] text-cyan-300 text-xs font-bold placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-indigo-300 mb-1.5">
              Accent Color
            </label>
            <div className="flex items-center gap-2">
              {COLOR_PRESETS.map((c) => (
                <button
                  type="button"
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-7 h-7 rounded-full transition-transform ${
                    color === c ? 'scale-125 ring-2 ring-offset-2 ring-offset-[#0e1024] ring-cyan-400' : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-indigo-500/30 text-slate-300 hover:bg-slate-800 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-[0_0_15px_rgba(6,182,212,0.4)]"
            >
              {editingSubject ? 'Save Changes' : 'Add Subject'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
