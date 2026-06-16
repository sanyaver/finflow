'use client';

import { useState, useEffect } from 'react';
import { Link2 } from 'lucide-react';
import type { SpendingByCategory } from '@/types';
import { formatCurrency } from '@/lib/utils';

const TAGLINES = [
  "Your wallet had a moment 💸",
  "Rent: 1, Savings: 0",
  "Spending like it's a sport 🏆",
  "You really said 'treat yourself' all month",
  "Budget? Never heard of her.",
];

interface SpendingWrappedCardProps {
  data: SpendingByCategory[];
  month: string;
  totalSpend: number;
}

export function SpendingWrappedCard({ data, month, totalSpend }: SpendingWrappedCardProps) {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setTaglineIndex(i => (i + 1) % TAGLINES.length);
        setVisible(true);
      }, 300);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const top3 = [...data]
    .filter(c => c.category !== 'Income')
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 3);

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden flex flex-col select-none"
      style={{
        aspectRatio: '9 / 16',
        background: 'linear-gradient(155deg, #1e1b4b 0%, #312e81 25%, #4c1d95 55%, #581c87 100%)',
      }}
    >
      {/* Decorative orbs */}
      <div
        className="absolute top-6 right-4 w-40 h-40 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.25) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-20 -left-6 w-36 h-36 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(129,140,248,0.2) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(196,181,253,0.08) 0%, transparent 70%)' }}
      />

      {/* Header */}
      <div className="relative flex items-center justify-between px-6 pt-6 pb-2">
        <span className="text-indigo-300 text-[10px] font-semibold tracking-[0.2em] uppercase">{month}</span>
        <span className="text-violet-300 text-[10px] font-bold tracking-[0.15em] uppercase">FinFlow</span>
      </div>

      {/* Divider */}
      <div className="mx-6 h-px bg-white/10" />

      {/* Center content */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-6 gap-5">
        {/* Total spent */}
        <div className="text-center">
          <p className="text-indigo-300/80 text-[9px] font-semibold uppercase tracking-[0.25em] mb-2">
            Total Spent This Month
          </p>
          <p
            className="text-white font-black leading-none"
            style={{ fontSize: 'clamp(2.2rem, 12cqi, 3.5rem)' }}
          >
            {formatCurrency(totalSpend)}
          </p>
        </div>

        {/* Tagline */}
        <p
          className="text-center text-violet-200 text-sm font-medium px-2 leading-snug transition-opacity duration-300"
          style={{ opacity: visible ? 1 : 0, minHeight: '2.5rem' }}
        >
          {TAGLINES[taglineIndex]}
        </p>

        {/* Top categories */}
        <div className="w-full">
          <p className="text-indigo-300/50 text-[9px] font-semibold uppercase tracking-[0.2em] text-center mb-3">
            Top Categories
          </p>
          <div className="flex flex-col gap-2">
            {top3.map((cat, i) => (
              <div
                key={cat.category}
                className="flex items-center gap-3 rounded-xl px-4 py-2.5"
                style={{ background: 'rgba(255,255,255,0.08)' }}
              >
                <span className="text-[10px] font-bold text-white/40 w-4">#{i + 1}</span>
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: cat.color }}
                />
                <span className="flex-1 text-xs font-semibold text-white">{cat.category}</span>
                <span className="text-xs font-bold text-white">{formatCurrency(cat.amount)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="relative px-6 pb-6">
        <button
          type="button"
          onClick={() => {}}
          className="w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white transition-colors"
          style={{ background: 'rgba(255,255,255,0.12)' }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.18)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
        >
          <Link2 className="w-4 h-4" />
          Copy Link
        </button>
        <p className="text-center text-indigo-300/40 text-[9px] mt-2 tracking-wider uppercase">
          Powered by FinFlow
        </p>
      </div>
    </div>
  );
}
