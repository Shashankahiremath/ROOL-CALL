import React, { useState } from 'react';
import { 
  Check, 
  X, 
  RotateCcw, 
  MoreVertical, 
  AlertTriangle, 
  CheckCircle2, 
  Coffee, 
  Edit3, 
  Trash2,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { calculateAttendance, getSubjectTarget } from '../utils/calculator';
import confetti from 'canvas-confetti';

export default function SubjectCard({ 
  subject, 
  targetPercentage, 
  onMarkPresent, 
  onMarkAbsent, 
  onUndo, 
  onEdit, 
  onDelete,
  onOpenWhatIfForSubject
}) {
  const [showMenu, setShowMenu] = useState(false);
  const effectiveTarget = getSubjectTarget(subject, targetPercentage);
  const metrics = calculateAttendance(subject.attended, subject.total, effectiveTarget);

  const handleMarkPresent = () => {
    onMarkPresent(subject.id);
    const futureMetrics = calculateAttendance(subject.attended + 1, subject.total + 1, effectiveTarget);
    if (metrics.isShortage && !futureMetrics.isShortage) {
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.8 }
        });
      } catch (e) {}
    }
  };

  const isShortage = metrics.status === 'shortage';
  const isWarning = metrics.status === 'warning';
  
  return (
    <div className={`rounded-3xl border transition-all duration-300 galaxy-card hover:scale-[1.02] flex flex-col justify-between overflow-hidden relative ${
      isShortage
        ? 'border-rose-500/50 shadow-[0_0_20px_rgba(244,63,94,0.15)] hover:border-rose-400'
        : isWarning
          ? 'border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.15)] hover:border-amber-400'
          : 'border-indigo-500/25 hover:border-cyan-400/40'
    }`}>
      
      {/* Top Cosmic Glow Stripe */}
      <div 
        className="h-1.5 w-full shadow-[0_0_10px_currentColor]"
        style={{ 
          backgroundColor: subject.color || (isShortage ? '#f43f5e' : isWarning ? '#f59e0b' : '#06b6d4'),
          color: subject.color || (isShortage ? '#f43f5e' : isWarning ? '#f59e0b' : '#06b6d4')
        }}
      />

      <div className="p-5">
        
        {/* Header: Name, Code, and Options Menu */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              {subject.code && (
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg bg-indigo-950/90 text-cyan-300 border border-indigo-500/30">
                  {subject.code}
                </span>
              )}
              {subject.category && (
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-800/80 text-slate-300 border border-slate-700/60">
                  {subject.category}
                </span>
              )}
            </div>

            <h3 className="font-bold text-base text-white truncate" title={subject.name}>
              {subject.name}
            </h3>
          </div>

          {/* Options Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
              aria-label={`Course options for ${subject.name}`}
              aria-expanded={showMenu}
              aria-haspopup="menu"
            >
              <MoreVertical className="w-4 h-4" aria-hidden="true" />
            </button>

            {showMenu && (
              <div 
                className="absolute right-0 mt-1 w-40 rounded-2xl bg-[#0f1124] border border-indigo-500/40 shadow-2xl py-1.5 z-20 text-xs backdrop-blur-xl"
                onMouseLeave={() => setShowMenu(false)}
              >
                <button
                  onClick={() => { setShowMenu(false); onOpenWhatIfForSubject(subject); }}
                  className="w-full px-3.5 py-2 text-left flex items-center gap-2 text-slate-200 hover:bg-indigo-950/60"
                >
                  <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                  What-If Sim
                </button>
                <button
                  onClick={() => { setShowMenu(false); onEdit(subject); }}
                  className="w-full px-3.5 py-2 text-left flex items-center gap-2 text-slate-200 hover:bg-indigo-950/60"
                >
                  <Edit3 className="w-3.5 h-3.5 text-indigo-400" />
                  Edit Course
                </button>
                <button
                  onClick={() => { setShowMenu(false); onDelete(subject.id); }}
                  className="w-full px-3.5 py-2 text-left flex items-center gap-2 text-rose-400 hover:bg-rose-950/40"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Attendance Stats & Progress Bar */}
        <div className="mt-4">
          <div className="flex items-baseline justify-between mb-2">
            <div className="flex items-baseline gap-2">
              <span className={`text-2xl font-black tracking-tight ${
                isShortage 
                  ? 'text-rose-400' 
                  : isWarning 
                    ? 'text-amber-400' 
                    : 'text-cyan-400'
              }`}>
                {metrics.formattedPercentage}%
              </span>
              <span className="text-xs text-slate-400 font-medium">
                ({subject.attended}/{subject.total} held)
              </span>
            </div>

            {/* Status Badge */}
            <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
              isShortage
                ? 'bg-rose-950/80 text-rose-300 border-rose-500/50 shadow-[0_0_10px_rgba(244,63,94,0.3)]'
                : isWarning
                  ? 'bg-amber-950/80 text-amber-300 border-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.3)]'
                  : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
            }`}>
              {isShortage ? (
                <>
                  <AlertTriangle className="w-3 h-3 text-rose-400" /> Shortage
                </>
              ) : isWarning ? (
                <>
                  <AlertTriangle className="w-3 h-3 text-amber-400" /> Low Margin
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Safe
                </>
              )}
            </span>
          </div>

          {/* Progress Bar with Glowing Fill */}
          <div
            role="progressbar"
            aria-valuenow={Math.round(metrics.percentage)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${subject.name} attendance: ${metrics.formattedPercentage}%`}
            className="relative w-full bg-slate-800/80 rounded-full h-2.5 overflow-hidden border border-slate-700/50"
          >
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isShortage
                  ? 'bg-gradient-to-r from-rose-600 to-rose-400 shadow-[0_0_10px_#f43f5e]'
                  : isWarning
                    ? 'bg-gradient-to-r from-amber-600 to-amber-400 shadow-[0_0_10px_#f59e0b]'
                    : 'bg-gradient-to-r from-cyan-500 to-emerald-400 shadow-[0_0_10px_#06b6d4]'
              }`}
              style={{ width: `${Math.min(100, metrics.percentage)}%` }}
            />
          </div>
          
          <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1.5">
            <span>0%</span>
            <span className="font-semibold text-indigo-300">
              Cutoff: {effectiveTarget}%
              {subject.target && Number(subject.target) !== Number(targetPercentage) ? ' (Custom)' : ''}
            </span>
            <span>100%</span>
          </div>
        </div>

        {/* Shortage Advice Box */}
        <div className={`mt-4 rounded-2xl p-3 text-xs leading-relaxed border ${
          isShortage
            ? 'bg-rose-950/40 border-rose-500/30 text-rose-200'
            : isWarning
              ? 'bg-amber-950/40 border-amber-500/30 text-amber-200'
              : 'bg-indigo-950/30 border-indigo-500/20 text-slate-200'
        }`}>
          {isShortage ? (
            <div className="flex items-start gap-2">
              <span className="text-rose-400 font-bold mt-0.5">⚠️</span>
              <div>
                Attend the next <strong className="font-bold underline text-white">{metrics.classesToAttend} {metrics.classesToAttend === 1 ? 'class' : 'classes'}</strong> consecutively to reach {effectiveTarget}%.
              </div>
            </div>
          ) : metrics.classesCanBunk > 0 ? (
            <div className="flex items-start gap-2">
              <Coffee className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
              <div>
                You can safely miss <strong className="font-bold text-cyan-300">{metrics.classesCanBunk} {metrics.classesCanBunk === 1 ? 'class' : 'classes'}</strong> and stay above {effectiveTarget}%.
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 mt-0.5 flex-shrink-0" />
              <div>
                <strong>0 safe bunks left!</strong> Don't miss the next class or you will slip into shortage.
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Action Footer */}
      <div className="p-3 bg-[#0a0c1a]/80 border-t border-indigo-500/20 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1">
          <button
            type="button"
            onClick={handleMarkPresent}
            className="flex-1 min-h-[40px] py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-[0_0_12px_rgba(16,185,129,0.3)] transition-all hover:scale-[1.02] active:scale-[0.98]"
            title="Attended class (+1 Present, +1 Total)"
            aria-label={`Mark ${subject.name} present`}
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Present</span>
          </button>

          <button
            type="button"
            onClick={() => onMarkAbsent(subject.id)}
            className="flex-1 min-h-[40px] py-2 px-3 rounded-xl bg-rose-950/60 border border-rose-500/40 hover:bg-rose-900/60 text-rose-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
            title="Missed class (+0 Present, +1 Total)"
            aria-label={`Mark ${subject.name} absent`}
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Absent</span>
          </button>
        </div>

        {subject.history && subject.history.length > 0 && (
          <button
            type="button"
            onClick={() => onUndo(subject.id)}
            className="min-h-[40px] min-w-[40px] p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center justify-center"
            title="Undo last attendance log"
            aria-label={`Undo last attendance entry for ${subject.name}`}
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

    </div>
  );
}
