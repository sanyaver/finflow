import { TrendingDown, ShoppingBag, LayoutGrid, CalendarCheck } from 'lucide-react';
import { mockTransactions } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

const WEEK_START = '2026-06-09';
const WEEK_END = '2026-06-15';
const DAILY_THRESHOLD = 200;

function computeWeeklyStats() {
  const expenses = mockTransactions.filter(
    (t) => t.date >= WEEK_START && t.date <= WEEK_END && t.amount < 0
  );

  const totalSpent = expenses.reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const biggest = expenses.reduce(
    (max, t) => (Math.abs(t.amount) > Math.abs(max.amount) ? t : max),
    expenses[0]
  );

  const categories = new Set(expenses.map((t) => t.category));

  const byDay: Record<string, number> = {};
  expenses.forEach((t) => {
    byDay[t.date] = (byDay[t.date] ?? 0) + Math.abs(t.amount);
  });

  let daysUnder = 0;
  const cur = new Date(WEEK_START);
  const end = new Date(WEEK_END);
  while (cur <= end) {
    const key = cur.toISOString().slice(0, 10);
    if ((byDay[key] ?? 0) < DAILY_THRESHOLD) daysUnder++;
    cur.setDate(cur.getDate() + 1);
  }

  return {
    totalSpent,
    biggestMerchant: biggest?.merchantName ?? '—',
    biggestAmount: biggest ? Math.abs(biggest.amount) : 0,
    categoriesUsed: categories.size,
    daysUnder,
  };
}

const stats = computeWeeklyStats();

const TILES = [
  {
    label: 'Total Spent',
    value: formatCurrency(stats.totalSpent),
    sub: 'Jun 9–15',
    Icon: TrendingDown,
  },
  {
    label: 'Biggest Purchase',
    value: formatCurrency(stats.biggestAmount),
    sub: stats.biggestMerchant,
    Icon: ShoppingBag,
  },
  {
    label: 'Categories Used',
    value: String(stats.categoriesUsed),
    sub: 'spending areas',
    Icon: LayoutGrid,
  },
  {
    label: 'Days on Track',
    value: `${stats.daysUnder}/7`,
    sub: `under $${DAILY_THRESHOLD}/day`,
    Icon: CalendarCheck,
  },
] as const;

export function WeeklyDigest() {
  return (
    <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5">
      <h2 className="text-sm font-semibold text-white mb-4">Your week in numbers</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {TILES.map(({ label, value, sub, Icon }) => (
          <div key={label} className="bg-[#0a0a0f] rounded-lg p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <Icon className="w-3.5 h-3.5 text-[#6b6b80]" />
              <span className="text-[10px] text-[#6b6b80] uppercase tracking-wide">{label}</span>
            </div>
            <p className="text-xl font-bold text-indigo-400 tabular-nums">{value}</p>
            <p className="text-[10px] text-[#6b6b80] mt-0.5 truncate">{sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
