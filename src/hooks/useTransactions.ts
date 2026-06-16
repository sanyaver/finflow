import { useState, useMemo } from 'react';
import { mockTransactions } from '@/lib/mock-data';
import type { TransactionCategory } from '@/types';

export type SortBy = 'date' | 'amount' | 'merchant';

export function useTransactions() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<TransactionCategory | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortBy>('date');
  const [showRecurring, setShowRecurring] = useState(false);

  const transactions = useMemo(() => {
    const filtered = mockTransactions.filter((tx) => {
      const matchSearch = tx.merchantName.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === 'All' || tx.category === category;
      const matchRecurring = !showRecurring || tx.isRecurring;
      return matchSearch && matchCat && matchRecurring;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === 'amount') return Math.abs(b.amount) - Math.abs(a.amount);
      if (sortBy === 'merchant') return a.merchantName.localeCompare(b.merchantName);
      return 0;
    });
  }, [search, category, sortBy, showRecurring]);

  const totals = useMemo(() => {
    const spent = mockTransactions
      .filter((tx) => tx.amount < 0)
      .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);
    const income = mockTransactions
      .filter((tx) => tx.amount > 0)
      .reduce((sum, tx) => sum + tx.amount, 0);
    return { count: mockTransactions.length, spent, income };
  }, []);

  return { transactions, setSearch, setCategory, setSortBy, showRecurring, setShowRecurring, totals };
}
