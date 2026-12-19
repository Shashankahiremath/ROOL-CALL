import React from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react';
import { calculateAttendance, getSubjectTarget } from '../utils/calculator';

export default function ShortageAlertBanner({ 
  subjects, 
  targetPercentage, 
  overallMetrics,
  onOpenWhatIf
}) {
  const shortageSubjects = subjects.filter(s => {
    const m = calculateAttendance(s.attended, s.total, getSubjectTarget(s, targetPercentage));
    return m.status === 'shortage';
  });

  const warningSubjects = subjects.filter(s => {
    const m = calculateAttendance(s.attended, s.total, getSubjectTarget(s, targetPercentage));
    return m.status === 'warning';
  });

  if (shortageSubjects.length > 0) {
    return (
      <div className="mb-6 rounded-3xl bg-gradient-to-r from-rose-950/70 via-purple-950/50 to-slate-900/80 border border-rose-500/40 p-5 shadow-[0_0_25px_rgba(244,63,94,0.25)] backdrop-blur-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-600 text-white shadow-[0_0_15px_rgba(244,63,94,0.5)] flex-shrink-0 mt-0.5 sm:mt-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-rose-200 text-base flex items-center gap-2">
                  <span>Shortage Warning: {shortageSubjects.length} {shortageSubjects.length === 1 ? 'Subject is' : 'Subjects are'} Below {targetPercentage}%</span>
                </h3>
                <span className="animate-pulse flex h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]"></span>
              </div>
              <p className="text-xs sm:text-sm text-rose-300/90 mt-1">
                You are at risk of exam detention in: {' '}
                <strong className="font-bold text-white underline decoration-rose-500">
                  {shortageSubjects.map(s => s.name).join(', ')}
                </strong>
                . Complete all upcoming lectures to restore eligibility!
              </p>
            </div>
          </div>

          <button
            onClick={onOpenWhatIf}
            className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 text-white font-bold text-xs shadow-[0_0_15px_rgba(244,63,94,0.4)] transition-all hover:scale-105"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Simulate Recovery
          </button>
        </div>
      </div>
    );
  }

  if (warningSubjects.length > 0) {
    return (
      <div className="mb-6 rounded-3xl bg-gradient-to-r from-amber-950/60 via-purple-950/40 to-slate-900/80 border border-amber-500/40 p-5 shadow-[0_0_20px_rgba(245,158,11,0.2)] backdrop-blur-xl">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white shadow-[0_0_15px_rgba(245,158,11,0.4)] flex-shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-amber-200 text-base">
              Borderline Warning: {warningSubjects.length} {warningSubjects.length === 1 ? 'Subject has' : 'Subjects have'} Low Margin
            </h3>
            <p className="text-xs sm:text-sm text-amber-300/90 mt-0.5">
              <strong className="font-bold text-white">{warningSubjects.map(s => s.name).join(', ')}</strong> is close to {targetPercentage}%. Missing even a single lecture could trigger a shortage!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6 rounded-3xl bg-gradient-to-r from-emerald-950/60 via-indigo-950/50 to-slate-900/80 border border-emerald-500/30 p-5 shadow-[0_0_25px_rgba(16,185,129,0.2)] backdrop-blur-xl">
      <div className="flex items-start sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)] flex-shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-emerald-200 text-base">
                All Constellations Aligned! You are Safe Across All Subjects
              </h3>
              <Sparkles className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-xs sm:text-sm text-emerald-300/90 mt-0.5">
              Overall attendance is at <strong className="text-white">{overallMetrics.formattedPercentage}%</strong>. Keep up your orbit to maintain semester exam eligibility!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
