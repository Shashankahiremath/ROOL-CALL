import React, { useState, useEffect } from 'react';
import { Mail, X, Inbox, ArrowLeft, ShieldCheck } from 'lucide-react';

export default function StudentInboxModal({ 
  isOpen, 
  onClose, 
  notifications, 
  studentEmail 
}) {
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedEmail(null);
      setShowAll(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Filter emails addressed to this student (or general notices without a recipient)
  const myEmails = notifications.filter(n => 
    !n.toEmail || !studentEmail || n.toEmail.toLowerCase() === studentEmail.toLowerCase()
  );
  const studentEmails = showAll ? notifications : myEmails;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="galaxy-card rounded-3xl border border-indigo-500/40 shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden transition-all text-white">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between bg-indigo-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <span>Student Official Email Inbox</span>
              </h2>
              <p className="text-xs text-indigo-300">
                Official faculty acceptance & rejection notifications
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

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {selectedEmail ? (
            /* ================= EMAIL DETAIL VIEW ================= */
            <div className="space-y-4">
              <button
                onClick={() => setSelectedEmail(null)}
                className="text-xs font-bold text-cyan-300 hover:text-cyan-200 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Inbox</span>
              </button>

              <div className="p-6 rounded-2xl bg-[#090b1c] border border-indigo-500/30 space-y-4">
                
                {/* Email Meta */}
                <div className="border-b border-indigo-500/20 pb-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`text-[11px] font-black px-3 py-1 rounded-full border ${
                      selectedEmail.status === 'accepted'
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                        : selectedEmail.status === 'rejected'
                          ? 'bg-rose-950 text-rose-300 border-rose-500/50 shadow-[0_0_10px_rgba(244,63,94,0.3)]'
                          : 'bg-indigo-950 text-cyan-300 border-indigo-500/50'
                    }`}>
                      {selectedEmail.status === 'accepted' ? '✓ APPLICATION ACCEPTED' : selectedEmail.status === 'rejected' ? '✗ APPLICATION REJECTED' : 'ℹ️ NOTIFICATION'}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(selectedEmail.date).toLocaleString()}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-white">
                    {selectedEmail.subject}
                  </h3>
                  <div className="text-xs text-slate-400 mt-1">
                    From: <strong className="text-indigo-300">{selectedEmail.from || 'Department Faculty'}</strong>
                  </div>
                </div>

                {/* Email Body */}
                <div className="text-xs text-slate-200 leading-relaxed space-y-3 whitespace-pre-wrap">
                  {selectedEmail.message}
                </div>

                {/* College Footer Seal */}
                <div className="pt-4 border-t border-indigo-500/20 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5 text-cyan-300">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified College Academic Communications System
                  </span>
                  <span>Ref: {selectedEmail.id}</span>
                </div>

              </div>
            </div>
          ) : (
            /* ================= EMAIL LIST VIEW ================= */
            <div className="space-y-3">
              {notifications.length > myEmails.length && (
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-indigo-950/40 border border-indigo-500/20 text-[11px] text-slate-300">
                  <span>
                    Showing {showAll ? `all ${notifications.length}` : `${myEmails.length} for ${studentEmail || 'you'}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAll(!showAll)}
                    className="font-bold text-cyan-300 hover:underline"
                  >
                    {showAll ? 'Show Only Mine' : `Show All (${notifications.length})`}
                  </button>
                </div>
              )}
              {studentEmails.length === 0 ? (
                <div className="py-12 text-center text-slate-400">
                  <Inbox className="w-12 h-12 mx-auto text-indigo-400 mb-2 opacity-50" />
                  <p className="font-bold text-slate-200">No Emails Yet</p>
                  <p className="text-xs text-slate-400 mt-1">You will receive an email once the teacher reviews your enrollment/leave.</p>
                </div>
              ) : (
                studentEmails.map(emailItem => {
                  const isAccepted = emailItem.status === 'accepted';
                  const isRejected = emailItem.status === 'rejected';

                  return (
                    <div
                      key={emailItem.id}
                      onClick={() => setSelectedEmail(emailItem)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer hover:scale-[1.01] ${
                        isAccepted 
                          ? 'bg-emerald-950/20 border-emerald-500/40 hover:bg-emerald-950/40' 
                          : isRejected 
                            ? 'bg-rose-950/20 border-rose-500/40 hover:bg-rose-950/40' 
                            : 'galaxy-card border-indigo-500/30 hover:border-cyan-400/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-bold text-xs text-indigo-300">
                          {emailItem.from || 'Academic Office'}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {new Date(emailItem.date).toLocaleDateString()}
                        </span>
                      </div>

                      <h4 className="font-bold text-sm text-white truncate">
                        {emailItem.subject}
                      </h4>

                      <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                        {emailItem.message}
                      </p>

                      <div className="mt-2.5 flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          isAccepted 
                            ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50' 
                            : isRejected 
                              ? 'bg-rose-950 text-rose-300 border-rose-500/50' 
                              : 'bg-indigo-950 text-cyan-300 border-indigo-500/50'
                        }`}>
                          {isAccepted ? '✓ Accepted' : isRejected ? '✗ Rejected' : 'Info'}
                        </span>
                        <span className="text-[11px] text-cyan-400 font-semibold hover:underline">
                          Read full email →
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
