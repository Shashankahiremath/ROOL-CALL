import React, { useState, useEffect } from 'react';
import { Lock, Eye, EyeOff, X, KeyRound } from 'lucide-react';

export default function TeacherPasswordModal({ 
  isOpen, 
  onClose, 
  onSuccess, 
  teacherPassword 
}) {
  const [inputPassword, setInputPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setInputPassword('');
      setShowPassword(false);
      setError('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputPassword === teacherPassword) {
      setError('');
      setInputPassword('');
      onSuccess();
    } else {
      setError('Incorrect faculty passcode. Please try again.');
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Faculty Passcode Verification" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="galaxy-card rounded-3xl border border-indigo-500/40 p-6 sm:p-8 shadow-2xl w-full max-w-md relative overflow-hidden text-white">
        
        {/* Top Glow Ornament */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent shadow-[0_0_15px_#a855f7]" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close passcode modal"
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Header Icon */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-rose-600 flex items-center justify-center text-white shadow-[0_0_25px_rgba(168,85,247,0.5)] mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            Hello, Faculty! 👋
          </h2>
          <p className="text-xs text-indigo-300 mt-1.5 max-w-xs mx-auto">
            Enter your faculty passcode to access Teacher Command and manage class rosters.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {error && (
            <div className="p-3 text-xs font-bold rounded-xl bg-rose-950/80 text-rose-300 border border-rose-500/50 flex items-center gap-2 animate-shake">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-indigo-300 mb-1.5 flex items-center justify-between">
              <span>Enter Teacher Passcode</span>
              <span className="text-[10px] text-slate-400 font-normal">Faculty only</span>
            </label>
            
            <div className="relative">
              <KeyRound className="w-4 h-4 text-indigo-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password..."
                value={inputPassword}
                onChange={(e) => { setInputPassword(e.target.value); setError(''); }}
                className="w-full pl-10 pr-11 py-3 text-sm rounded-xl border border-indigo-500/40 bg-[#090b1c] text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-[0_0_15px_rgba(0,0,0,0.5)]"
                autoFocus
              />
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide teacher passcode' : 'Show teacher passcode'}
                title={showPassword ? 'Hide passcode' : 'Show passcode'}
                className="absolute inset-y-0 right-2 flex items-center justify-center px-2 z-10 text-slate-400 hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Unlock Faculty Command
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-xl border border-indigo-500/20 text-slate-400 hover:text-white hover:bg-slate-800/40 text-xs font-bold transition-colors"
            >
              Cancel & Return
            </button>
          </div>

        </form>

        {/* Footer info */}
        <p className="mt-5 text-[11px] text-center text-slate-400">
          💡 Faculty can change or reset this passcode inside App Settings.
        </p>

      </div>
    </div>
  );
}
