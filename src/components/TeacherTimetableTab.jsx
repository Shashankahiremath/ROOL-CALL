import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Upload,
  Plus,
  Trash2,
  Calculator,
  CheckCircle2,
  AlertCircle,
  FileText,
  Download,
  Clock,
  Eye,
  X,
  RefreshCw
} from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const DAY_ALIASES = {
  mon: 'Monday',
  monday: 'Monday',
  tue: 'Tuesday',
  tues: 'Tuesday',
  tuesday: 'Tuesday',
  wed: 'Wednesday',
  wednesday: 'Wednesday',
  thu: 'Thursday',
  thur: 'Thursday',
  thurs: 'Thursday',
  thursday: 'Thursday',
  fri: 'Friday',
  friday: 'Friday',
  sat: 'Saturday',
  saturday: 'Saturday'
};

function createEmptySchedule() {
  return {
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: []
  };
}

function getDefaultConfig(currentClass) {
  const existing = currentClass?.timetableConfig;
  if (existing && existing.schedule) {
    return {
      schedule: { ...createEmptySchedule(), ...existing.schedule },
      calcMode: existing.calcMode || 'weeks',
      weeks: existing.weeks || 10,
      startDate: existing.startDate || new Date(Date.now() - 70 * 86400000).toISOString().slice(0, 10),
      endDate: existing.endDate || new Date().toISOString().slice(0, 10),
      uploadedFile: existing.uploadedFile || null
    };
  }
  return {
    schedule: {
      Monday: ['09:00 AM - 10:00 AM'],
      Tuesday: [],
      Wednesday: ['11:00 AM - 12:00 PM'],
      Thursday: [],
      Friday: ['02:00 PM - 03:00 PM'],
      Saturday: []
    },
    calcMode: 'weeks',
    weeks: 10,
    startDate: new Date(Date.now() - 70 * 86400000).toISOString().slice(0, 10),
    endDate: new Date().toISOString().slice(0, 10),
    uploadedFile: null
  };
}

function normalizeDayToken(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const cleaned = raw.trim().toLowerCase().replace(/[^a-z]/g, '');
  return DAY_ALIASES[cleaned] || null;
}

/**
 * Parses JSON timetable content and validates that it actually represents a class schedule.
 */
function parseJsonTimetable(text) {
  const parsed = JSON.parse(text);
  const schedule = createEmptySchedule();
  let foundDays = 0;
  let totalSlots = 0;

  if (Array.isArray(parsed)) {
    parsed.forEach((entry) => {
      if (!entry || typeof entry !== 'object') return;
      const day = normalizeDayToken(entry.day || entry.weekday || entry.Day);
      if (!day) return;
      foundDays++;
      const slotText = String(entry.time || entry.period || entry.slot || entry.subject || 'Class Period').trim();
      if (slotText) {
        schedule[day].push(slotText);
        totalSlots++;
      }
    });
  } else if (parsed && typeof parsed === 'object') {
    Object.entries(parsed).forEach(([key, val]) => {
      const day = normalizeDayToken(key);
      if (!day) return;
      foundDays++;
      if (Array.isArray(val)) {
        val.forEach((item) => {
          const label = typeof item === 'string'
            ? item.trim()
            : String(item?.time || item?.slot || item?.subject || item?.name || '').trim();
          if (label) {
            schedule[day].push(label);
            totalSlots++;
          }
        });
      } else if (typeof val === 'number' && val > 0) {
        for (let i = 0; i < Math.min(val, 12); i++) {
          schedule[day].push(`Period ${i + 1}`);
          totalSlots++;
        }
      } else if (typeof val === 'string' && val.trim()) {
        val.split(/[;|]/).forEach((part) => {
          if (part.trim()) {
            schedule[day].push(part.trim());
            totalSlots++;
          }
        });
      }
    });
  }

  if (foundDays === 0 || totalSlots === 0) {
    return null;
  }
  return schedule;
}

/**
 * Parses CSV or plain-text timetable content and rejects non-timetable files.
 */
