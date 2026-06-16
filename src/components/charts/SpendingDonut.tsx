'use client';

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import type { SpendingByCategory } from '@/types';
import { formatCurrency } from '@/lib/utils';

interface SpendingDonutProps {
  data: SpendingByCategory[];
}

export function SpendingDonut({ data }: SpendingDonutProps) {
  const sorted = [...data].sort((a, b) => b.amount - a.amount).slice(0, 8);

  return (
    <div className="flex gap-6 items-center">
      <div className="w-44 h-44 flex-shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={sorted}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={70}
              paddingAngle={2}
              dataKey="amount"
            >
              {sorted.map((entry, i) => (
                <Cell key={i} fill={entry.color} opacity={0.9} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.[0]) return null;
                const d = payload[0].payload as SpendingByCategory;
                return (
                  <div className="bg-[#1a1a25] border border-[#2a2a3e] rounded-lg px-3 py-2 text-xs">
                    <p className="font-medium text-white">{d.category}</p>
                    <p className="text-[#6b6b80]">{formatCurrency(d.amount)} · {d.percentage.toFixed(1)}%</p>
                  </div>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex-1 space-y-2 min-w-0">
        {sorted.map((item) => (
          <div key={item.category} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
            <span className="text-xs text-[#a0a0b8] flex-1 truncate">{item.category}</span>
            <span className="text-xs font-medium text-white">{formatCurrency(item.amount)}</span>
            {item.change !== undefined && item.change !== 0 && (
              <span className={`text-[10px] font-medium ${item.change > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                {item.change > 0 ? '+' : ''}{item.change}%
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
