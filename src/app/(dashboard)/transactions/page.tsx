'use client';

import { useState } from 'react';
import { mockTransactions, mockAccounts, CATEGORY_COLORS } from '@/lib/mock-data';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Search, Filter, RefreshCw } from 'lucide-react';
import type { TransactionCategory } from '@/types';

const CATEGORIES: TransactionCategory[] = [
  'Rent', 'Groceries', 'Dining', 'Transport', 'Subscriptions',
  'Healthcare', 'Entertainment', 'Shopping', 'Travel', 'Income', 'Other',
];

export default function TransactionsPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered = mockTransactions.filter((tx) => {
    const matchSearch = tx.merchantName.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === 'All' || tx.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-white">Transactions</h1>
        <p className="text-sm text-[#6b6b80] mt-0.5">
          {mockTransactions.length} transactions · Last synced just now
        </p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#6b6b80]" />
          <input
            type="text"
            placeholder="Search merchants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#12121a] border border-[#1e1e2e] rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder:text-[#6b6b80] focus:outline-none focus:border-indigo-500/50"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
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
          {filtered.map((tx) => {
            const account = mockAccounts.find((a) => a.id === tx.accountId);
            const catColor = CATEGORY_COLORS[tx.category] || '#94a3b8';
            return (
              <div key={tx.id} className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-3.5 hover:bg-[#1a1a25] transition-colors items-center">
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
                      {tx.isRecurring && <span className="ml-2 text-indigo-400 font-medium">· Recurring</span>}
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
                <span className={`text-sm font-semibold text-right tabular-nums ${tx.amount > 0 ? 'text-emerald-400' : 'text-white'}`}>
                  {tx.amount > 0 ? '+' : ''}{formatCurrency(Math.abs(tx.amount))}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
