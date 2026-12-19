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
  School,
  Zap,
  Palette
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
  setActiveTab,
  designTheme = 'modern',
  onToggleDesign
}) {
  const isModern = designTheme === 'modern';

  return (
    <header className={`sticky top-0 z-30 border-b backdrop-blur-xl transition-all shadow-[0_4px_30px_rgba(0,0,0,0.5)] ${
      isModern 
        ? 'border-slate-800 bg-[#080d1a]/90' 
        : 'border-indigo-500/20 bg-[#080915]/85'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          
          {/* Logo & Brand */}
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
                    {isModern ? 'AstroRoll Studio' : 'AstroRoll'}
                    {isModern ? (
                      <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-500/40">
                        PRO
                      </span>
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    )}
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
                <p className="text-[10px] text-slate-400 font-medium hidden sm:block">
                  {isModern ? 'Modern Attendance Suite' : 'Galaxy Attendance Suite'} • {portalRole === 'teacher' ? 'Faculty Command' : 'Student Hub'}
                </p>
              </div>
            </button>
          </div>

          {/* Central Controls: Role Switcher & Design Switcher */}
          <div className="flex items-center gap-2">
            
            {/* Student / Teacher Role Switcher */}
            <div className={`flex items-center p-1 rounded-2xl border ${
              isModern ? 'bg-[#0f172a] border-slate-700/60' : 'bg-[#0f1124] border-indigo-500/30'
            } shadow-[0_0_15px_rgba(0,0,0,0.2)]`}>
              <button
                onClick={() => setPortalRole('student')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                  portalRole === 'student'
                    ? (isModern 
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_0_12px_rgba(59,130,246,0.4)]'
                        : 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-[0_0_12px_rgba(6,182,212,0.4)]')
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>👨‍🎓</span>
                <span className="hidden sm:inline">Student</span>
              </button>
              <button
                onClick={() => setPortalRole('teacher')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                  portalRole === 'teacher'
                    ? (isModern
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.4)]'
                        : 'bg-gradient-to-r from-purple-600 to-rose-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.4)]')
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>👨‍🏫</span>
                <span className="hidden sm:inline">Teacher</span>
              </button>
            </div>

            {/* Design Switcher: Galaxy (Old) vs Modern (New) */}
            {onToggleDesign && (
              <div className={`hidden md:flex items-center p-1 rounded-2xl border ${
                isModern ? 'bg-[#0f172a] border-slate-700/60' : 'bg-[#0f1124] border-indigo-500/30'
              } shadow-[0_0_15px_rgba(0,0,0,0.2)]`}>
                <button
                  onClick={() => onToggleDesign('galaxy')}
                  className={`flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-xl transition-all ${
                    !isModern
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_10px_rgba(168,85,247,0.4)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title="Switch to Old Design: Galaxy Edition"
                >
                  <span>🌌</span>
                  <span>Galaxy (Old)</span>
                </button>
                <button
                  onClick={() => onToggleDesign('modern')}
                  className={`flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-xl transition-all ${
                    isModern
                      ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 text-white shadow-[0_0_10px_rgba(59,130,246,0.4)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title="Switch to New Design: Modern Studio"
                >
                  <span>⚡</span>
                  <span>Modern (New)</span>
                </button>
              </div>
            )}

          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
            {/* Quick Mobile Design Toggle Button */}
            {onToggleDesign && (
              <button
                onClick={() => onToggleDesign(isModern ? 'galaxy' : 'modern')}
                className="md:hidden p-2 rounded-xl border border-slate-700/70 bg-slate-900/80 text-cyan-300"
                title={`Switch Design to ${isModern ? 'Galaxy (Old)' : 'Modern (New)'}`}
              >
                <Palette className="w-4 h-4" />
              </button>
            )}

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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-indigo-500/30 text-indigo-300 transition-colors relative"
                  title="Check Official Faculty Notifications & Decision Letters"
                >
                  <Mail className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="hidden md:inline">Inbox</span>
                  {unreadEmailCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-black flex items-center justify-center animate-pulse">
                      {unreadEmailCount}
                    </span>
                  )}
                </button>

                {/* What-If Calculator Button */}
                <button
                  onClick={onOpenWhatIf}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-indigo-500/30 text-slate-200 transition-colors"
                  title="Simulate future attendance and absences"
                >
                  <Calculator className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="hidden md:inline">What-If Tool</span>
                </button>

                {/* Add Subject Button */}
                <button
                  onClick={onOpenAddModal}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all hover:scale-105"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Add Subject</span>
                  <span className="sm:hidden">Add</span>
                </button>
              </>
            )}

            {/* Settings Button */}
            <button
              onClick={onOpenSettings}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-indigo-500/30 text-slate-300 hover:text-white transition-colors"
              title="Settings, Security & Theme"
            >
              <Settings className="w-4 h-4" />
            </button>

          </div>

        </div>
      </div>
    </header>
  );
}
