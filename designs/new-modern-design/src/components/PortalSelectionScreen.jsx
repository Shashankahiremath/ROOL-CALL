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

export default function PortalSelectionScreen({ 
  onSelectRole,
  designTheme = 'modern',
  onToggleDesign 
}) {
  const isModern = designTheme === 'modern';

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col justify-center items-center px-4 py-8 sm:py-12">
      
      {/* Top Floating Design Theme Switcher */}
      {onToggleDesign && (
        <div className="absolute top-4 sm:top-6 right-4 sm:right-6 z-20 flex items-center bg-[#090d16]/90 backdrop-blur-xl p-1 rounded-2xl border border-slate-700/60 shadow-xl">
          <button
            onClick={() => onToggleDesign('galaxy')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              !isModern
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.4)]'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Switch to Old Design: Galaxy Edition"
          >
            <span>🌌</span>
            <span className="hidden sm:inline">Galaxy (Old)</span>
          </button>
          <button
            onClick={() => onToggleDesign('modern')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              isModern
                ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 text-white shadow-[0_0_12px_rgba(59,130,246,0.4)]'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Switch to New Design: Modern Studio"
          >
            <span>⚡</span>
            <span className="hidden sm:inline">Modern (New)</span>
          </button>
        </div>
      )}

      {/* Decorative Stars only for Galaxy theme */}
      {!isModern && (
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
          <div className={`p-1.5 rounded-3xl transition-transform duration-300 hover:scale-105 ${
            isModern 
              ? 'bg-gradient-to-tr from-blue-500/30 via-indigo-500/40 to-emerald-500/30 shadow-[0_0_30px_rgba(59,130,246,0.3)]'
              : 'bg-gradient-to-tr from-cyan-500/20 via-indigo-500/30 to-purple-500/20 shadow-[0_0_30px_rgba(99,102,241,0.35)]'
          }`}>
            <AstroRollIcon size={76} />
          </div>
        </div>

        {/* Brand Header */}
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-5 shadow-lg ${
          isModern 
            ? 'bg-slate-900/90 border border-slate-700/80 text-blue-300'
            : 'bg-indigo-950/70 border border-indigo-500/30 text-indigo-300'
        }`}>
          {isModern ? (
            <Zap className="w-3.5 h-3.5 text-blue-400" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
          )}
          <span>{isModern ? 'Modern Studio Edition • Clean Pro' : 'Galaxy Attendance Suite • Fast & Easy'}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-purple-300 tracking-tight">
          Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-300">
            {isModern ? 'AstroRoll Studio' : 'AstroRoll'}
          </span>
        </h1>
        
        <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
          {isModern
            ? 'Next-generation attendance tracking, bunk intelligence & faculty command dashboard.'
            : 'Choose your role below to jump right in. Everything is pre-configured for instant 1-click access!'}
        </p>

        {/* Portal Choice Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-left">
          
          {/* 1. Student Portal Card */}
          <div className="relative rounded-3xl p-6 sm:p-7 galaxy-card transition-all duration-300 border border-cyan-500/40 hover:border-cyan-400/70 hover:shadow-[0_0_35px_rgba(6,182,212,0.25)] flex flex-col justify-between">
            <div>
              {/* Top Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg ${
                  isModern 
                    ? 'bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.4)]'
                    : 'bg-gradient-to-tr from-cyan-500 to-indigo-600 shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                }`}>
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
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectRole('student-quick', { semester: sem });
                      }}
                      className="py-1.5 px-1 rounded-lg text-xs font-extrabold bg-[#0e1024] hover:bg-cyan-500 hover:text-black text-slate-200 border border-indigo-500/30 hover:border-cyan-400 transition-all text-center hover:scale-105"
                      title={`Jump directly into ${sem}`}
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
                className={`w-full py-3.5 px-6 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center gap-2 active:scale-98 transition-all ${
                  isModern 
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 shadow-[0_0_20px_rgba(59,130,246,0.4)]'
                    : 'bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                }`}
              >
                <Zap className="w-4 h-4 text-cyan-300" />
                <span>🚀 Enter Student Hub</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button 
                onClick={() => onSelectRole('student-custom')}
                className="w-full py-2 px-4 rounded-xl border border-indigo-500/30 text-slate-300 hover:text-white hover:bg-slate-800/50 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5 text-indigo-400" />
                <span>Fill / Customize My USN & Name</span>
              </button>
            </div>
          </div>

          {/* 2. Teacher Portal Card */}
          <div className="relative rounded-3xl p-6 sm:p-7 galaxy-card transition-all duration-300 border border-purple-500/40 hover:border-purple-400/70 hover:shadow-[0_0_35px_rgba(168,85,247,0.25)] flex flex-col justify-between">
            <div>
              {/* Top Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg ${
                  isModern 
                    ? 'bg-gradient-to-tr from-indigo-600 to-violet-600 shadow-[0_0_20px_rgba(99,102,241,0.4)]'
                    : 'bg-gradient-to-tr from-purple-600 to-rose-600 shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                }`}>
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
                className={`w-full py-3.5 px-6 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center gap-2 active:scale-98 transition-all ${
                  isModern 
                    ? 'bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-[0_0_20px_rgba(99,102,241,0.4)]'
                    : 'bg-gradient-to-r from-purple-600 via-indigo-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                }`}
              >
                <Lock className="w-4 h-4 text-purple-300" />
                <span>🔐 Enter Faculty Command</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="mt-2 text-center text-[11px] text-slate-400">
                Default Teacher Passcode: <code className="text-cyan-300 font-bold bg-[#0e1024] px-1.5 py-0.5 rounded border border-indigo-500/30">123456789</code>
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
