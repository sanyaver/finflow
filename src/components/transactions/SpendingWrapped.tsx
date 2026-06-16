'use client';

import { Share2 } from 'lucide-react';
import { CATEGORY_COLORS } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';
import type { SpendingByCategory } from '@/types';

const TAGLINES: Record<string, string> = {
  Dining: 'Dining is your love language',
  Shopping: 'Retail therapy is your cardio',
  Subscriptions: 'Streaming all day, every day',
  Rent: 'Home is where the money goes',
  Groceries: 'You are what you eat (and spend)',
  Transport: 'Going places, literally',
  Healthcare: 'Investing in yourself',
  Entertainment: 'Life is short, entertain it',
  Travel: 'Wanderlust on a budget',
  Other: 'Keeping the mystery alive',
  Income: 'Earning season never ends',
  Transfers: 'Money in motion',
};

interface Props {
  month: string;
  totalSpent: number;
  topCategories: SpendingByCategory[];
}

export function SpendingWrapped({ month, totalSpent, topCategories }: Props) {
  const top3 = topCategories.slice(0, 3);
  const topCategory = top3[0]?.category ?? 'Other';
  const tagline = TAGLINES[topCategory] ?? 'Balance is a lifestyle';

  function handleShare() {
    console.log('Share SpendingWrapped', { month, totalSpent, topCategories });
  }

  return (
    <div className="relative w-full" style={{ aspectRatio: '2 / 1' }}>
      <div className="absolute inset-0 rounded-2xl overflow-hidden bg-[#0a0a0f] border border-[#1e1e2e]">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/70 via-[#0a0a0f] to-purple-950/50" />
        <div className="absolute -top-10 -right-10 w-56 h-56 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-purple-600/10 rounded-full blur-3xl" />

        <div className="relative h-full flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-indigo-400 mb-0.5">
              Spending Wrapped
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{month}</h2>
          </div>

          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs text-[#6b6b80] mb-0.5">Total spent</p>
              <p className="text-3xl sm:text-4xl font-bold text-white tabular-nums">
                {formatCurrency(totalSpent)}
              </p>
              <p className="text-sm text-indigo-300 mt-1.5 italic">{tagline}</p>
            </div>

            <div className="flex flex-col gap-1.5 items-end shrink-0">
              {top3.map((cat) => {
                const color = CATEGORY_COLORS[cat.category] || '#94a3b8';
                return (
                  <div
                    key={cat.category}
                    className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
                    style={{ background: color + '25', color }}
                  >
                    <span>{cat.category}</span>
                    <span className="opacity-70">{formatCurrency(cat.amount)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-[10px] text-[#6b6b80] font-medium tracking-wide">
              FinFlow · finflow.app
            </p>
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 text-xs font-semibold text-indigo-300 border border-indigo-500/30 px-3 py-1.5 rounded-lg hover:bg-indigo-500/10 transition-colors"
            >
              <Share2 className="w-3 h-3" />
              Download / Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
