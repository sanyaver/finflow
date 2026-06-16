'use client';

import { AlertTriangle, X } from 'lucide-react';

interface AnomalyAlertProps {
  title: string;
  body: string;
  onDismiss: () => void;
}

export function AnomalyAlert({ title, body, onDismiss }: AnomalyAlertProps) {
  return (
    <div className="relative bg-gradient-to-r from-amber-950/40 to-red-950/20 border border-amber-600/30 rounded-xl p-4">
      <div className="flex gap-3 pr-8">
        <div className="w-8 h-8 rounded-lg bg-amber-400/10 flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white mb-1">{title}</p>
          <p className="text-xs text-[#a0a0b8] leading-relaxed">{body}</p>
        </div>
      </div>
      <button
        onClick={onDismiss}
        className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center rounded-md text-[#6b6b80] hover:text-white hover:bg-white/10 transition-colors"
        aria-label="Dismiss"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
