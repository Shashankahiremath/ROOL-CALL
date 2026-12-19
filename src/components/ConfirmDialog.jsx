import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmDialog({
  isOpen,
  title = 'Confirm Action',
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
  designTheme = 'cosmic-pop'
}) {
  if (!isOpen) return null;

  const isSupernova = designTheme === 'supernova';
  const isCosmicPop = designTheme === 'cosmic-pop';
  const isModern = designTheme === 'modern';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div
        className={`galaxy-card animate-popIn rounded-3xl w-full max-w-md p-6 relative ${
          isSupernova
            ? 'bg-white text-[#3b0764] border-2 border-[#3b0764] shadow-[6px_6px_0px_#ec4899]'
            : isCosmicPop
              ? 'bg-[#121633] text-white border-2 border-cyan-400 shadow-[6px_6px_0px_#a855f7]'
              : isModern
                ? 'bg-[#0f172a] text-white border border-slate-700/70 shadow-2xl'
                : 'bg-[#0e1024] text-white border border-indigo-500/40 shadow-2xl'
        }`}
      >
        <button
          type="button"
          onClick={onCancel}
          className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/40 transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-3.5">
          <div className={`p-3 rounded-2xl flex-shrink-0 ${
            variant === 'danger'
              ? 'bg-rose-950/70 text-rose-400 border border-rose-500/40'
              : 'bg-amber-950/70 text-amber-400 border border-amber-500/40'
          }`}>
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-black tracking-tight">{title}</h3>
            <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{message}</p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl border border-indigo-500/30 text-xs font-bold text-slate-300 hover:bg-slate-800/60 transition-colors"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-5 py-2 rounded-xl text-xs font-black text-white transition-all ${
              variant === 'danger'
                ? 'bg-rose-600 hover:bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.4)]'
                : 'bg-indigo-600 hover:bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.4)]'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
