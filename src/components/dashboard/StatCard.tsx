'use client';

import { LineChart, Line } from 'recharts';
import { cn, formatCurrency } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: number;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  iconColor?: string;
  prefix?: string;
  isNegative?: boolean;
  sparkline?: number[];
}

export function StatCard({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  iconColor = 'text-indigo-400',
  isNegative,
  sparkline,
}: StatCardProps) {
  const isPositiveChange = change !== undefined && change >= 0;
  const sparkData = sparkline?.map((v, i) => ({ i, v }));

  return (
    <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5 hover:border-[#2a2a3e] transition-colors">
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-medium text-[#6b6b80] uppercase tracking-wider">{title}</p>
        <div className={cn('w-8 h-8 rounded-lg bg-[#1a1a25] flex items-center justify-center', iconColor.replace('text-', 'bg-').replace('-400', '-400/10'))}>
          <Icon className={cn('w-4 h-4', iconColor)} />
        </div>
      </div>
      <p className={cn('text-2xl font-bold tracking-tight count-up', isNegative ? 'text-red-400' : 'text-white')}>
        {formatCurrency(Math.abs(value))}
      </p>
      <div className="flex items-end justify-between mt-1.5">
        {change !== undefined ? (
          <p className={cn('text-xs font-medium', isPositiveChange ? 'text-emerald-400' : 'text-red-400')}>
            {isPositiveChange ? '↑' : '↓'} {Math.abs(change).toFixed(1)}%
            {changeLabel && <span className="text-[#6b6b80] font-normal ml-1">{changeLabel}</span>}
          </p>
        ) : (
          <span />
        )}
        {sparkData && (
          <LineChart
            width={80}
            height={32}
            data={sparkData}
            margin={{ top: 2, right: 0, bottom: 2, left: 0 }}
          >
            <Line
              type="monotone"
              dataKey="v"
              stroke="#6366f1"
              strokeWidth={1.5}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        )}
      </div>
    </div>
  );
}
