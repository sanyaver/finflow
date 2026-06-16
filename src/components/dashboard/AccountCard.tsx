'use client';

import type { Account } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { CreditCard, Building2, TrendingUp, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

const ACCOUNT_ICONS = {
  checking: Wallet,
  savings: Building2,
  credit: CreditCard,
  investment: TrendingUp,
  loan: CreditCard,
};

const INSTITUTION_COLORS: Record<string, string> = {
  Chase: 'bg-blue-600',
  'American Express': 'bg-[#007BCE]',
  Fidelity: 'bg-green-700',
};

export function AccountCard({ account }: { account: Account }) {
  const Icon = ACCOUNT_ICONS[account.type] || Wallet;
  const isNegative = account.balance < 0;
  const bgColor = INSTITUTION_COLORS[account.institutionName] || 'bg-indigo-600';

  return (
    <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-4 hover:border-[#2a2a3e] transition-colors cursor-pointer group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', bgColor)}>
            <Icon className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white">{account.institutionName}</p>
            <p className="text-[10px] text-[#6b6b80]">····{account.mask}</p>
          </div>
        </div>
        <span className="text-[10px] text-[#6b6b80] uppercase tracking-wide bg-[#1a1a25] px-1.5 py-0.5 rounded-md">
          {account.type}
        </span>
      </div>
      <p className="text-[11px] text-[#6b6b80] truncate mb-1">{account.name}</p>
      <p className={cn('text-xl font-bold tracking-tight', isNegative ? 'text-red-400' : 'text-white')}>
        {isNegative ? '-' : ''}{formatCurrency(Math.abs(account.balance))}
      </p>
    </div>
  );
}
