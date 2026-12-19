import React, { useState, useEffect, useRef } from 'react';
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
  Palette,
  Check,
  User
} from 'lucide-react';

import { ALL_SEMESTERS } from '../utils/vtuPresets';
import { THEME_OPTIONS, FONT_SCALE_OPTIONS } from '../utils/themes';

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
  onOpenProfile,
  unreadEmailCount = 0,
  activeTab,
  setActiveTab,
  designTheme = 'cosmic-pop',
  onToggleDesign,
  fontScale = 'md',
  onChangeFontScale
}) {
  const isSupernova = designTheme === 'supernova';
  const isCosmicPop = designTheme === 'cosmic-pop';
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef(null);

  useEffect(() => {
    if (!themeMenuOpen) return undefined;
    const handleOutside = (e) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target)) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [themeMenuOpen]);

  return (
    <header className={`sticky top-0 z-30 border-b backdrop-blur-xl transition-all shadow-[0_4px_30px_rgba(0,0,0,0.5)] ${
      isSupernova
        ? 'border-b-2 border-[#3b0764] bg-white/95 shadow-[0_4px_0px_#a855f7]'
        : isCosmicPop
          ? 'border-b-2 border-cyan-400 bg-[#090b1a]'
          : 'border-indigo-500/20 bg-[#080915]/85'
    }`}>
      <nav aria-label="Main Navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                    AstroRoll
                    {isSupernova ? (
                      <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-pink-500 text-white border border-[#3b0764]">
                        PASTEL
                      </span>
                    ) : isCosmicPop ? (
                      <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-cyan-400 text-[#090b1a] border border-purple-500">
                        POP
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
                  {isSupernova ? 'Supernova Pastel' : isCosmicPop ? 'Cosmic Pop Neo-Galaxy' : 'Galaxy Attendance Suite'} • {portalRole === 'teacher' ? 'Faculty Command' : 'Student Hub'}
                </p>
              </div>
            </button>
          </div>

          {/* Central Controls: Role Switcher & Design Switcher */}
          <div className="flex items-center gap-2">
            
            {/* Student / Teacher Role Switcher */}
            <div role="group" aria-label="Portal Role Switcher" className={`flex items-center p-1 rounded-2xl border ${
              isSupernova
                ? 'bg-[#fae8ff] border-2 border-[#3b0764]'
                : isCosmicPop
                  ? 'bg-[#121633] border-2 border-cyan-400'
                  : 'bg-[#0f1124] border-indigo-500/30'
            } shadow-[0_0_15px_rgba(0,0,0,0.2)]`}>
              <button
                type="button"
                aria-pressed={portalRole === 'student'}
                onClick={() => setPortalRole('student')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                  portalRole === 'student'
                    ? (isSupernova
                        ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white'
                        : isCosmicPop
                          ? 'bg-cyan-400 text-[#090b1a]'
                          : 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-[0_0_12px_rgba(6,182,212,0.4)]')
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span aria-hidden="true">👨‍🎓</span>
                <span className="hidden sm:inline">Student</span>
              </button>
              <button
                type="button"
                aria-pressed={portalRole === 'teacher'}
                onClick={() => setPortalRole('teacher')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                  portalRole === 'teacher'
                    ? (isSupernova
                        ? 'bg-gradient-to-r from-pink-600 to-purple-700 text-white'
                        : isCosmicPop
                          ? 'bg-purple-500 text-white'
                          : 'bg-gradient-to-r from-purple-600 to-rose-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.4)]')
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span aria-hidden="true">👨‍🏫</span>
                <span className="hidden sm:inline">Teacher</span>
              </button>
            </div>

            {/* Design Switcher: Galaxy vs Cosmic Pop vs Supernova Pastel */}
            {onToggleDesign && (
              <div className={`hidden lg:flex items-center p-1 rounded-2xl border ${
                isSupernova
                  ? 'bg-[#fae8ff] border-2 border-[#3b0764] shadow-[3px_3px_0px_#a855f7]'
                  : isCosmicPop
                    ? 'bg-[#121633] border-2 border-cyan-400 shadow-[3px_3px_0px_#a855f7]'
                    : 'bg-[#0f1124] border-indigo-500/30 shadow-[0_0_15px_rgba(0,0,0,0.2)]'
              }`}>
                {THEME_OPTIONS.map((opt) => {
                  const isActive = designTheme === opt.id;
                  const inactiveClass = isSupernova
                    ? 'text-[#6b21a8] hover:text-[#3b0764] hover:bg-pink-100 font-bold'
                    : `text-slate-400 ${opt.hoverClass} font-bold`;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onToggleDesign(opt.id)}
                      className={`flex items-center gap-1 px-2.5 py-1 text-[11px] rounded-xl transition-all ${
                        isActive ? opt.activeClass : inactiveClass
                      }`}
                      title={opt.title}
                    >
                      <span>{opt.emoji}</span>
                      <span>{opt.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            )}

          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
            {/* Compact Theme Selector Popover (visible below lg) */}
            {onToggleDesign && (
              <div className="relative lg:hidden" ref={themeMenuRef}>
                <button
                  type="button"
                  onClick={() => setThemeMenuOpen((prev) => !prev)}
                  className={`px-2.5 py-1.5 rounded-xl border flex items-center gap-1.5 text-xs font-bold transition-colors ${
                    isSupernova
                      ? 'border-2 border-[#3b0764] bg-[#fae8ff] text-[#3b0764]'
                      : isCosmicPop
                        ? 'border-2 border-cyan-400 bg-[#121633] text-cyan-300'
                        : 'border-slate-700/70 bg-slate-900/80 text-cyan-300'
                  }`}
                  title="Choose Visual Theme (Galaxy, Cosmic Pop, Supernova)"
                  aria-expanded={themeMenuOpen}
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Theme</span>
                </button>
                {themeMenuOpen && (
                  <div className={`absolute right-0 mt-2 w-52 p-1.5 rounded-2xl border shadow-2xl z-50 space-y-1 ${
                    isSupernova
                      ? 'bg-white border-2 border-[#3b0764] shadow-[4px_4px_0px_#a855f7]'
                      : isCosmicPop
                        ? 'bg-[#121633] border-2 border-cyan-400 shadow-[4px_4px_0px_#a855f7]'
                        : 'bg-[#0e1024] border-indigo-500/40'
                  }`}>
                    <div className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${
                      isSupernova ? 'text-[#6b21a8]' : 'text-slate-400'
                    }`}>
                      Select Theme
                    </div>
                    {THEME_OPTIONS.map((opt) => {
                      const isActive = designTheme === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            onToggleDesign(opt.id);
                            setThemeMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 text-xs rounded-xl transition-all ${
                            isActive
                              ? opt.activeClass
                              : isSupernova
                                ? 'text-[#3b0764] hover:bg-pink-100 font-bold'
                                : 'text-slate-300 hover:bg-slate-800 hover:text-white font-bold'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span>{opt.emoji}</span>
                            <span>{opt.label}</span>
                          </span>
                          {isActive && <Check className="w-3.5 h-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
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

            {/* Profile Button */}
            {onOpenProfile && (
              <button
                type="button"
                onClick={onOpenProfile}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-indigo-500/30 text-cyan-300 hover:text-white transition-colors"
                title={portalRole === 'teacher' ? 'View Teacher / Faculty Profile' : 'View Student Profile'}
              >
                <User className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Profile</span>
              </button>
            )}

            {/* Text Size Accessibility Bar (lg+) */}
            {onChangeFontScale && (
              <div role="group" aria-label="Text Size Controls" className={`hidden xl:flex items-center p-1 rounded-2xl border ${
                isSupernova
                  ? 'bg-[#fae8ff] border-2 border-[#3b0764]'
                  : isCosmicPop
                    ? 'bg-[#121633] border-2 border-cyan-400'
                    : 'bg-[#0f1124] border-indigo-500/30'
              }`}>
                {FONT_SCALE_OPTIONS.map((opt) => {
                  const isActive = fontScale === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChangeFontScale(opt.id)}
                      aria-label={opt.ariaLabel}
                      aria-pressed={isActive}
                      title={opt.title}
                      className={`px-2 py-1 text-[11px] rounded-xl font-black transition-all ${
                        isActive
                          ? (isSupernova ? 'bg-pink-500 text-white' : 'bg-cyan-400 text-[#090b1a]')
                          : (isSupernova ? 'text-[#3b0764] hover:bg-pink-100' : 'text-slate-300 hover:text-white')
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Settings Button */}
            <button
              type="button"
              onClick={onOpenSettings}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-indigo-500/30 text-slate-300 hover:text-white transition-colors"
              title="Settings, Security & Theme"
              aria-label="Open Settings, Security, and Theme"
            >
              <Settings className="w-4 h-4" aria-hidden="true" />
            </button>

          </div>

        </div>
      </nav>
    </header>
  );
}
