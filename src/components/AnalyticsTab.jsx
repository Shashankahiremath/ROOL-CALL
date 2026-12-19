import React, { useState, useMemo } from 'react';
import {
  BarChart3,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  TrendingUp,
  Target,
  CalendarClock
} from 'lucide-react';
import { calculateAttendance, getSubjectTarget, calculateSemesterPlanner } from '../utils/calculator';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function AnalyticsTab({ subjects, targetPercentage, teacherClasses = [], settings = {} }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDayKey, setSelectedDayKey] = useState(today.toISOString().slice(0, 10));
  const [remainingInput, setRemainingInput] = useState(12);

  // Build date -> log entries map from subject history + faculty roll calls
  const dateLogsMap = useMemo(() => {
    const map = {};
    const addEntry = (dateStr, entry) => {
      if (!dateStr) return;
      const key = dateStr.slice(0, 10);
      if (!map[key]) map[key] = [];
      map[key].push(entry);
    };

    subjects.forEach((sub) => {
      (sub.history || []).forEach((h) => {
        addEntry(h.date, {
          id: h.id,
          courseName: sub.name,
          courseCode: sub.code || 'COURSE',
          type: h.type,
          note: h.note || (h.type === 'present' ? 'Self Marked Present' : 'Self Marked Absent')
        });
      });
    });

    // Include teacher sessions where this student was recorded if not already represented in subject history
    const studentRoll = (settings.rollNo || '').toUpperCase();
    const studentName = (settings.studentName || '').toLowerCase();
    teacherClasses.forEach((cls) => {
      const stObj = (cls.students || []).find(
        (st) => (studentRoll && st.rollNo.toUpperCase() === studentRoll) ||
                (studentName && st.name.toLowerCase() === studentName)
      );
      if (!stObj) return;
      (cls.sessions || []).forEach((sess) => {
        if (!sess.attendanceMap || sess.attendanceMap[stObj.id] === undefined) return;
        const key = (sess.date || '').slice(0, 10);
        const alreadyHas = (map[key] || []).some((item) => item.courseCode === cls.code);
        if (!alreadyHas) {
          addEntry(sess.date, {
            id: `${sess.id}-${cls.id}`,
            courseName: cls.name,
            courseCode: cls.code,
            type: sess.attendanceMap[stObj.id] ? 'present' : 'absent',
            note: `Faculty Roll Call: ${sess.topic || 'Daily Lecture'}`
          });
        }
      });
    });

    return map;
  }, [subjects, teacherClasses, settings.rollNo, settings.studentName]);

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleString(undefined, {
    month: 'long',
    year: 'numeric'
  });

  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const totalAttended = subjects.reduce((s, sub) => s + sub.attended, 0);
  const totalConducted = subjects.reduce((s, sub) => s + sub.total, 0);
  const overallPlanner = calculateSemesterPlanner(totalAttended, totalConducted, remainingInput, targetPercentage);
  const selectedDayLogs = dateLogsMap[selectedDayKey] || [];

  return (
    <div className="space-y-6">
      {/* 1. Subject-Wise Visual Attendance Chart */}
      <div className="galaxy-card p-5 sm:p-6 rounded-3xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-indigo-500/20">
          <div>
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              <span>Subject-Wise Attendance Breakdown</span>
            </h3>
            <p className="text-xs text-indigo-300 mt-0.5">
              Visual comparison against your required cutoff ({targetPercentage}% default)
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-950 text-cyan-300 border border-indigo-500/30">
            {subjects.length} Tracked Courses
          </span>
        </div>

        <div className="space-y-3.5">
          {subjects.map((sub) => {
            const effTarget = getSubjectTarget(sub, targetPercentage);
            const m = calculateAttendance(sub.attended, sub.total, effTarget);
            const isShort = m.status === 'shortage';
            const isWarn = m.status === 'warning';

            return (
              <div key={sub.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono font-bold px-2 py-0.5 rounded bg-indigo-950 text-cyan-300 border border-indigo-500/30 flex-shrink-0">
                      {sub.code || 'SUB'}
                    </span>
                    <span className="font-bold text-white truncate">{sub.name}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[11px] text-slate-400">
                      {sub.attended}/{sub.total}
                    </span>
                    <span className={`font-black tabular-nums ${
                      isShort ? 'text-rose-400' : isWarn ? 'text-amber-400' : 'text-emerald-400'
                    }`}>
                      {m.formattedPercentage}%
                    </span>
                  </div>
                </div>

                {/* Progress Bar with Cutoff Marker */}
                <div className="relative w-full h-3 rounded-full bg-slate-800/80 border border-slate-700/50 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isShort
                        ? 'bg-gradient-to-r from-rose-600 to-rose-400'
                        : isWarn
                          ? 'bg-gradient-to-r from-amber-600 to-amber-400'
                          : 'bg-gradient-to-r from-cyan-500 to-emerald-400'
                    }`}
                    style={{ width: `${Math.min(100, m.percentage)}%` }}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-white/80"
                    style={{ left: `${Math.min(99, effTarget)}%` }}
                    title={`Target Cutoff: ${effTarget}%`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Semester-End Feasibility Planner */}
      <div className="galaxy-card p-5 sm:p-6 rounded-3xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <CalendarClock className="w-5 h-5 text-purple-400" />
              <span>End-of-Semester Cutoff Planner</span>
            </h3>
            <p className="text-xs text-indigo-300 mt-0.5">
              Enter total upcoming lectures remaining across your courses to check reachability.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-slate-300">Remaining Classes:</label>
            <input
              type="number"
              min="0"
              max="300"
              value={remainingInput}
              onChange={(e) => setRemainingInput(Math.max(0, parseInt(e.target.value, 10) || 0))}
              className="w-20 px-2.5 py-1.5 rounded-xl border border-indigo-500/40 bg-[#090b1c] text-cyan-300 font-black text-xs text-center focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-2xl bg-[#090b1c] border border-indigo-500/30">
            <div className="text-[11px] font-bold text-indigo-300 uppercase flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
              <span>Max Achievable</span>
            </div>
            <div className={`text-2xl font-black mt-1 ${overallPlanner.isReachable ? 'text-emerald-400' : 'text-rose-400'}`}>
              {overallPlanner.formattedMaxPercentage}%
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              If you attend all {remainingInput} remaining
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#090b1c] border border-indigo-500/30">
            <div className="text-[11px] font-bold text-indigo-300 uppercase flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-purple-400" />
              <span>Need to Attend</span>
            </div>
            <div className="text-2xl font-black text-cyan-300 mt-1">
              {overallPlanner.isReachable ? overallPlanner.requiredFromRemaining : remainingInput}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {overallPlanner.isReachable ? `To hit ${targetPercentage}% target` : 'Attend all to maximize %'}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#090b1c] border border-indigo-500/30">
            <div className="text-[11px] font-bold text-indigo-300 uppercase">Can Safely Skip</div>
            <div className="text-2xl font-black text-purple-300 mt-1">
              {overallPlanner.canSkipFromRemaining}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {overallPlanner.isReachable ? 'Remaining safe bunk budget' : '0 bunks available'}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Monthly Attendance Calendar History */}
      <div className="galaxy-card p-5 sm:p-6 rounded-3xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-indigo-500/20">
          <div>
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-cyan-400" />
              <span>Attendance Calendar History</span>
            </h3>
            <p className="text-xs text-indigo-300 mt-0.5">
              Click any highlighted day to inspect your recorded Present &amp; Absent sessions
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="p-2 rounded-xl bg-indigo-950/70 border border-indigo-500/30 text-slate-300 hover:text-white"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-black px-3 py-1.5 rounded-xl bg-[#090b1c] border border-indigo-500/30 text-white min-w-[130px] text-center">
              {monthLabel}
            </span>
            <button
              type="button"
              onClick={handleNextMonth}
              className="p-2 rounded-xl bg-indigo-950/70 border border-indigo-500/30 text-slate-300 hover:text-white"
              aria-label="Next month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1.5 text-center">
          {WEEKDAYS.map((d) => (
            <div key={d} className="text-[11px] font-bold text-indigo-300 py-1">
              {d}
            </div>
          ))}

          {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
            <div key={`empty-${idx}`} className="h-12 sm:h-14 rounded-xl bg-transparent" />
          ))}

          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const dayNum = idx + 1;
            const mm = String(viewMonth + 1).padStart(2, '0');
            const dd = String(dayNum).padStart(2, '0');
            const dateKey = `${viewYear}-${mm}-${dd}`;
            const logs = dateLogsMap[dateKey] || [];
            const presentCount = logs.filter((l) => l.type === 'present').length;
            const absentCount = logs.filter((l) => l.type === 'absent').length;
            const isSelected = selectedDayKey === dateKey;

            return (
              <button
                key={dateKey}
                type="button"
                onClick={() => setSelectedDayKey(dateKey)}
                className={`h-12 sm:h-14 rounded-xl border p-1.5 flex flex-col items-center justify-between transition-all ${
                  isSelected
                    ? 'border-cyan-400 bg-indigo-950/80 ring-2 ring-cyan-400/40'
                    : logs.length > 0
                      ? 'border-indigo-500/40 bg-[#090b1c] hover:border-cyan-400/60'
                      : 'border-indigo-500/15 bg-[#090b1c]/40 hover:border-indigo-500/40'
                }`}
              >
                <span className={`text-xs font-bold ${isSelected ? 'text-cyan-300' : 'text-slate-200'}`}>
                  {dayNum}
                </span>
                {logs.length > 0 ? (
                  <div className="flex items-center gap-1">
                    {presentCount > 0 && (
                      <span className="w-2 h-2 rounded-full bg-emerald-400" title={`${presentCount} present`} />
                    )}
                    {absentCount > 0 && (
                      <span className="w-2 h-2 rounded-full bg-rose-400" title={`${absentCount} absent`} />
                    )}
                  </div>
                ) : (
                  <span className="w-1.5 h-1.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Day Details */}
        <div className="p-4 rounded-2xl bg-[#090b1c] border border-indigo-500/30 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-cyan-300">
              Logs for {selectedDayKey}
            </span>
            <span className="text-[11px] text-slate-400">
              {selectedDayLogs.length} {selectedDayLogs.length === 1 ? 'record' : 'records'}
            </span>
          </div>

          {selectedDayLogs.length === 0 ? (
            <p className="text-xs text-slate-400">
              No attendance marks recorded on {selectedDayKey}. Mark Present/Absent on any subject card or timetable to see daily history here.
            </p>
          ) : (
            <div className="space-y-2">
              {selectedDayLogs.map((log, i) => (
                <div
                  key={`${log.id}-${i}`}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-indigo-500/20 bg-[#0e1024]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-white flex-shrink-0 ${
                      log.type === 'present' ? 'bg-emerald-600' : 'bg-rose-600'
                    }`}>
                      {log.type === 'present' ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate">
                        {log.courseName} <span className="font-mono text-cyan-300">({log.courseCode})</span>
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">{log.note}</div>
                    </div>
                  </div>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border flex-shrink-0 ${
                    log.type === 'present'
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                      : 'bg-rose-950 text-rose-300 border-rose-500/40'
                  }`}>
                    {log.type === 'present' ? 'PRESENT' : 'ABSENT'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
