import React from 'react';
import AstroRollIcon from './AstroRollIcon';
import { 
  GraduationCap, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Orbit,
  Star,
  Zap,
  Lock,
  School,
  Edit3,
  Palette
} from 'lucide-react';
import { ALL_SEMESTERS } from '../utils/vtuPresets';
import { THEME_OPTIONS, FONT_SCALE_OPTIONS } from '../utils/themes';

export default function PortalSelectionScreen({ 
  onSelectRole,
  designTheme = 'cosmic-pop',
  onToggleDesign,
  fontScale = 'md',
  onChangeFontScale,
  studentName = '',
  studentRollNo = ''
}) {
  const isSupernova = designTheme === 'supernova';
  const isCosmicPop = designTheme === 'cosmic-pop';
  const activeThemeMeta = THEME_OPTIONS.find((t) => t.id === designTheme) || THEME_OPTIONS[1];

  return (
    <main id="main-content" className="min-h-screen relative z-10 overflow-hidden flex flex-col justify-center items-center px-4 py-8 sm:py-12">
      
      {/* Prominent Centered Accessibility & Theme Switcher Bar */}
      {(onToggleDesign || onChangeFontScale) && (
        <div className="mb-7 z-30 flex flex-wrap justify-center items-center gap-2">
          {onToggleDesign && (
            <div role="group" aria-label="Theme Switcher" className={`flex flex-wrap justify-center items-center gap-1.5 px-2.5 py-1.5 rounded-2xl border shadow-xl ${
              isSupernova
                ? 'bg-white border-2 border-[#3b0764] shadow-[4px_4px_0px_#a855f7]'
                : isCosmicPop
                  ? 'bg-[#121633] border-2 border-cyan-400 shadow-[4px_4px_0px_#a855f7]'
                  : 'bg-[#090d16]/90 backdrop-blur-xl border-indigo-500/40'
            }`}>
              <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                isSupernova ? 'text-[#3b0764]' : 'text-cyan-300'
              }`}>
                <Palette className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Theme:</span>
              </span>
              {THEME_OPTIONS.map((opt) => {
                const isActive = designTheme === opt.id;
                const inactiveClass = isSupernova
                  ? 'text-[#6b21a8] hover:text-[#3b0764] hover:bg-pink-100 font-bold'
                  : `text-slate-300 ${opt.hoverClass} hover:bg-white/5 font-bold`;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onToggleDesign(opt.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl transition-all ${
                      isActive ? opt.activeClass : inactiveClass
                    }`}
                    title={opt.title}
                    aria-pressed={isActive}
                  >
                    <span aria-hidden="true">{opt.emoji}</span>
                    <span>{opt.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          )}

          {onChangeFontScale && (
            <div role="group" aria-label="Text Size Controls" className={`flex items-center gap-1 px-2 py-1.5 rounded-2xl border shadow-xl ${
              isSupernova
                ? 'bg-white border-2 border-[#3b0764] shadow-[4px_4px_0px_#a855f7]'
                : isCosmicPop
                  ? 'bg-[#121633] border-2 border-cyan-400 shadow-[4px_4px_0px_#a855f7]'
                  : 'bg-[#090d16]/90 backdrop-blur-xl border-indigo-500/40'
            }`}>
              <span className={`px-1.5 text-[11px] font-extrabold uppercase tracking-wider ${
                isSupernova ? 'text-[#3b0764]' : 'text-cyan-300'
              }`}>
                Text:
              </span>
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
                    className={`px-2.5 py-1 text-xs rounded-xl font-black transition-all ${
                      isActive
                        ? (isSupernova
                            ? 'bg-pink-500 text-white border border-[#3b0764]'
                            : 'bg-cyan-400 text-[#090b1a]')
                        : (isSupernova
                            ? 'text-[#3b0764] hover:bg-pink-100'
                            : 'text-slate-300 hover:text-white hover:bg-white/10')
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

        {/* Decorative Stars only for Galaxy theme */}
      {designTheme === 'galaxy' && (
        <>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute top-12 left-1/5 text-purple-400/40 star-twinkle pointer-events-none hidden md:block">
            <Star className="w-5 h-5 fill-purple-400/20" />
          </div>
          <div className="absolute bottom-20 left-1/3 text-cyan-400/30 star-twinkle pointer-events-none hidden md:block" style={{ animationDelay: '1.5s' }}>
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="absolute top-24 right-1/4 text-violet-400/40 star-twinkle pointer-events-none hidden md:block" style={{ animationDelay: '0.8s' }}>
            <Orbit className="w-7 h-7" />
          </div>
        </>
      )}

      <div className="max-w-4xl w-full mx-auto text-center z-10">
        
        {/* Brand App Icon */}
        <div className="flex justify-center mb-5">
          <div className={`animate-float-slow p-1.5 rounded-3xl transition-transform duration-300 hover:scale-105 ${
            isSupernova
              ? 'bg-pink-200 border-2 border-[#3b0764] shadow-[4px_4px_0px_#a855f7]'
              : isCosmicPop
                ? 'bg-[#121633] border-2 border-cyan-400 shadow-[4px_4px_0px_#a855f7]'
                : 'bg-gradient-to-tr from-cyan-500/20 via-indigo-500/30 to-purple-500/20 shadow-[0_0_30px_rgba(99,102,241,0.35)]'
          }`}>
            <AstroRollIcon size={76} />
          </div>
        </div>

        {/* Brand Header */}
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-5 shadow-lg ${
          isSupernova
            ? 'bg-white border-2 border-[#3b0764] text-[#3b0764] shadow-[3px_3px_0px_#a855f7]'
            : 'bg-indigo-950/70 border border-indigo-500/30 text-indigo-300'
        }`}>
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>{activeThemeMeta.subtitle}</span>
        </div>

        <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight ${
          isSupernova
            ? 'text-[#3b0764]'
            : 'text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-purple-300'
        }`}>
          Welcome to <span className={`text-transparent bg-clip-text ${
            isSupernova
              ? 'bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600'
              : 'bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-300'
          }`}>
            AstroRoll
          </span>
        </h1>

        {studentName && (
          <div className={`mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-2xl text-sm sm:text-base font-extrabold shadow-lg ${
            isSupernova
              ? 'bg-pink-100 border-2 border-[#3b0764] text-[#3b0764] shadow-[4px_4px_0px_#a855f7]'
              : isCosmicPop
                ? 'bg-[#121633] border-2 border-cyan-400 text-cyan-300 shadow-[4px_4px_0px_#a855f7]'
                : 'bg-cyan-950/70 border border-cyan-400/50 text-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
          }`}>
            <span role="img" aria-label="wave">👋</span>
            <span>Hi, {studentName}!</span>
            {studentRollNo && (
              <span className={`text-xs font-mono px-2 py-0.5 rounded-lg ${
                isSupernova
                  ? 'bg-white text-[#3b0764] border border-[#3b0764]'
                  : 'bg-[#090b1c] text-cyan-300 border border-indigo-500/30'
              }`}>
                {studentRollNo}
              </span>
            )}
          </div>
        )}
        
        <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
          {isSupernova
            ? 'Bright pastel nebula styling with crisp attendance tracking, safe bunk meters & faculty control.'
            : isCosmicPop
              ? 'High-contrast Neo-Galaxy dashboard with instant bunk intelligence & faculty command.'
              : 'Choose your role below to jump right in. Everything is pre-configured for instant 1-click access!'}
        </p>

        {/* Portal Choice Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-left">
          
          {/* 1. Student Portal Card */}
          <div className="relative rounded-3xl p-6 sm:p-7 galaxy-card transition-all duration-300 border border-cyan-500/40 hover:border-cyan-400/70 hover:shadow-[0_0_35px_rgba(6,182,212,0.25)] flex flex-col justify-between">
            <div>
              {/* Top Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg bg-gradient-to-tr from-cyan-500 to-indigo-600 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-cyan-950/90 text-cyan-300 border border-cyan-500/50 flex items-center gap-1 shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                  <Zap className="w-3 h-3 text-cyan-400" />
                  <span>1-CLICK ACCESS</span>
                </span>
              </div>

              <h2 className="text-2xl font-black text-white">
                Student Portal
              </h2>

              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                Track personal subjects, check safe bunks, prevent shortage, and upload medical certificates.
              </p>

              {/* Direct Quick Semester Picker */}
              <div className="mt-5 p-3 rounded-2xl bg-[#090b1c]/80 border border-indigo-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-cyan-300 flex items-center gap-1">
                    <School className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Quick Jump by Semester:</span>
                  </span>
                  <span className="text-[10px] text-slate-400">1-Click</span>
                </div>

                <div className="grid grid-cols-4 gap-1.5">
                  {ALL_SEMESTERS.map(sem => (
                    <button
                      key={sem}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectRole('student-quick', { semester: sem });
                      }}
                      className="py-2 px-1 rounded-lg text-xs font-extrabold bg-[#0e1024] hover:bg-cyan-500 hover:text-black text-slate-200 border border-indigo-500/30 hover:border-cyan-400 transition-all text-center hover:scale-105"
                      title={`Jump directly into ${sem}`}
                      aria-label={`Open Student Portal for ${sem}`}
                    >
                      {sem.replace('Semester ', 'Sem ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Launch Buttons */}
            <div className="mt-6 pt-4 border-t border-slate-700/60 flex flex-col gap-2">
              <button 
                onClick={() => onSelectRole('student-quick')}
                className="w-full py-3.5 px-6 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center gap-2 active:scale-98 transition-all bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-[0_0_20px_rgba(6,182,212,0.4)]"
              >
                <Zap className="w-4 h-4 text-cyan-300" />
                <span>🚀 Enter Student Hub</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button 
                type="button"
                onClick={() => onSelectRole('student-custom')}
                className="w-full py-2.5 px-4 rounded-xl border border-indigo-500/30 text-slate-300 hover:text-white hover:bg-slate-800/50 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
                <span>Fill / Customize My USN & Name</span>
              </button>
              <p className="text-[11px] text-slate-400 text-center pt-0.5">
                Your attendance &amp; profile are saved directly on this device/browser — no separate login needed.
              </p>
            </div>
          </div>

          {/* 2. Teacher Portal Card */}
          <div className="relative rounded-3xl p-6 sm:p-7 galaxy-card transition-all duration-300 border border-purple-500/40 hover:border-purple-400/70 hover:shadow-[0_0_35px_rgba(168,85,247,0.25)] flex flex-col justify-between">
            <div>
              {/* Top Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg bg-gradient-to-tr from-purple-600 to-rose-600 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                  <Users className="w-7 h-7" />
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-purple-950/90 text-purple-300 border border-purple-500/50 flex items-center gap-1 shadow-[0_0_10px_rgba(168,85,247,0.3)]">
                  <Lock className="w-3 h-3 text-purple-400" />
                  <span>PROTECTED</span>
                </span>
              </div>

              <h2 className="text-2xl font-black text-white">
                Teacher / Faculty Portal
              </h2>

              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                1-tap roll calls, automated shortage filters, medical waiver approvals & instant CSV exports.
              </p>

              {/* Feature Highlights List */}
              <div className="mt-5 space-y-2.5 p-3 rounded-2xl bg-[#090b1c]/80 border border-indigo-500/30 text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span><strong>1-Click Roll Call:</strong> Mark all present / absent in 5s</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span><strong>Shortage Roster:</strong> Auto-flags detained &lt;75% students</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span><strong>Document Review:</strong> Verify student medical leave proof</span>
                </div>
              </div>
            </div>

            {/* Launch Button */}
            <div className="mt-6 pt-4 border-t border-slate-700/60">
              <button 
                onClick={() => onSelectRole('teacher')}
                className="w-full py-3.5 px-6 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center gap-2 active:scale-98 transition-all bg-gradient-to-r from-purple-600 via-indigo-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
              >
                <Lock className="w-4 h-4 text-purple-300" />
                <span>🔐 Enter Faculty Command</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}
