import React, { useEffect } from 'react';
import { Sparkles, X, ArrowRight, GraduationCap, Users } from 'lucide-react';

export default function WelcomeHelloPopup({
  greeting,
  onClose,
  designTheme = 'cosmic-pop'
}) {
  useEffect(() => {
    if (!greeting) return;
    const timer = setTimeout(() => {
      onClose?.();
    }, 4500);
    return () => clearTimeout(timer);
  }, [greeting, onClose]);

  if (!greeting) return null;

  const isTeacher = greeting.role === 'teacher';
  const isSupernova = designTheme === 'supernova';
  const isCosmicPop = designTheme === 'cosmic-pop';
  const isModern = designTheme === 'modern';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm animate-fadeIn">
      <div
        className={`galaxy-card animate-popIn relative w-full max-w-md rounded-3xl p-6 sm:p-7 text-center shadow-2xl transition-all ${
          isSupernova
            ? 'bg-white text-[#3b0764] border-2 border-[#3b0764] shadow-[6px_6px_0px_#a855f7]'
            : isCosmicPop
              ? 'bg-[#121633] text-white border-2 border-cyan-400 shadow-[6px_6px_0px_#a855f7]'
              : isModern
                ? 'bg-[#0f172a] text-white border border-slate-700/70'
                : 'bg-[#0e1024] text-white border border-indigo-500/40'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/40 transition-colors"
          aria-label="Close greeting"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="animate-float-slow mx-auto mb-4 w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center text-3xl shadow-[0_0_25px_rgba(6,182,212,0.45)]">
          <span role="img" aria-label="wave">👋</span>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-950/70 text-cyan-300 border border-indigo-500/30 mb-3">
          {isTeacher ? <Users className="w-3.5 h-3.5" /> : <GraduationCap className="w-3.5 h-3.5" />}
          <span>{isTeacher ? 'Faculty Command' : 'Student Hub'}</span>
          <Sparkles className="w-3 h-3" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
          Hi, {greeting.name}!
        </h2>

        <p className="mt-2 text-xs sm:text-sm text-indigo-300">
          {greeting.isFirstTime
            ? `Your profile is all set. Welcome to ROOL CALL!`
            : `Welcome back to ROOL CALL!`}
        </p>

        {greeting.subtitle && (
          <div className="mt-3 inline-block px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold bg-[#090b1c] text-cyan-300 border border-indigo-500/30">
            {greeting.subtitle}
          </div>
        )}

        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              onClose?.();
              greeting.onAction?.();
            }}
            className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-transform active:scale-95"
          >
            <span>Enter {isTeacher ? 'Faculty Command' : 'Student Hub'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
