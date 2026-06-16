'use client';

import type { Account } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { CreditCard, Building2, TrendingUp, Wallet, RefreshCw } from 'lucide-react';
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

function getSyncStatus(lastSynced: string): 'live' | 'today' | 'stale' {
  const now = new Date();
  const synced = new Date(lastSynced);
  const diffMs = now.getTime() - synced.getTime();
  if (diffMs < 60 * 60 * 1000) return 'live';
  if (synced.toDateString() === now.toDateString()) return 'today';
  return 'stale';
}

const SYNC_DOT: Record<string, { dot: string; ping: string; label: string }> = {
  live:  { dot: 'bg-emerald-400', ping: 'bg-emerald-400', label: 'Live' },
  today: { dot: 'bg-amber-400',   ping: 'bg-amber-400',   label: 'Synced today' },
  stale: { dot: 'bg-gray-500',    ping: '',               label: 'Stale' },
};

export function AccountCard({ account }: { account: Account }) {
  const Icon = ACCOUNT_ICONS[account.type] || Wallet;
  const isNegative = account.balance < 0;
  const bgColor = INSTITUTION_COLORS[account.institutionName] || 'bg-indigo-600';
  const status = getSyncStatus(account.lastSynced);
  const sync = SYNC_DOT[status];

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
        <div className="flex items-center gap-1.5">
          {/* Hover sync button */}
          <button
            type="button"
            onClick={() => {}}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md hover:bg-white/5 text-[#6b6b80] hover:text-white"
            title="Sync account"
          >
            <RefreshCw className="w-3 h-3" />
          </button>
          {/* Pulse dot */}
          <div className="relative flex items-center justify-center w-4 h-4" title={sync.label}>
            {sync.ping && (
              <span
                className={cn('absolute inline-flex w-2.5 h-2.5 rounded-full opacity-75 animate-ping', sync.ping)}
              />
            )}
            <span className={cn('relative inline-flex w-2 h-2 rounded-full', sync.dot)} />
          </div>
        </div>
      </div>
      <p className="text-[11px] text-[#6b6b80] truncate mb-1">{account.name}</p>
      <p className={cn('text-xl font-bold tracking-tight', isNegative ? 'text-red-400' : 'text-white')}>
        {isNegative ? '-' : ''}{formatCurrency(Math.abs(account.balance))}
      </p>
    </div>
  );
}
