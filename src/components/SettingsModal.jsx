import React, { useState, useEffect } from 'react';
import { 
  X, 
  Settings as SettingsIcon, 
  Download, 
  Upload, 
  RotateCcw, 
  Key,
  Palette,
  Eye,
  EyeOff
} from 'lucide-react';
import { ALL_SEMESTERS } from '../utils/vtuPresets';
import { THEME_OPTIONS } from '../utils/themes';

export default function SettingsModal({ 
  isOpen, 
  onClose, 
  portalRole,
  settings, 
  onSaveSettings, 
  subjects, 
  onResetData, 
  onClearStudentDetails,
  onImportData,
  teacherPassword,
  onSaveTeacherPassword,
  designTheme = 'cosmic-pop',
  onToggleDesign,
  fullBackupData,
  showToast
}) {
  const [target, setTarget] = useState(settings.targetPercentage || 75);
  const [studentName, setStudentName] = useState(settings.studentName || '');
  const [collegeName, setCollegeName] = useState(settings.collegeName || '');
  const [semester, setSemester] = useState(settings.semester || 'Semester 4');
  const [passcode, setPasscode] = useState(teacherPassword || '123456789');
  const [showPasscode, setShowPasscode] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTarget(settings.targetPercentage || 75);
      setStudentName(settings.studentName || '');
      setCollegeName(settings.collegeName || '');
      setSemester(ALL_SEMESTERS.includes(settings.semester) ? settings.semester : 'Semester 4');
      setPasscode(teacherPassword || '123456789');
      setShowPasscode(false);
      setConfirmReset(false);
      setSavedNotice(false);
    }
  }, [isOpen, settings, teacherPassword]);

  if (!isOpen) return null;

  const isSupernova = designTheme === 'supernova';
  const isCosmicPop = designTheme === 'cosmic-pop';
  const activeThemeMeta = THEME_OPTIONS.find((t) => t.id === designTheme) || THEME_OPTIONS[1];

  const handleSave = (e) => {
    e.preventDefault();
    const safeTarget = Math.max(1, Math.min(100, Number(target) || 75));
    onSaveSettings({
      ...settings,
      targetPercentage: safeTarget,
      studentName: studentName.trim(),
      collegeName: collegeName.trim(),
      semester: ALL_SEMESTERS.includes(semester) ? semester : (settings.semester || 'Semester 4')
    });

    if (portalRole === 'teacher' && passcode.trim()) {
      onSaveTeacherPassword(passcode.trim());
    }

    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 600);
  };

  const handleExportJSON = () => {
    const backupData = {
      version: 2,
      exportDate: new Date().toISOString(),
      settings: { ...settings, targetPercentage: Math.max(1, Math.min(100, Number(target) || 75)) },
      subjects,
      ...(fullBackupData || {})
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `astroroll_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result);
        if (parsed.subjects && Array.isArray(parsed.subjects)) {
          onImportData(parsed.subjects, parsed.settings || settings, parsed);
          showToast?.({ title: 'Backup Restored', message: 'Attendance records restored successfully!' });
          onClose();
        } else {
          showToast?.({ type: 'error', title: 'Invalid File', message: 'Invalid backup file format.' });
        }
      } catch (err) {
        showToast?.({ type: 'error', title: 'Import Failed', message: 'Could not parse JSON backup file.' });
      }
    };
    reader.readAsText(file);
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Settings and Security" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0e1024] rounded-3xl border border-indigo-500/40 shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto transition-all text-white">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between sticky top-0 bg-[#0e1024] z-10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-950 text-cyan-400 border border-indigo-500/30">
              <SettingsIcon className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-black text-white">
              {isSupernova ? 'Supernova Pastel Settings' : isCosmicPop ? 'Cosmic Pop Settings' : 'Galaxy Settings & Security'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSave} className="p-6 space-y-5">
          
          {savedNotice && (
            <div className="p-3 text-xs font-bold rounded-xl bg-emerald-950/80 text-emerald-300 border border-emerald-500/50">
              {portalRole === 'teacher'
                ? '✓ Settings and Faculty Passcode saved successfully!'
                : '✓ Settings saved successfully!'}
            </div>
          )}

          {/* App Design Theme Switcher Section */}
          <div className="p-4 rounded-2xl bg-[#0a0d1a] border border-slate-700/60 space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-cyan-400" />
                <span>Visual Design Theme</span>
              </label>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-cyan-300 border border-slate-700">
                {activeThemeMeta.emoji} {activeThemeMeta.shortLabel} Active
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Switch between Galaxy, Cosmic Pop, and Supernova Pastel themes.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {THEME_OPTIONS.map((opt) => {
                const isActive = designTheme === opt.id;
                const cardClass = isActive
                  ? opt.id === 'supernova'
                    ? 'bg-[#fdf2fa] border-2 border-[#3b0764] text-[#3b0764] shadow-[3px_3px_0px_#ec4899]'
                    : opt.id === 'cosmic-pop'
                      ? 'bg-[#121633] border-2 border-cyan-400 text-white shadow-[3px_3px_0px_#a855f7]'
                      : 'bg-purple-950/70 border-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                  : 'bg-[#080916] border-slate-800 text-slate-400 hover:text-white hover:border-slate-700';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onToggleDesign && onToggleDesign(opt.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${cardClass}`}
                  >
                    <div className="flex items-center gap-1.5 font-bold text-xs mb-1">
                      <span>{opt.emoji}</span>
                      <span>{opt.shortLabel}</span>
                    </div>
                    <p className="text-[10px] opacity-80 leading-tight">
                      {opt.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Teacher Security Passcode Section (Faculty only) */}
          {portalRole === 'teacher' && (
            <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-500/30 space-y-2">
              <label className="block text-xs font-bold text-purple-300 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-purple-400" />
                <span>Teacher Portal Access Passcode</span>
              </label>
              <p className="text-[11px] text-slate-300">
                Required when entering the Teacher/Faculty portal to protect rosters.
              </p>
              <div className="relative">
                <input
                  type={showPasscode ? 'text' : 'password'}
                  placeholder="Enter new teacher passcode"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full pl-3.5 pr-10 py-2 text-xs font-mono font-bold rounded-xl border border-purple-500/40 bg-[#080916] text-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setShowPasscode((prev) => !prev)}
                  aria-label={showPasscode ? 'Hide teacher passcode' : 'Show teacher passcode'}
                  className="absolute inset-y-0 right-2 flex items-center justify-center px-1.5 z-10 text-slate-400 hover:text-white cursor-pointer"
                >
                  {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {/* Target Attendance Requirement */}
          <div>
            <label className="block text-xs font-bold text-indigo-300 mb-1.5">
              Minimum Required Attendance Criteria (%)
            </label>
            <p className="text-[11px] text-slate-400 mb-2">
              Most colleges mandate 75%. Below this threshold triggers a shortage notice.
            </p>
            <div className="flex items-center gap-2">
              {[60, 70, 75, 80, 85].map((pct) => (
                <button
                  type="button"
                  key={pct}
                  onClick={() => setTarget(pct)}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    Number(target) === pct
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                      : 'bg-[#080916] text-slate-400 border border-indigo-500/20 hover:text-white'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>

            <div className="mt-2.5 flex items-center gap-2">
              <input
                type="number"
                min="1"
                max="100"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-24 px-3 py-1.5 rounded-xl border border-indigo-500/30 bg-[#080916] text-cyan-300 text-sm font-black focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <span className="text-xs text-slate-400 font-medium">Custom percentage criteria</span>
            </div>
          </div>

          {/* Student Profile */}
          <div className="space-y-3 pt-2 border-t border-indigo-500/20">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-indigo-300">
                Student / College Profile
              </label>
              {onClearStudentDetails && (
                <button
                  type="button"
                  onClick={() => {
                    onClearStudentDetails();
                    setStudentName('');
                    setCollegeName('');
                    setSemester('Semester 4');
                  }}
                  className="text-[11px] font-bold text-rose-400 hover:text-rose-300 hover:underline"
                >
                  Clear Student Details
                </button>
              )}
            </div>
            <div>
              <input
                type="text"
                placeholder="Student Name (e.g. Alex Sharma)"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-indigo-500/30 bg-[#080916] text-white text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="College / Dept"
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-indigo-500/30 bg-[#080916] text-white text-sm"
              />
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-indigo-500/30 bg-[#080916] text-white text-sm"
              >
                {ALL_SEMESTERS.map(sem => (
                  <option key={sem} value={sem} className="bg-[#0e1024] text-white">
                    {sem}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Backup & Restore */}
          <div className="space-y-2 pt-2 border-t border-indigo-500/20">
            <label className="block text-xs font-bold text-indigo-300">
              {isSupernova || isCosmicPop ? 'Full Backup & Data Sync' : 'Cosmic Backup & Data Sync'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleExportJSON}
                className="px-3 py-2 rounded-xl border border-indigo-500/30 bg-[#080916] text-slate-200 hover:text-white flex items-center justify-center gap-1.5 text-xs font-bold"
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
                Export Backup
              </button>

              <label className="px-3 py-2 rounded-xl border border-indigo-500/30 bg-[#080916] text-slate-200 hover:text-white flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-cyan-400" />
                Import JSON
                <input
                  type="file"
                  accept=".json"
                  className="hidden"
                  onChange={handleFileImport}
                />
              </label>
            </div>
          </div>

          {/* Reset Defaults */}
          <div className="pt-2 border-t border-indigo-500/20">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-xs font-bold text-rose-400 hover:underline flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset to demo college data
              </button>
            ) : (
              <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs text-rose-200 flex items-center justify-between">
                <span>Are you sure? Current edits will be reset.</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetData();
                      setConfirmReset(false);
                      onClose();
                    }}
                    className="font-bold text-rose-400 underline"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="text-slate-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="pt-3 flex items-center justify-end gap-3 border-t border-indigo-500/20">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-indigo-500/30 text-slate-300 text-xs font-bold hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-[0_0_15px_rgba(6,182,212,0.4)]"
            >
              Apply Settings
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
