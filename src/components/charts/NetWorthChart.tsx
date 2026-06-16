'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { NetWorthSnapshot } from '@/types';
import { formatCurrency } from '@/lib/utils';

interface NetWorthChartProps {
  data: NetWorthSnapshot[];
  height?: number;
}

export function NetWorthChart({ data, height = 200 }: NetWorthChartProps) {
  const formatted = data.map((d) => ({
    ...d,
    date: new Date(d.date).toLocaleDateString('en-US', { month: 'short' }),
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={formatted}>
        <defs>
          <linearGradient id="netWorthGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" vertical={false} />
        <XAxis
          dataKey="date"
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
            if (!active || !payload?.[0]) return null;
            return (
              <div className="bg-[#1a1a25] border border-[#2a2a3e] rounded-lg px-3 py-2 text-xs">
                <p className="font-medium text-white">{label}</p>
                <p className="text-indigo-400">Net Worth: {formatCurrency(payload[0].value as number)}</p>
              </div>
            );
          }}
        />
        <Area
          type="monotone"
          dataKey="netWorth"
          stroke="#6366f1"
          strokeWidth={2}
          fill="url(#netWorthGrad)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
