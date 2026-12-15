import React from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, Mail, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Toast = () => {
  const { toast, dismissToast } = useApp();

  if (!toast.show) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />,
    info: <Info className="w-5 h-5 text-amber-600 flex-shrink-0" />
  };

  const bgStyles = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    error: 'bg-rose-50 border-rose-200 text-rose-900',
    warning: 'bg-amber-50 border-amber-300 text-amber-950',
    info: 'bg-amber-50 border-amber-300 text-amber-950'
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md animate-bounce-short">
      <div className={`px-4 py-3 rounded-2xl border shadow-xl backdrop-blur-md space-y-2 ${bgStyles[toast.type] || bgStyles.info}`}>
        <div className="flex items-start gap-3">
          <div className="mt-0.5">{icons[toast.type] || icons.info}</div>
          <p className="text-xs font-semibold flex-1 leading-relaxed">{toast.message}</p>
          {dismissToast && (
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="text-slate-400 hover:text-slate-700 transition cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        {toast.emailNotification && (
          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-white/80 border border-slate-200/80 text-[11px] font-medium text-slate-700">
            <span className="flex items-center gap-1.5 truncate">
              <Mail className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="truncate">Email sent to account holder: <strong className="text-slate-900">{toast.emailNotification}</strong></span>
            </span>
            <span className="px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-black tracking-wide shrink-0">
              [DELIVERED]
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
