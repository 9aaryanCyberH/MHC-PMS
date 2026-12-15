import React from 'react';
import { Loader2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ActionLoader = () => {
  const { actionLoader } = useApp();

  if (!actionLoader?.show) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/45 backdrop-blur-xs animate-in fade-in duration-150"
      role="status"
      aria-live="polite"
    >
      <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl px-6 py-4 shadow-2xl flex items-center gap-3.5 max-w-xs w-full mx-4">
        <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200/80 flex items-center justify-center shrink-0">
          <Loader2 className="w-5 h-5 text-sky-600 animate-spin" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-900 truncate">
            {actionLoader.label || 'Processing...'}
          </p>
          <p className="text-[11px] text-slate-400">Please wait a moment</p>
        </div>
      </div>
    </div>
  );
};
