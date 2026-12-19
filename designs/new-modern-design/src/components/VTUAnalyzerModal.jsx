import React, { useState } from 'react';
import { 
  X, 
  GraduationCap, 
  BookOpen, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  Sparkles, 
  Download, 
  Layers, 
  Award,
  ChevronRight,
  School
} from 'lucide-react';
import { VTU_ATTENDANCE_REGULATION, VTU_IT_ISE_SCHEMES } from '../utils/vtuPresets';
import confetti from 'canvas-confetti';

export default function VTUAnalyzerModal({ 
  isOpen, 
  onClose, 
  onLoadVTUSemester, 
  onSetTargetPercentage 
}) {
  const [selectedSem, setSelectedSem] = useState('4th Sem (VTU IT/ISE)');
  const [loadedMsg, setLoadedMsg] = useState(false);

  if (!isOpen) return null;

  const currentSubjects = VTU_IT_ISE_SCHEMES[selectedSem] || [];

  const handleApplySemester = () => {
    // Generate subjects format
    const formatted = currentSubjects.map((s, idx) => ({
      id: `vtu-sub-${Date.now()}-${idx}`,
      name: s.name,
      code: s.code,
      category: s.category,
      attended: s.attended,
      total: s.total,
      color: s.color,
      notes: `Official VTU IT/ISE Syllabus course (${s.code})`,
      history: []
    }));

    // Apply VTU subjects and automatically set target criteria to 85% as mandated by VTU
    onLoadVTUSemester(formatted, selectedSem);
    onSetTargetPercentage(85);

    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    } catch (e) {}

    setLoadedMsg(true);
    setTimeout(() => {
      setLoadedMsg(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="galaxy-card rounded-3xl border border-indigo-500/40 shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden transition-all text-white">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-indigo-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-600 to-indigo-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(245,158,11,0.5)]">
              <School className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-white">
                  VTU IT / ISE Curriculum & Shortage Analyzer
                </h2>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-500/40">
                  VTU 2021/2022 Scheme
                </span>
              </div>
              <p className="text-xs text-indigo-300">
                Visvesvaraya Technological University • Information Science & Engineering (ISE/IT)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {loadedMsg && (
            <div className="p-4 rounded-2xl bg-emerald-950/80 text-emerald-200 border border-emerald-500/50 flex items-center gap-2 font-bold text-xs shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>✓ Successfully loaded {selectedSem} VTU courses and set criteria to VTU's 85% rule!</span>
            </div>
          )}

          {/* 1. Official VTU Attendance Regulations Card */}
          <div className="p-5 rounded-3xl bg-gradient-to-r from-amber-950/50 via-purple-950/40 to-slate-900 border border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.15)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                <span>Official VTU Attendance & Shortage Statutes</span>
              </span>
              <span className="text-[11px] font-bold text-slate-300">
                Clause 18.0 / VTU Academic Regulations
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="p-3 rounded-2xl bg-[#090b1c]/80 border border-emerald-500/30 text-center">
                <span className="text-[10px] font-bold text-emerald-300 uppercase block">Standard Requirement</span>
                <span className="text-2xl font-black text-emerald-400">85%</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Mandatory per course</span>
              </div>

              <div className="p-3 rounded-2xl bg-[#090b1c]/80 border border-amber-500/30 text-center">
                <span className="text-[10px] font-bold text-amber-300 uppercase block">Condonation Window</span>
                <span className="text-2xl font-black text-amber-400">75% - 84.9%</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Medical / Event Leave pass</span>
              </div>

              <div className="p-3 rounded-2xl bg-[#090b1c]/80 border border-rose-500/30 text-center">
                <span className="text-[10px] font-bold text-rose-300 uppercase block">Strict Detention (NSAR)</span>
                <span className="text-2xl font-black text-rose-400">&lt; 75%</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Barred from exam (No waiver)</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed pt-1">
              Under VTU rules, students with attendance between <strong>75% and 84.9%</strong> require a signed Principal recommendation and medical certificate/duty pass. Anyone with <strong>&lt;75%</strong> is declared <strong>NSAR (Not Satisfied Attendance Requirement)</strong> and must re-register for the course.
            </p>
          </div>

          {/* 2. Semester Selector for IT / ISE */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>Select VTU IT / ISE Semester</span>
              </label>

              <button
                type="button"
                onClick={handleApplySemester}
                className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center gap-1.5 transition-all hover:scale-105"
              >
                <Download className="w-3.5 h-3.5" />
                <span>1-Click Load into App (Sets 85% Target)</span>
              </button>
            </div>

            {/* Semester Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {Object.keys(VTU_IT_ISE_SCHEMES).map(semKey => (
                <button
                  key={semKey}
                  type="button"
                  onClick={() => setSelectedSem(semKey)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
                    selectedSem === semKey
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]'
                      : 'galaxy-card text-slate-300 hover:text-white'
                  }`}
                >
                  {semKey}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Subjects Breakdown Table for Selected Semester */}
          <div className="galaxy-card rounded-2xl overflow-hidden border border-indigo-500/30">
            <div className="p-4 bg-indigo-950/40 border-b border-indigo-500/20 flex items-center justify-between">
              <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                <span>{selectedSem} Course Roster</span>
                <span className="text-cyan-300 text-[11px] font-normal font-mono">({currentSubjects.length} Courses)</span>
              </h4>
              <span className="text-[11px] text-slate-400">VTU Prescribed Syllabus</span>
            </div>

            <div className="divide-y divide-indigo-500/10 text-xs">
              {currentSubjects.map((sub, idx) => {
                const pct = ((sub.attended / sub.total) * 100).toFixed(1);
                const isShortage = Number(pct) < 85;
                const isCritical = Number(pct) < 75;

                return (
                  <div key={idx} className="p-3.5 flex items-center justify-between gap-3 hover:bg-indigo-950/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-950 text-cyan-300 border border-indigo-500/30 min-w-[76px] text-center">
                        {sub.code}
                      </span>
                      <div>
                        <div className="font-bold text-white text-xs sm:text-sm">
                          {sub.name}
                        </div>
                        <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                          <span className="text-indigo-300">{sub.category}</span>
                          <span>•</span>
                          <span>Sample: {sub.attended}/{sub.total} held</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <span className={`font-black text-sm block ${
                        isCritical 
                          ? 'text-rose-400' 
                          : isShortage 
                            ? 'text-amber-400' 
                            : 'text-emerald-400'
                      }`}>
                        {pct}%
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {isCritical ? 'NSAR Detained (<75%)' : isShortage ? 'Condonation (75-84%)' : 'VTU Safe (≥85%)'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-indigo-950/40 border-t border-indigo-500/20 flex items-center justify-between">
          <span className="text-xs text-indigo-300">
            VTU Belagavi Information Technology & ISE Affiliated Scheme
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleApplySemester}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Load Selected Scheme</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
