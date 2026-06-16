'use client';

import { AlertTriangle, Lightbulb, FileText, Flame, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AIInsight } from '@/types';

const ICONS = {
  anomaly: AlertTriangle,
  saving: Lightbulb,
  recap: FileText,
  roast: Flame,
};

const COLORS = {
  anomaly: 'text-amber-400 bg-amber-400/10',
  saving: 'text-indigo-400 bg-indigo-400/10',
  recap: 'text-blue-400 bg-blue-400/10',
  roast: 'text-red-400 bg-red-400/10',
};

const GRADIENTS = {
  anomaly: 'from-amber-500/10 to-transparent',
  saving: 'from-indigo-500/10 to-transparent',
  recap: 'from-blue-500/10 to-transparent',
  roast: 'from-red-500/10 to-transparent',
};

interface InsightCardProps {
  insight: AIInsight;
  featured?: boolean;
}

export function InsightCard({ insight, featured = false }: InsightCardProps) {
  const Icon = ICONS[insight.type] ?? Sparkles;
  const colorClass = COLORS[insight.type] ?? 'text-indigo-400 bg-indigo-400/10';

  if (featured) {
    const gradientClass = GRADIENTS[insight.type] ?? 'from-indigo-500/10 to-transparent';
    return (
      <div
        className={cn(
          'bg-gradient-to-br',
          gradientClass,
          'bg-[#12121a] border border-[#2a2a3e] rounded-xl p-5 ring-1 ring-white/5'
        )}
      >
        <div className="flex items-start gap-4">
          <div
            className={cn(
              'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
              colorClass
            )}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-base font-semibold text-white mb-2">{insight.title}</p>
            <p className="text-sm text-[#a0a0b8] leading-relaxed">{insight.body}</p>
            {insight.category && (
              <span className="inline-block text-xs text-indigo-400 bg-indigo-400/10 px-2.5 py-1 rounded-full mt-3">
                {insight.category}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-4 flex gap-3 hover:border-[#2a2a3e] transition-colors">
      <div
        className={cn(
          'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
          colorClass
        )}
      >
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <p className="text-sm font-semibold text-white mb-1">{insight.title}</p>
        <p className="text-xs text-[#6b6b80] leading-relaxed">{insight.body}</p>
        {insight.category && (
          <span className="inline-block text-[10px] text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded-full mt-2">
            {insight.category}
          </span>
        )}
      </div>
    </div>
  );
}
