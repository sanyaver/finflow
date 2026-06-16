'use client';

import { useState } from 'react';
import { mockAccounts } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';
import { Search, Repeat2 } from 'lucide-react';
import type { Transaction, TransactionCategory } from '@/types';
import { useTransactions, type SortBy } from '@/hooks/useTransactions';
import { TransactionRow } from '@/components/transactions/TransactionRow';
import { TransactionDetail } from '@/components/transactions/TransactionDetail';

const CATEGORIES: TransactionCategory[] = [
  'Rent', 'Groceries', 'Dining', 'Transport', 'Subscriptions',
  'Healthcare', 'Entertainment', 'Shopping', 'Travel', 'Income', 'Other',
];

const SORT_OPTIONS: { value: SortBy; label: string }[] = [
  { value: 'date', label: 'Date' },
  { value: 'amount', label: 'Amount' },
  { value: 'merchant', label: 'Merchant' },
];

export default function TransactionsPage() {
  const {
    transactions,
    setSearch,
    setCategory,
    setSortBy,
    showRecurring,
    setShowRecurring,
    totals,
  } = useTransactions();

  const [selectedCategory, setSelectedCategoryLocal] = useState<string>('All');
  const [selectedSort, setSelectedSort] = useState<SortBy>('date');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  function handleCategoryChange(cat: string) {
    setSelectedCategoryLocal(cat);
    setCategory(cat as TransactionCategory | 'All');
  }

  function handleSortChange(sort: SortBy) {
    setSelectedSort(sort);
    setSortBy(sort);
  }

  const detailAccount = selectedTx
    ? mockAccounts.find((a) => a.id === selectedTx.accountId)
    : undefined;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-white">Transactions</h1>
        <p className="text-sm text-[#6b6b80] mt-0.5">Last synced just now</p>
      </div>

      {/* Summary bar */}
      <div className="flex items-center gap-5 bg-[#12121a] border border-[#1e1e2e] rounded-xl px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-white tabular-nums">{totals.count}</span>
          <span className="text-xs text-[#6b6b80]">transactions</span>
        </div>
        <div className="w-px h-4 bg-[#1e1e2e]" />
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-red-400 tabular-nums">
            {formatCurrency(totals.spent)}
          </span>
          <span className="text-xs text-[#6b6b80]">spent</span>
        </div>
        <div className="w-px h-4 bg-[#1e1e2e]" />
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-emerald-400 tabular-nums">
            {formatCurrency(totals.income)}
          </span>
          <span className="text-xs text-[#6b6b80]">income</span>
        </div>
      </div>

      {/* Filters + Sort */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-48 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#6b6b80]" />
            <input
              type="text"
              placeholder="Search merchants..."
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#12121a] border border-[#1e1e2e] rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder:text-[#6b6b80] focus:outline-none focus:border-indigo-500/50"
            />
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[10px] font-semibold text-[#6b6b80] uppercase tracking-wider mr-1">
              Sort
            </span>
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleSortChange(opt.value)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors font-medium ${
                  selectedSort === opt.value
                    ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-300'
                    : 'border-[#1e1e2e] text-[#6b6b80] hover:border-[#2a2a3e] hover:text-[#a0a0b8]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowRecurring(!showRecurring)}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors font-medium ${
              showRecurring
                ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-300'
                : 'border-[#1e1e2e] text-[#6b6b80] hover:border-[#2a2a3e] hover:text-[#a0a0b8]'
            }`}
          >
            <Repeat2 className="w-3 h-3" />
            Recurring
          </button>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {(['All', ...CATEGORIES] as string[]).map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors font-medium ${
                selectedCategory === cat
                  ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-300'
                  : 'border-[#1e1e2e] text-[#6b6b80] hover:border-[#2a2a3e] hover:text-[#a0a0b8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction list */}
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl overflow-hidden">
        <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-3 text-[10px] font-semibold text-[#6b6b80] uppercase tracking-wider border-b border-[#1e1e2e]">
          <span>Merchant</span>
          <span>Category</span>
          <span>Date</span>
          <span className="text-right">Amount</span>
        </div>
        <div className="divide-y divide-[#1a1a25]">
          {transactions.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-[#6b6b80]">
              No transactions found
            </div>
          ) : (
            transactions.map((tx) => (
              <TransactionRow
                key={tx.id}
                transaction={tx}
                account={mockAccounts.find((a) => a.id === tx.accountId)}
                onClick={() => setSelectedTx(tx)}
              />
            ))
          )}
        </div>
      </div>

      <TransactionDetail
        transaction={selectedTx}
        account={detailAccount}
        open={selectedTx !== null}
        onClose={() => setSelectedTx(null)}
      />
    </div>
  );
}
