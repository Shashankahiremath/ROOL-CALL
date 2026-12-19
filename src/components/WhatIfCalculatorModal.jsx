import React, { useState, useEffect } from 'react';
import { X, Calculator, ArrowRight, AlertTriangle, CheckCircle2, CalendarClock } from 'lucide-react';
import { calculateAttendance, simulateAttendance, getSubjectTarget, calculateSemesterPlanner } from '../utils/calculator';

export default function WhatIfCalculatorModal({ 
  isOpen, 
  onClose, 
  subjects, 
  targetPercentage, 
  initialSubject 
}) {
  const [selectedSubjectId, setSelectedSubjectId] = useState('overall');
  const [mode, setMode] = useState('whatif'); // 'whatif' | 'planner'
  const [willAttend, setWillAttend] = useState(3);
  const [willMiss, setWillMiss] = useState(0);
  const [remainingClasses, setRemainingClasses] = useState(12);

  useEffect(() => {
    if (initialSubject) {
      setSelectedSubjectId(initialSubject.id);
    } else {
      setSelectedSubjectId('overall');
    }
    setWillAttend(2);
    setWillMiss(0);
    setRemainingClasses(12);
  }, [initialSubject, isOpen]);

  if (!isOpen) return null;

  let baseAttended = 0;
  let baseTotal = 0;
  let subjectName = 'Overall Semester Attendance';
  let effectiveTarget = targetPercentage;

  if (selectedSubjectId === 'overall') {
    baseAttended = subjects.reduce((sum, s) => sum + s.attended, 0);
    baseTotal = subjects.reduce((sum, s) => sum + s.total, 0);
  } else {
    const found = subjects.find(s => s.id === selectedSubjectId);
    if (found) {
      baseAttended = found.attended;
      baseTotal = found.total;
      subjectName = found.name;
      effectiveTarget = getSubjectTarget(found, targetPercentage);
    }
  }

  const currentMetrics = calculateAttendance(baseAttended, baseTotal, effectiveTarget);
  const simulatedMetrics = simulateAttendance(baseAttended, baseTotal, willAttend, willMiss, effectiveTarget);
  const plannerMetrics = calculateSemesterPlanner(baseAttended, baseTotal, remainingClasses, effectiveTarget);
  const diff = (simulatedMetrics.percentage - currentMetrics.percentage).toFixed(1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0e1024] rounded-3xl border border-indigo-500/40 shadow-2xl w-full max-w-lg overflow-hidden transition-all text-white">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-indigo-950/40">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-950 text-cyan-400 border border-purple-500/30">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">
                What-If Attendance Simulator
              </h2>
              <p className="text-xs text-indigo-300">
                Predict how future attendance or bunks affect your status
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

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          
          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#090b1c] border border-indigo-500/30">
            <button
              type="button"
              onClick={() => setMode('whatif')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                mode === 'whatif'
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_12px_rgba(6,182,212,0.35)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>What-If Bunk Sim</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('planner')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                mode === 'planner'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.35)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <CalendarClock className="w-3.5 h-3.5" />
              <span>Semester Planner</span>
            </button>
          </div>

          {/* Target Subject Selector */}
          <div>
            <label className="block text-xs font-bold text-indigo-300 mb-1.5">
              Select Subject or Overall
            </label>
            <select
              value={selectedSubjectId}
              onChange={(e) => setSelectedSubjectId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-indigo-500/30 bg-[#080916] text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="overall" className="bg-[#0e1024] text-white">📊 Overall Semester ({currentMetrics.formattedPercentage}%)</option>
              {subjects.map(s => {
                const m = calculateAttendance(s.attended, s.total, getSubjectTarget(s, targetPercentage));
                return (
                  <option key={s.id} value={s.id} className="bg-[#0e1024] text-white">
                    {s.name} ({m.formattedPercentage}% - {m.isShortage ? 'Shortage' : 'Safe'})
                  </option>
                );
              })}
            </select>
          </div>

          {mode === 'whatif' ? (
            <>
              {/* Interactive Counters */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* Future Classes Attended */}
                <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40">
                  <label className="block text-xs font-bold text-emerald-300 mb-2">
                    Classes You Will Attend
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setWillAttend(Math.max(0, willAttend - 1))}
                      className="w-8 h-8 rounded-lg bg-emerald-900/80 text-emerald-200 font-bold flex items-center justify-center hover:bg-emerald-800"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="0"
                      value={willAttend}
                      onChange={(e) => setWillAttend(Math.max(0, parseInt(e.target.value, 10) || 0))}
                      className="w-full text-center py-1.5 rounded-lg border border-emerald-500/40 bg-[#090b1c] text-emerald-300 font-black text-lg"
                    />
                    <button
                      onClick={() => setWillAttend(willAttend + 1)}
                      className="w-8 h-8 rounded-lg bg-emerald-900/80 text-emerald-200 font-bold flex items-center justify-center hover:bg-emerald-800"
                    >
                      +
                    </button>
                  </div>
                  <div className="mt-2 flex gap-1 justify-center">
                    {[1, 3, 5, 10].map(n => (
                      <button
                        key={n}
                        onClick={() => setWillAttend(n)}
                        className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-300 hover:bg-emerald-800"
                      >
                        +{n}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Future Classes Missed */}
                <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/40">
                  <label className="block text-xs font-bold text-rose-300 mb-2">
                    Classes You Will Miss (Bunk)
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setWillMiss(Math.max(0, willMiss - 1))}
                      className="w-8 h-8 rounded-lg bg-rose-900/80 text-rose-200 font-bold flex items-center justify-center hover:bg-rose-800"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="0"
                      value={willMiss}
                      onChange={(e) => setWillMiss(Math.max(0, parseInt(e.target.value, 10) || 0))}
                      className="w-full text-center py-1.5 rounded-lg border border-rose-500/40 bg-[#090b1c] text-rose-300 font-black text-lg"
                    />
                    <button
                      onClick={() => setWillMiss(willMiss + 1)}
                      className="w-8 h-8 rounded-lg bg-rose-900/80 text-rose-200 font-bold flex items-center justify-center hover:bg-rose-800"
                    >
                      +
                    </button>
                  </div>
                  <div className="mt-2 flex gap-1 justify-center">
                    {[1, 2, 3, 5].map(n => (
                      <button
                        key={n}
                        onClick={() => setWillMiss(n)}
                        className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-900/60 text-rose-300 hover:bg-rose-800"
                      >
                        +{n}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Comparison Outcome Card */}
              <div className="p-5 rounded-2xl bg-[#090b1c] border border-indigo-500/30">
                <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider block mb-3">
                  Attendance Projection ({effectiveTarget}% target)
                </span>

                <div className="flex items-center justify-between gap-4">
                  <div className="text-center flex-1">
                    <span className="text-xs text-slate-400 block mb-1">
                      Current ({baseAttended}/{baseTotal})
                    </span>
                    <span className={`text-2xl font-black ${
                      currentMetrics.isShortage ? 'text-rose-400' : 'text-slate-200'
                    }`}>
                      {currentMetrics.formattedPercentage}%
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <ArrowRight className="w-5 h-5 text-indigo-400" />
                    <span className={`text-[11px] font-bold mt-1 ${
                      Number(diff) > 0 ? 'text-emerald-400' : Number(diff) < 0 ? 'text-rose-400' : 'text-slate-400'
                    }`}>
                      {Number(diff) > 0 ? `+${diff}%` : `${diff}%`}
                    </span>
                  </div>

                  <div className="text-center flex-1">
                    <span className="text-xs text-slate-400 block mb-1">
                      Simulated ({baseAttended + willAttend}/{baseTotal + willAttend + willMiss})
                    </span>
                    <span className={`text-2xl font-black ${
                      simulatedMetrics.isShortage ? 'text-rose-400' : 'text-emerald-400'
                    }`}>
                      {simulatedMetrics.formattedPercentage}%
                    </span>
                  </div>
                </div>

                <div className={`mt-4 p-3 rounded-xl text-xs leading-relaxed border ${
                  simulatedMetrics.isShortage
                    ? 'bg-rose-950/60 border-rose-500/40 text-rose-200'
                    : 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                }`}>
                  <div className="flex items-center gap-2 font-bold mb-0.5">
                    {simulatedMetrics.isShortage ? (
                      <>
                        <AlertTriangle className="w-4 h-4 text-rose-400" />
                        <span>Still in Shortage ({simulatedMetrics.formattedPercentage}%)</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>Safe from Shortage! ({simulatedMetrics.formattedPercentage}%)</span>
                      </>
                    )}
                  </div>
                  <p>{simulatedMetrics.message}</p>
                </div>
              </div>
            </>
          ) : (
            /* Semester-End Planner Mode */
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30">
                <label className="block text-xs font-bold text-cyan-300 mb-2">
                  Remaining Lectures Left in Semester ({subjectName})
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setRemainingClasses(Math.max(0, remainingClasses - 1))}
                    className="w-9 h-9 rounded-xl bg-indigo-900/80 text-white font-bold flex items-center justify-center hover:bg-indigo-800"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="0"
                    max="200"
                    value={remainingClasses}
                    onChange={(e) => setRemainingClasses(Math.max(0, parseInt(e.target.value, 10) || 0))}
                    className="w-full text-center py-2 rounded-xl border border-indigo-500/40 bg-[#090b1c] text-cyan-300 font-black text-lg"
                  />
                  <button
                    onClick={() => setRemainingClasses(remainingClasses + 1)}
                    className="w-9 h-9 rounded-xl bg-indigo-900/80 text-white font-bold flex items-center justify-center hover:bg-indigo-800"
                  >
                    +
                  </button>
                </div>
                <div className="mt-2.5 flex gap-1.5 justify-center flex-wrap">
                  {[5, 10, 15, 20, 30].map(n => (
                    <button
                      key={n}
                      onClick={() => setRemainingClasses(n)}
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-colors ${
                        remainingClasses === n
                          ? 'bg-cyan-500 text-[#090b1a] border-cyan-400'
                          : 'bg-[#090b1c] text-slate-300 border-indigo-500/30 hover:text-white'
                      }`}
                    >
                      {n} left
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#090b1c] border border-indigo-500/30 space-y-4">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-indigo-950/50 border border-indigo-500/20">
                    <span className="text-[10px] text-slate-400 uppercase block">Max Possible</span>
                    <span className={`text-xl font-black ${plannerMetrics.isReachable ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {plannerMetrics.formattedMaxPercentage}%
                    </span>
                    <span className="text-[10px] text-slate-400 block">
                      {plannerMetrics.maxAttended}/{plannerMetrics.maxTotal}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-indigo-950/50 border border-indigo-500/20">
                    <span className="text-[10px] text-slate-400 uppercase block">Must Attend</span>
                    <span className="text-xl font-black text-cyan-300">
                      {plannerMetrics.isReachable ? plannerMetrics.requiredFromRemaining : remainingClasses}
                    </span>
                    <span className="text-[10px] text-slate-400 block">
                      of {remainingClasses} left
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-indigo-950/50 border border-indigo-500/20">
                    <span className="text-[10px] text-slate-400 uppercase block">Can Still Skip</span>
                    <span className="text-xl font-black text-purple-300">
                      {plannerMetrics.canSkipFromRemaining}
                    </span>
                    <span className="text-[10px] text-slate-400 block">
                      safe bunks left
                    </span>
                  </div>
                </div>

                <div className={`p-3 rounded-xl text-xs leading-relaxed border ${
                  plannerMetrics.isReachable
                    ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                    : 'bg-rose-950/60 border-rose-500/40 text-rose-200'
                }`}>
                  {plannerMetrics.isReachable ? (
                    <p>
                      <strong>Target ({effectiveTarget}%) is reachable!</strong> Attend at least{' '}
                      <strong>{plannerMetrics.requiredFromRemaining}</strong> of the remaining{' '}
                      <strong>{remainingClasses}</strong> lectures (you can skip up to{' '}
                      <strong>{plannerMetrics.canSkipFromRemaining}</strong>).
                    </p>
                  ) : (
                    <p>
                      <strong>Target ({effectiveTarget}%) cannot be reached</strong> with only{' '}
                      <strong>{remainingClasses}</strong> lectures remaining (max achievable is{' '}
                      <strong>{plannerMetrics.formattedMaxPercentage}%</strong>). Attend all remaining classes and consider applying for medical/event condonation if eligible.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-indigo-950/40 border-t border-indigo-500/20 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold shadow-[0_0_15px_rgba(168,85,247,0.4)]"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
}
