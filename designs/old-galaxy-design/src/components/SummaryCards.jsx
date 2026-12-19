import React from 'react';
import { 
  BarChart3, 
  CheckCircle2, 
  AlertTriangle, 
  Coffee, 
  Target,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';

export default function SummaryCards({ 
  overallMetrics, 
  totalAttended, 
  totalClasses, 
  targetPercentage,
  totalSafeBunks,
  shortageCount,
  subjectCount,
  filterShortageOnly,
  setFilterShortageOnly
}) {
  const isShortage = overallMetrics.isShortage;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      
      {/* 1. Overall Percentage Card */}
      <div className="p-5 rounded-3xl galaxy-card relative overflow-hidden transition-all duration-300 hover:scale-[1.02]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
            Overall Attendance
          </span>
          <div className={`p-2 rounded-xl ${
            isShortage 
              ? 'bg-rose-950/80 text-rose-400 border border-rose-500/40 shadow-[0_0_10px_rgba(244,63,94,0.3)]' 
              : 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
          }`}>
            <Target className="w-4 h-4" />
          </div>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className={`text-3xl font-black tracking-tight ${
            isShortage 
              ? 'text-rose-400' 
              : 'text-white'
          }`}>
            {overallMetrics.formattedPercentage}%
          </span>
          <span className="text-xs text-slate-400">
            / {targetPercentage}% min
          </span>
        </div>

        {/* Progress bar */}
        <div className="mt-3 w-full bg-slate-800/80 rounded-full h-2 overflow-hidden border border-slate-700/50">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${
              isShortage 
                ? 'bg-gradient-to-r from-rose-600 to-rose-400 shadow-[0_0_8px_#f43f5e]' 
                : overallMetrics.percentage < targetPercentage + 5 
                  ? 'bg-gradient-to-r from-amber-600 to-amber-400 shadow-[0_0_8px_#f59e0b]' 
                  : 'bg-gradient-to-r from-cyan-500 to-emerald-400 shadow-[0_0_8px_#06b6d4]'
            }`}
            style={{ width: `${Math.min(100, overallMetrics.percentage)}%` }}
          />
        </div>

        <div className="mt-2 text-[11px] text-slate-400 flex items-center justify-between">
          <span className="text-emerald-400 font-semibold">{totalAttended} attended</span>
          <span className="text-rose-400">{totalClasses - totalAttended} missed</span>
        </div>
      </div>

      {/* 2. Total Conducted Classes */}
      <div className="p-5 rounded-3xl galaxy-card relative overflow-hidden transition-all duration-300 hover:scale-[1.02]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
            Total Classes
          </span>
          <div className="p-2 rounded-xl bg-indigo-950/80 text-cyan-400 border border-indigo-500/40 shadow-[0_0_10px_rgba(6,182,212,0.3)]">
            <BarChart3 className="w-4 h-4" />
          </div>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-black tracking-tight text-white">
            {totalClasses}
          </span>
          <span className="text-xs text-slate-400">
            across {subjectCount} subjects
          </span>
        </div>

        <div className="mt-3 text-xs text-slate-300">
          <span className="font-bold text-cyan-400">{totalAttended}</span> sessions logged in your semester.
        </div>
      </div>

      {/* 3. Safe Bunks Available */}
      <div className="p-5 rounded-3xl galaxy-card relative overflow-hidden transition-all duration-300 hover:scale-[1.02]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
            Safe Bunks Available
          </span>
          <div className="p-2 rounded-xl bg-purple-950/80 text-purple-300 border border-purple-500/40 shadow-[0_0_10px_rgba(168,85,247,0.3)]">
            <Coffee className="w-4 h-4" />
          </div>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-black tracking-tight text-purple-300">
            {totalSafeBunks}
          </span>
          <span className="text-xs text-slate-400">
            total safe slots
          </span>
        </div>

        <div className="mt-3 text-xs text-slate-300">
          Combined cushion before dropping below {targetPercentage}% requirement.
        </div>
      </div>

      {/* 4. Shortage Risk Filter Card */}
      <div 
        onClick={() => setFilterShortageOnly(!filterShortageOnly)}
        className={`p-5 rounded-3xl border shadow-sm relative overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
          filterShortageOnly
            ? 'bg-rose-950/60 border-rose-500 ring-2 ring-rose-500/50 shadow-[0_0_20px_rgba(244,63,94,0.4)]'
            : shortageCount > 0
              ? 'galaxy-card border-rose-500/40 hover:border-rose-400'
              : 'galaxy-card border-emerald-500/30'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
            Shortage Risk
          </span>
          <div className={`p-2 rounded-xl ${
            shortageCount > 0 
              ? 'bg-rose-950/80 text-rose-400 border border-rose-500/40 shadow-[0_0_10px_rgba(244,63,94,0.3)]' 
              : 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
          }`}>
            {shortageCount > 0 ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
          </div>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className={`text-3xl font-black tracking-tight ${
            shortageCount > 0 ? 'text-rose-400' : 'text-emerald-400'
          }`}>
            {shortageCount}
          </span>
          <span className="text-xs text-slate-400">
            {shortageCount === 1 ? 'subject' : 'subjects'} at risk
          </span>
        </div>

        <div className="mt-3 text-xs flex items-center justify-between text-slate-300">
          <span className={`font-semibold ${filterShortageOnly ? 'text-rose-400 underline' : 'text-slate-400'}`}>
            {filterShortageOnly ? '✓ Filter active' : 'Click to filter shortages'}
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 opacity-60 text-indigo-400" />
        </div>
      </div>

    </div>
  );
}
