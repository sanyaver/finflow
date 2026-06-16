'use client';

import { CATEGORY_COLORS } from '@/lib/mock-data';
import { formatCurrency, formatDate } from '@/lib/utils';
import type { Transaction, Account } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface Props {
  transaction: Transaction | null;
  account?: Account;
  open: boolean;
  onClose: () => void;
}

export function TransactionDetail({ transaction: tx, account, open, onClose }: Props) {
  const catColor = tx ? (CATEGORY_COLORS[tx.category] || '#94a3b8') : '#94a3b8';

  return (
    <Dialog open={open} onOpenChange={(isOpen: boolean) => { if (!isOpen) onClose(); }}>
      <DialogContent className="bg-[#12121a] border border-[#1e1e2e] max-w-sm">
        {tx && (
          <>
            <DialogHeader>
              <div className="flex items-center gap-3 mb-1">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold text-white flex-shrink-0"
                  style={{ background: catColor + '33' }}
                >
                  {tx.merchantName[0]}
                </div>
                <div className="min-w-0">
                  <DialogTitle className="text-white text-base font-semibold truncate">
                    {tx.merchantName}
                  </DialogTitle>
                  <p className="text-xs text-[#6b6b80] mt-0.5">
                    {account?.institutionName} ····{account?.mask}
                  </p>
                </div>
              </div>
            </DialogHeader>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2.5 border-b border-[#1e1e2e]">
                <span className="text-xs text-[#6b6b80]">Amount</span>
                <span
                  className={`text-2xl font-bold tabular-nums ${
                    tx.amount > 0 ? 'text-emerald-400' : 'text-white'
                  }`}
                >
                  {tx.amount > 0 ? '+' : ''}{formatCurrency(Math.abs(tx.amount))}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-[#6b6b80]">Category</span>
                <span
                  className="text-xs font-medium px-2 py-0.5 rounded-full"
                  style={{ background: catColor + '20', color: catColor }}
                >
                  {tx.category}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-[#6b6b80]">Date</span>
                <span className="text-xs text-white">{formatDate(tx.date)}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-[#6b6b80]">Account</span>
                <span className="text-xs text-white">{account?.name ?? '—'}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-[#6b6b80]">Status</span>
                <span
                  className={`text-xs font-medium ${
                    tx.isPending ? 'text-amber-400' : 'text-emerald-400'
                  }`}
                >
                  {tx.isPending ? 'Pending' : 'Cleared'}
                </span>
              </div>

              {tx.isRecurring && (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#6b6b80]">Recurring</span>
                  <span className="text-xs text-indigo-400 font-medium">Yes</span>
                </div>
              )}

              <div className="pt-1">
                <label className="text-xs text-[#6b6b80] block mb-1.5">Note</label>
                <textarea
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg p-2.5 text-sm text-white placeholder:text-[#6b6b80] resize-none focus:outline-none focus:border-indigo-500/50"
                  placeholder="Add a note..."
                  rows={2}
                  defaultValue={tx.note ?? ''}
                />
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
