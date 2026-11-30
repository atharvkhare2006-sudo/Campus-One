import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast() {
  const { toast, dismissToast } = useApp();
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (toast) {
      setIsExiting(false);
    }
  }, [toast]);

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-indigo-500 shrink-0" />
  };

  const bgStyles = {
    success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    error: 'border-rose-200 bg-rose-50 text-rose-900',
    info: 'border-indigo-200 bg-indigo-50 text-indigo-900'
  };

  const progressColors = {
    success: 'bg-emerald-500',
    error: 'bg-rose-500',
    info: 'bg-indigo-500'
  };

  const handleDismiss = () => {
    setIsExiting(true);
    setTimeout(() => {
      if (dismissToast) dismissToast();
    }, 250);
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 ${isExiting ? 'animate-slideOutRight' : 'animate-slideInRight'}`}>
      <div className={`flex items-center gap-3 pl-4 pr-2 pt-3 pb-1 rounded-xl border shadow-xl max-w-sm ${bgStyles[toast.type] || bgStyles.info}`}>
        {icons[toast.type] || icons.info}
        <p className="text-sm font-medium flex-1 pr-1">{toast.message}</p>
        <button
          onClick={handleDismiss}
          className="p-1 rounded-lg hover:bg-black/5 transition-colors shrink-0"
          aria-label="Dismiss notification"
        >
          <X className="w-3.5 h-3.5 opacity-60" />
        </button>
      </div>
      {/* Auto-dismiss progress bar */}
      <div className="mx-2 mt-0 h-0.5 rounded-full bg-black/5 overflow-hidden">
        <div className={`h-full rounded-full animate-progressShrink ${progressColors[toast.type] || progressColors.info}`} />
      </div>
    </div>
  );
}
