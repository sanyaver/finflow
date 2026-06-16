'use client';

import { mockNetWorthHistory, mockAccounts, getTotalAssets, getTotalLiabilities, getNetWorth } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';
import { NetWorthChart } from '@/components/charts/NetWorthChart';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function NetWorthPage() {
  const totalAssets = getTotalAssets();
  const totalLiabilities = getTotalLiabilities();
  const netWorth = getNetWorth();
  const prevNetWorth = mockNetWorthHistory[mockNetWorthHistory.length - 2]?.netWorth ?? netWorth;
  const change = ((netWorth - prevNetWorth) / prevNetWorth) * 100;

  const assets = mockAccounts.filter((a) => a.balance > 0);
  const liabilities = mockAccounts.filter((a) => a.balance < 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Net Worth</h1>
        <p className="text-sm text-[#6b6b80] mt-0.5">Your total financial picture</p>
      </div>

      {/* Big number */}
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6">
        <p className="text-xs text-[#6b6b80] uppercase tracking-wider mb-2">Total Net Worth</p>
        <div className="flex items-end gap-4 mb-1">
          <p className="text-5xl font-bold text-white">{formatCurrency(netWorth)}</p>
          <p className={`text-sm font-semibold mb-2 ${change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {change >= 0 ? '↑' : '↓'} {Math.abs(change).toFixed(1)}% this month
          </p>
        </div>
        <div className="mt-6">
          <NetWorthChart data={mockNetWorthHistory} height={220} />
        </div>
      </div>

      {/* Assets vs Liabilities */}
      <div className="grid grid-cols-2 gap-4">
        {/* Assets */}
        <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-semibold text-white">Assets</h2>
            <span className="ml-auto text-lg font-bold text-emerald-400">{formatCurrency(totalAssets)}</span>
          </div>
          <div className="space-y-3">
            {assets.map((acc) => (
              <div key={acc.id} className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-white">{acc.name}</p>
                  <p className="text-[10px] text-[#6b6b80]">{acc.institutionName} · {acc.type}</p>
                </div>
                <span className="text-sm font-semibold text-white">{formatCurrency(acc.balance)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Liabilities */}
        <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="w-4 h-4 text-red-400" />
            <h2 className="text-sm font-semibold text-white">Liabilities</h2>
            <span className="ml-auto text-lg font-bold text-red-400">{formatCurrency(totalLiabilities)}</span>
          </div>
          <div className="space-y-3">
            {liabilities.map((acc) => (
              <div key={acc.id} className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-white">{acc.name}</p>
                  <p className="text-[10px] text-[#6b6b80]">{acc.institutionName} · {acc.type}</p>
                </div>
                <span className="text-sm font-semibold text-red-400">{formatCurrency(Math.abs(acc.balance))}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
