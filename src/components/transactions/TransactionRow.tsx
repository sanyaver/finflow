import { CATEGORY_COLORS } from '@/lib/mock-data';
import { formatCurrency, formatDate } from '@/lib/utils';
import type { Transaction, Account } from '@/types';

interface Props {
  transaction: Transaction;
  account?: Account;
  onClick: () => void;
}

export function TransactionRow({ transaction: tx, account, onClick }: Props) {
  const catColor = CATEGORY_COLORS[tx.category] || '#94a3b8';
  return (
    <div
      onClick={onClick}
      className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-3.5 hover:bg-[#1a1a25] transition-colors items-center cursor-pointer"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 text-white"
          style={{ background: catColor + '33' }}
        >
          {tx.merchantName[0]}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-white truncate">{tx.merchantName}</p>
          <p className="text-[10px] text-[#6b6b80]">
            {account?.institutionName} ····{account?.mask}
            {tx.isRecurring && (
              <span className="ml-2 text-indigo-400 font-medium">· Recurring</span>
            )}
          </p>
        </div>
      </div>
      <span
        className="text-[10px] font-medium px-2 py-0.5 rounded-full"
        style={{ background: catColor + '20', color: catColor }}
      >
        {tx.category}
      </span>
      <span className="text-xs text-[#6b6b80]">{formatDate(tx.date)}</span>
      <span
        className={`text-sm font-semibold text-right tabular-nums ${
          tx.amount > 0 ? 'text-emerald-400' : 'text-white'
        }`}
      >
        {tx.amount > 0 ? '+' : ''}{formatCurrency(Math.abs(tx.amount))}
      </span>
    </div>
  );
}