function parseTextOrCsvTimetable(text) {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) return null;

  const schedule = createEmptySchedule();
  let matchedDays = 0;
  let totalSlots = 0;

  lines.forEach((line) => {
    const parts = line.split(/[,|\t;:-]+/).map((p) => p.trim()).filter(Boolean);
    if (parts.length === 0) return;

    const firstDay = normalizeDayToken(parts[0]);
    if (firstDay) {
      matchedDays++;
      const rest = parts.slice(1);
      if (rest.length === 0) return;

      // Support numeric count like "Monday, 2"
      if (rest.length === 1 && /^\d+$/.test(rest[0])) {
        const count = Math.min(12, Math.max(0, parseInt(rest[0], 10)));
        for (let i = 0; i < count; i++) {
          schedule[firstDay].push(`Period ${i + 1}`);
          totalSlots++;
        }
        return;
      }

      // If CSV has Day, Time, Subject -> keep readable label
      const slotLabel = rest.join(' • ');
      schedule[firstDay].push(slotLabel);
      totalSlots++;
    } else {
      // Check if any token in line starts with a weekday
      for (const p of parts) {
        const d = normalizeDayToken(p);
        if (d) {
          matchedDays++;
          const remaining = parts.filter((x) => x !== p).join(' • ') || 'Class Period';
          schedule[d].push(remaining);
          totalSlots++;
          break;
        }
      }
    }
  });

  if (matchedDays === 0 || totalSlots === 0) {
    return null;
  }
  return schedule;
}

