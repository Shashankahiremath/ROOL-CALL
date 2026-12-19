import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export default function ToastContainer({ toasts, onDismiss, designTheme = 'cosmic-pop' }) {
  if (!toasts || toasts.length === 0) return null;

  const isSupernova = designTheme === 'supernova';
  const isCosmicPop = designTheme === 'cosmic-pop';
  const isModern = designTheme === 'modern';

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none">
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isInfo = toast.type === 'info';

        const themeClass = isSupernova
          ? 'bg-white text-[#3b0764] border-2 border-[#3b0764] shadow-[4px_4px_0px_#a855f7]'
          : isCosmicPop
            ? 'bg-[#121633] text-white border-2 border-cyan-400 shadow-[4px_4px_0px_#a855f7]'
            : isModern
              ? 'bg-[#0f172a]/95 text-white border border-slate-700/70 backdrop-blur-xl shadow-2xl'
              : 'bg-[#0e1024]/95 text-white border border-indigo-500/40 backdrop-blur-xl shadow-2xl';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto animate-slideUp rounded-2xl px-4 py-3 flex items-start gap-3 ${themeClass}`}
          >
            <div className="mt-0.5 flex-shrink-0">
              {isError ? (
                <AlertTriangle className="w-4 h-4 text-rose-500" />
              ) : isInfo ? (
                <Info className="w-4 h-4 text-cyan-500" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              {toast.title && (
                <div className="text-xs font-black tracking-tight">{toast.title}</div>
              )}
              <div className="text-xs opacity-90 leading-snug">{toast.message}</div>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="p-1 rounded-lg opacity-70 hover:opacity-100 transition-opacity"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
