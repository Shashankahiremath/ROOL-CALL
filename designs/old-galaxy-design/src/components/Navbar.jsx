import React from 'react';
import AstroRollIcon from './AstroRollIcon';
import { 
  GraduationCap, 
  Settings, 
  Calculator, 
  PlusCircle,
  FileText,
  Mail,
  Sparkles,
  Compass,
  School
} from 'lucide-react';

export default function Navbar({ 
  portalRole,
  setPortalRole,
  onResetToSelection,
  overallPercentage,
  isShortage,
  onOpenSettings, 
  onOpenWhatIf, 
  onOpenAddModal,
  onOpenEnrollmentModal,
  onOpenInboxModal,
  onOpenVTUModal,
  unreadEmailCount = 0,
  activeTab,
  setActiveTab
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-indigo-500/20 bg-[#080915]/85 backdrop-blur-xl transition-colors shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          
          {/* Logo & Brand with Galaxy Aura */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button 
              onClick={onResetToSelection}
              className="flex items-center gap-3 text-left group"
              title="Return to Portal Selection Screen"
            >
              <AstroRollIcon size={42} className="group-hover:scale-110 transition-transform" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg text-white tracking-tight flex items-center gap-1.5">
                    AstroRoll
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  </span>
                  {portalRole === 'student' && (
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                      isShortage 
                        ? 'bg-rose-950/80 border-rose-500/60 text-rose-300 shadow-[0_0_10px_rgba(244,63,94,0.3)]' 
                        : 'bg-emerald-950/80 border-emerald-500/60 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                    }`}>
                      {overallPercentage}%
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-indigo-300/80 font-medium hidden sm:block">
                  Galaxy Attendance Suite • {portalRole === 'teacher' ? 'Faculty Command' : 'Student Hub'}
                </p>
              </div>
            </button>
          </div>

          {/* Central Role Switcher Pill */}
          <div className="flex items-center bg-[#0f1124] p-1 rounded-2xl border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.15)]">
            <button
              onClick={() => setPortalRole('student')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                portalRole === 'student'
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>👨‍🎓</span>
              <span>Student</span>
            </button>
            <button
              onClick={() => setPortalRole('teacher')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                portalRole === 'teacher'
                  ? 'bg-gradient-to-r from-purple-600 to-rose-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.4)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>👨‍🏫</span>
              <span>Teacher</span>
            </button>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {/* VTU Subject Analyzer Button */}
            <button
              onClick={onOpenVTUModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-amber-950/80 hover:bg-amber-900 border border-amber-500/40 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.25)] transition-all hover:scale-105"
              title="Analyze VTU IT/ISE Curriculum & Rules"
            >
              <School className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">VTU IT Scheme</span>
              <span className="sm:hidden">VTU</span>
            </button>

            {portalRole === 'student' && (
              <>
                {/* Enrollment & Upload Document Button */}
                <button
                  onClick={onOpenEnrollmentModal}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-indigo-950/80 hover:bg-indigo-900 border border-cyan-500/40 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.25)] transition-all hover:scale-105"
                  title="Enroll for Sem/Year & Upload Medical or Leave Certificate"
                >
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="hidden md:inline">Enroll & Doc</span>
                  <span className="md:hidden">Enroll</span>
                </button>

                {/* Student Email Inbox Button */}
                <button
                  onClick={onOpenInboxModal}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-500/40 text-purple-300 transition-colors relative"
                  title="View Faculty Acceptance / Rejection Emails"
                >
                  <Mail className="w-3.5 h-3.5 text-purple-400" />
                  <span className="hidden sm:inline">Emails</span>
                  {unreadEmailCount > 0 && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  )}
                </button>

                {/* What-If Calculator */}
                <button
                  onClick={onOpenWhatIf}
                  className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-indigo-950/70 hover:bg-indigo-900/80 text-indigo-200 border border-indigo-500/30 transition-all hover:scale-105"
                  title="Test hypothetical absences and attendance"
                >
                  <Calculator className="w-3.5 h-3.5 text-cyan-400" />
                  What-If
                </button>

                {/* Add Subject Button */}
                <button
                  onClick={onOpenAddModal}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Add Course</span>
                </button>
              </>
            )}

            {/* Change Portal Button */}
            <button
              onClick={onResetToSelection}
              className="p-2 rounded-xl text-slate-400 hover:text-cyan-300 hover:bg-slate-800/60 border border-transparent hover:border-cyan-500/30 transition-colors"
              title="Return to Portal Selection Screen"
            >
              <Compass className="w-4 h-4" />
            </button>

            {/* Settings */}
            <button
              onClick={onOpenSettings}
              className="p-2 rounded-xl text-slate-400 hover:text-purple-300 hover:bg-slate-800/60 border border-transparent hover:border-purple-500/30 transition-colors"
              aria-label="Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