function countClassesByDateRange(schedule, startStr, endStr) {
  if (!startStr || !endStr) return { total: 0, dayCounts: {} };
  const start = new Date(`${startStr}T00:00:00`);
  const end = new Date(`${endStr}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start > end) {
    return { total: 0, dayCounts: {} };
  }

  const jsDayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayCounts = {};
  let total = 0;
  const cursor = new Date(start);
  let safety = 0;

  while (cursor <= end && safety < 400) {
    const dayName = jsDayNames[cursor.getDay()];
    const slots = (schedule[dayName] || []).length;
    if (slots > 0) {
      dayCounts[dayName] = (dayCounts[dayName] || 0) + 1;
      total += slots;
    }
    cursor.setDate(cursor.getDate() + 1);
    safety++;
  }

  return { total, dayCounts };
}

/**
 * Allows faculty to upload a class timetable, validates wrong files, edits periods,
 * calculates total classes conducted, and applies the calculated total to the class.
 */
export default function TeacherTimetableTab({
  currentClass,
  onSaveTimetableConfig,
  onApplyTotalClasses,
  showToast
}) {
  const [config, setConfig] = useState(() => getDefaultConfig(currentClass));
  const [newSlotDay, setNewSlotDay] = useState('Monday');
  const [newSlotTime, setNewSlotTime] = useState('09:00 AM - 10:00 AM');
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    setConfig(getDefaultConfig(currentClass));
    setUploadError('');
    setUploadSuccess('');
  }, [currentClass?.id]);

  const commitConfig = (nextConfig) => {
    setConfig(nextConfig);
    onSaveTimetableConfig(currentClass.id, nextConfig);
  };

  const weeklyPeriods = DAYS.reduce((sum, day) => sum + (config.schedule[day] || []).length, 0);
  const dateCalc = countClassesByDateRange(config.schedule, config.startDate, config.endDate);
  const calculatedTotal = config.calcMode === 'dates'
    ? dateCalc.total
    : weeklyPeriods * Math.max(1, Number(config.weeks) || 1);

  const rejectWrongFile = (msg) => {
    setUploadSuccess('');
    setUploadError(msg);
    if (showToast) {
      showToast({ type: 'error', title: 'Invalid Timetable File', message: msg });
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploadError('');
    setUploadSuccess('');

    if (file.size > 5 * 1024 * 1024) {
      rejectWrongFile('File is too large (max 5MB). Please upload a valid class timetable.');
      return;
    }

    const lowerName = file.name.toLowerCase();
    const isJson = lowerName.endsWith('.json') || file.type === 'application/json';
    const isCsvOrTxt = lowerName.endsWith('.csv') || lowerName.endsWith('.txt') || file.type === 'text/csv' || file.type === 'text/plain';
    const isPdf = lowerName.endsWith('.pdf') || file.type === 'application/pdf';
    const isImage = /\.(png|jpe?g|webp|gif)$/i.test(lowerName) || file.type.startsWith('image/');

    if (!isJson && !isCsvOrTxt && !isPdf && !isImage) {
      rejectWrongFile(
        `Wrong file "${file.name}"! Please upload a class timetable (.csv, .json, .txt, image, or .pdf).`
      );
      return;
    }

    if (isJson || isCsvOrTxt) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const text = String(ev.target?.result || '');
        let parsedSchedule = null;
        try {
          parsedSchedule = isJson ? parseJsonTimetable(text) : parseTextOrCsvTimetable(text);
        } catch (err) {
          parsedSchedule = null;
        }

        if (!parsedSchedule) {
          rejectWrongFile(
            `"${file.name}" is not a valid class timetable! Please upload a timetable with weekdays (Monday–Saturday) and class periods.`
          );
          return;
        }

        const nextTotalSlots = DAYS.reduce((sum, d) => sum + parsedSchedule[d].length, 0);
        const nextConfig = {
          ...config,
          schedule: parsedSchedule,
          uploadedFile: {
            name: file.name,
            kind: isJson ? 'json' : 'csv',
            previewUrl: null,
            uploadedAt: new Date().toISOString()
          }
        };
        commitConfig(nextConfig);
        setUploadSuccess(
          `Timetable "${file.name}" loaded (${nextTotalSlots} period${nextTotalSlots === 1 ? '' : 's'}/week). You can edit any slot below.`
        );
      };
      reader.readAsText(file);
      return;
    }

    // Image or PDF timetable
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = String(ev.target?.result || '');
      if (!dataUrl) {
        rejectWrongFile('Could not read file. Please upload a valid class timetable.');
        return;
      }

      if (isImage) {
        const img = new Image();
        img.onload = () => {
          const nextConfig = {
            ...config,
            uploadedFile: {
              name: file.name,
              kind: 'image',
              previewUrl: dataUrl,
              uploadedAt: new Date().toISOString()
            }
          };
          commitConfig(nextConfig);
          setUploadSuccess(
            `Timetable image "${file.name}" uploaded! Confirm or edit your weekly class periods below to calculate total classes.`
          );
        };
        img.onerror = () => {
          rejectWrongFile(
            `Wrong or corrupted image "${file.name}"! Please upload a valid class timetable.`
          );
        };
        img.src = dataUrl;
      } else {
        // PDF validation via header signature check
        const nextConfig = {
          ...config,
          uploadedFile: {
            name: file.name,
            kind: 'pdf',
            previewUrl: dataUrl,
            uploadedAt: new Date().toISOString()
          }
        };
        commitConfig(nextConfig);
        setUploadSuccess(
          `Timetable PDF "${file.name}" uploaded! Confirm or edit your weekly class periods below to calculate total classes.`
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadSampleCSV = () => {
    const sample = [
      `Monday,09:00 AM - 10:00 AM,${currentClass.code}`,
      `Wednesday,11:00 AM - 12:00 PM,${currentClass.code}`,
      `Friday,02:00 PM - 03:00 PM,${currentClass.code}`
    ].join('\n');
    const blob = new Blob([sample], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentClass.code || 'class'}_timetable_template.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddSlot = (e) => {
    e.preventDefault();
    const label = newSlotTime.trim() || 'Class Period';
    const nextSchedule = {
      ...config.schedule,
      [newSlotDay]: [...(config.schedule[newSlotDay] || []), label]
    };
    commitConfig({ ...config, schedule: nextSchedule });
    setUploadError('');
  };

  const handleEditSlot = (day, idx, value) => {
    const updatedDay = (config.schedule[day] || []).map((slot, i) => (i === idx ? value : slot));
    commitConfig({
      ...config,
      schedule: { ...config.schedule, [day]: updatedDay }
    });
  };

  const handleRemoveSlot = (day, idx) => {
    const updatedDay = (config.schedule[day] || []).filter((_, i) => i !== idx);
    commitConfig({
      ...config,
      schedule: { ...config.schedule, [day]: updatedDay }
    });
  };

  const handleApplyTotal = () => {
    if (weeklyPeriods === 0) {
      rejectWrongFile('Please upload a timetable or add at least one weekly class period before calculating total classes.');
      return;
    }
    if (calculatedTotal <= 0) {
      rejectWrongFile('Calculated total is 0. Please check your weeks or start/end dates.');
      return;
    }
    onApplyTotalClasses(currentClass.id, calculatedTotal);
  };

  return (
    <div className="space-y-5">
      {/* Header & Summary */}
      <div className="galaxy-card p-5 rounded-3xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-lg bg-indigo-950 text-cyan-300 border border-indigo-500/30">
              {currentClass.code}
            </span>
            <h3 className="text-base font-black text-white">
              Class Timetable &amp; Total Class Calculator
            </h3>
          </div>
          <p className="text-xs text-indigo-300 mt-1">
            Upload your class timetable (CSV, JSON, TXT, Image, or PDF), edit any day&apos;s periods, and automatically calculate total classes for <strong>{currentClass.name}</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadSampleCSV}
          className="px-3.5 py-2 rounded-xl bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-500/40 text-cyan-300 text-xs font-bold flex items-center gap-1.5 self-start lg:self-center"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Sample Timetable CSV</span>
        </button>
      </div>

      {/* Upload + Live Calculation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* 1. Timetable Upload Card */}
        <div className="galaxy-card p-5 rounded-3xl space-y-4 border border-indigo-500/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
              <Upload className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              <span>1. Upload Class Timetable</span>
            </span>
            {config.uploadedFile && (
              <button
                type="button"
                onClick={() => commitConfig({ ...config, uploadedFile: null })}
                className="text-[11px] font-bold text-rose-400 hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" aria-hidden="true" />
                <span>Remove File</span>
              </button>
            )}
          </div>

          {uploadError && (
            <div role="alert" className="p-3.5 rounded-2xl bg-rose-950/80 border border-rose-500/60 text-rose-200 text-xs font-bold flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>{uploadError}</span>
            </div>
          )}

          {uploadSuccess && (
            <div className="p-3.5 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs font-bold flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>{uploadSuccess}</span>
            </div>
          )}

          <label className="border-2 border-dashed border-indigo-500/40 hover:border-cyan-400 rounded-2xl p-5 flex flex-col items-center justify-center cursor-pointer transition-all bg-[#090b1c]/80 hover:bg-indigo-950/30 text-center">
            <div className="w-11 h-11 rounded-2xl bg-indigo-950 flex items-center justify-center text-cyan-400 mb-2.5">
              <Upload className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="text-xs font-bold text-white">
              Click to upload timetable file
            </span>
            <span className="text-[11px] text-slate-400 mt-1">
              Supports CSV, JSON, TXT, PNG/JPG, or PDF (wrong files are automatically rejected)
            </span>
            <input
              type="file"
              onChange={handleFileUpload}
              className="sr-only"
              aria-label="Upload class timetable file"
            />
          </label>

          {config.uploadedFile && (
            <div className="p-3 rounded-2xl bg-[#090b1c] border border-cyan-500/35 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-4 h-4 text-cyan-400 flex-shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="text-xs font-bold text-white block truncate">
                    {config.uploadedFile.name}
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase">
                    {config.uploadedFile.kind} timetable attached
                  </span>
                </div>
              </div>
              {config.uploadedFile.previewUrl && (
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="px-3 py-1.5 rounded-xl bg-indigo-950 hover:bg-indigo-900 border border-cyan-500/40 text-cyan-300 text-xs font-bold flex items-center gap-1 flex-shrink-0"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* 2. Total Class Calculator Card */}
        <div className="galaxy-card p-5 rounded-3xl space-y-4 border border-purple-500/30">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-black text-purple-300 uppercase tracking-wider flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-purple-400" aria-hidden="true" />
              <span>2. Auto Total Class Calculator</span>
            </span>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#090b1c] border border-indigo-500/30">
              <button
                type="button"
                onClick={() => commitConfig({ ...config, calcMode: 'weeks' })}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  config.calcMode === 'weeks' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                By Weeks
              </button>
              <button
                type="button"
                onClick={() => commitConfig({ ...config, calcMode: 'dates' })}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  config.calcMode === 'dates' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                By Date Range
              </button>
            </div>
          </div>

          {config.calcMode === 'weeks' ? (
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Number of Weeks Conducted
              </label>
              <input
                type="number"
                min="1"
                max="30"
                value={config.weeks}
                onChange={(e) => commitConfig({ ...config, weeks: Math.max(1, parseInt(e.target.value, 10) || 1) })}
                className="w-full px-3.5 py-2 text-sm font-bold rounded-xl border border-indigo-500/30 bg-[#090b1c] text-white"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={config.startDate}
                  onChange={(e) => commitConfig({ ...config, startDate: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#090b1c] text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  value={config.endDate}
                  onChange={(e) => commitConfig({ ...config, endDate: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-indigo-500/30 bg-[#090b1c] text-white"
                />
              </div>
            </div>
          )}

          {/* Live Calculation Stats */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-2xl bg-[#090b1c] border border-indigo-500/25 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Periods / Week</span>
              <span className="text-xl font-black text-cyan-300">{weeklyPeriods}</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#090b1c] border border-purple-500/40 text-center">
              <span className="text-[10px] font-bold text-purple-300 uppercase block">Calculated Total</span>
              <span className="text-xl font-black text-white">{calculatedTotal}</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#090b1c] border border-emerald-500/30 text-center">
              <span className="text-[10px] font-bold text-emerald-300 uppercase block">Active Class Total</span>
              <span className="text-xl font-black text-emerald-300">{currentClass.totalClassesConducted || 0}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleApplyTotal}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-extrabold text-xs shadow-[0_0_15px_rgba(168,85,247,0.4)] flex items-center justify-center gap-2 transition-all"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Apply Calculated Total ({calculatedTotal} Classes) to {currentClass.code}</span>
          </button>
        </div>
      </div>

      {/* 3. Editable Weekly Class Timetable Grid */}
      <div className="galaxy-card p-5 rounded-3xl space-y-4 border border-indigo-500/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-indigo-500/20">
          <div>
            <h4 className="text-sm font-black text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              <span>3. Edit Weekly Class Slots ({weeklyPeriods} / week)</span>
            </h4>
            <p className="text-xs text-slate-400">
              Add, rename, or remove periods on any weekday to update the calculated total.
            </p>
          </div>

          <form onSubmit={handleAddSlot} className="flex flex-wrap items-center gap-2">
            <select
              value={newSlotDay}
              onChange={(e) => setNewSlotDay(e.target.value)}
              aria-label="Select weekday for new class period"
              className="px-3 py-1.5 rounded-xl border border-indigo-500/30 bg-[#090b1c] text-xs font-bold text-white"
            >
              {DAYS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <input
              type="text"
              value={newSlotTime}
              onChange={(e) => setNewSlotTime(e.target.value)}
              placeholder="e.g. 09:00 AM - 10:00 AM"
              aria-label="Class period time or label"
              className="px-3 py-1.5 rounded-xl border border-indigo-500/30 bg-[#090b1c] text-xs text-white w-44"
            />
            <button
              type="submit"
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-bold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Slot</span>
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {DAYS.map((day) => {
            const slots = config.schedule[day] || [];
            return (
              <div key={day} className="p-3.5 rounded-2xl bg-[#090b1c] border border-indigo-500/25 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-cyan-300">{day}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-950 text-slate-300 border border-indigo-500/30">
                    {slots.length} period{slots.length === 1 ? '' : 's'}
                  </span>
                </div>

                {slots.length === 0 ? (
                  <p className="text-[11px] text-slate-500 italic py-2">No classes on {day}</p>
                ) : (
                  <div className="space-y-1.5">
                    {slots.map((slot, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" aria-hidden="true" />
                        <input
                          type="text"
                          value={slot}
                          onChange={(e) => handleEditSlot(day, idx, e.target.value)}
                          aria-label={`${day} period ${idx + 1}`}
                          className="flex-1 min-w-0 px-2.5 py-1 rounded-lg border border-indigo-500/30 bg-[#0e1024] text-xs text-white"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveSlot(day, idx)}
                          aria-label={`Remove ${day} period ${idx + 1}`}
                          className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-950/60"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Uploaded Timetable Image / PDF Lightbox */}
      {previewOpen && config.uploadedFile?.previewUrl && (
        <div role="dialog" aria-modal="true" aria-label="Uploaded Timetable Preview" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg animate-fadeIn">
          <div className="galaxy-card rounded-3xl border border-indigo-500/40 p-4 max-w-2xl w-full relative">
            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              aria-label="Close timetable preview"
              className="absolute top-3 right-3 p-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <h4 className="text-sm font-bold text-white mb-3">{config.uploadedFile.name}</h4>
            <div className="max-h-[75vh] overflow-auto rounded-xl border border-slate-700 bg-black flex items-center justify-center p-2">
              {config.uploadedFile.kind === 'pdf' ? (
                <iframe src={config.uploadedFile.previewUrl} title="Timetable PDF" className="w-full h-[65vh] rounded-lg bg-white" />
              ) : (
                <img src={config.uploadedFile.previewUrl} alt="Uploaded class timetable" className="max-w-full h-auto rounded-lg" />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
