'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import type { MonthlyFlow } from '@/types';
import { formatCurrency } from '@/lib/utils';

interface CashFlowChartProps {
  data: MonthlyFlow[];
}

export function CashFlowChart({ data }: CashFlowChartProps) {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} barGap={4} barSize={20}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 11, fill: '#6b6b80' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: '#6b6b80' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip
          content={({ active, payload, label }) => {
            if (!active || !payload) return null;
            return (
              <div className="bg-[#1a1a25] border border-[#2a2a3e] rounded-lg px-3 py-2 text-xs space-y-1">
                <p className="font-medium text-white">{label}</p>
                {payload.map((p) => (
                  <p key={p.dataKey as string} style={{ color: p.fill as string }}>
                    {(p.dataKey as string).charAt(0).toUpperCase() + (p.dataKey as string).slice(1)}: {formatCurrency(p.value as number)}
                  </p>
                ))}
              </div>
            );
          }}
        />
        <Bar dataKey="income" fill="#10b981" radius={[3, 3, 0, 0]} />
        <Bar dataKey="expenses" fill="#6366f1" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
