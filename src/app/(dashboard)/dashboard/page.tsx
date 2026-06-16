'use client';

import { DollarSign, TrendingUp, TrendingDown, Wallet, Sparkles, ArrowRight, AlertTriangle } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { AccountCard } from '@/components/dashboard/AccountCard';
import { SpendingDonut } from '@/components/charts/SpendingDonut';
import { CashFlowChart } from '@/components/charts/CashFlowChart';
import { NetWorthChart } from '@/components/charts/NetWorthChart';
import {
  mockAccounts,
  mockSpendingByCategory,
  mockMonthlyFlow,
  mockNetWorthHistory,
  mockAIInsights,
  mockTransactions,
  getTotalAssets,
  getTotalLiabilities,
  getNetWorth,
} from '@/lib/mock-data';
import { formatCurrency, formatDate } from '@/lib/utils';
import Link from 'next/link';

export default function DashboardPage() {
  const totalAssets = getTotalAssets();
  const totalLiabilities = getTotalLiabilities();
  const netWorth = getNetWorth();
  const thisMonthSpend = mockSpendingByCategory
    .filter(c => c.category !== 'Income')
    .reduce((s, c) => s + c.amount, 0);
  const recentTransactions = mockTransactions.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Good morning, Sanya</h1>
        <p className="text-sm text-[#6b6b80] mt-0.5">Here&apos;s your financial snapshot for June 2026</p>
      </div>

      {/* AI Alert Banner */}
      {mockAIInsights[0] && (
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-amber-300">{mockAIInsights[0].title}</p>
            <p className="text-xs text-[#a0a0b8] mt-0.5">{mockAIInsights[0].body}</p>
          </div>
          <Link href="/insights" className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 flex-shrink-0">
            View <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Net Worth"
          value={netWorth}
          change={6.3}
          changeLabel="vs last month"
          icon={TrendingUp}
          iconColor="text-indigo-400"
        />
        <StatCard
          title="Total Assets"
          value={totalAssets}
          change={4.1}
          changeLabel="vs last month"
          icon={Wallet}
          iconColor="text-emerald-400"
        />
        <StatCard
          title="This Month Spend"
          value={thisMonthSpend}
          change={-8.2}
          changeLabel="vs last month"
          icon={DollarSign}
          iconColor="text-amber-400"
        />
        <StatCard
          title="Total Liabilities"
          value={totalLiabilities}
          change={-5.0}
          changeLabel="vs last month"
          icon={TrendingDown}
          iconColor="text-red-400"
          isNegative
        />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-3 gap-4">
        {/* Spending Breakdown */}
        <div className="col-span-2 bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Spending Breakdown</h2>
            <Link href="/transactions" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
              See all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <SpendingDonut data={mockSpendingByCategory} />
        </div>

        {/* Net Worth Mini */}
        <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-sm font-semibold text-white">Net Worth</h2>
            <Link href="/net-worth" className="text-xs text-indigo-400 hover:text-indigo-300">
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <p className="text-2xl font-bold text-white mb-1">{formatCurrency(netWorth)}</p>
          <p className="text-xs text-emerald-400 mb-4">↑ 6.3% this month</p>
          <NetWorthChart data={mockNetWorthHistory} height={150} />
        </div>
      </div>

      {/* Cash Flow + Accounts + Recent Transactions */}
      <div className="grid grid-cols-3 gap-4">
        {/* Cash Flow */}
        <div className="col-span-2 bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Cash Flow</h2>
            <div className="flex items-center gap-3 text-xs text-[#6b6b80]">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> Income</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" /> Expenses</span>
            </div>
          </div>
          <CashFlowChart data={mockMonthlyFlow} />
        </div>

        {/* Recent Transactions */}
        <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Recent</h2>
            <Link href="/transactions" className="text-xs text-indigo-400 hover:text-indigo-300">
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#1a1a25] flex items-center justify-center text-sm flex-shrink-0">
                  {tx.merchantName[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-white truncate">{tx.merchantName}</p>
                  <p className="text-[10px] text-[#6b6b80]">{formatDate(tx.date)}</p>
                </div>
                <span className={`text-xs font-semibold ${tx.amount > 0 ? 'text-emerald-400' : 'text-white'}`}>
                  {tx.amount > 0 ? '+' : ''}{formatCurrency(tx.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Accounts */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white">Connected Accounts</h2>
          <span className="text-xs text-[#6b6b80]">{mockAccounts.length} accounts synced</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {mockAccounts.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </div>
      </div>

      {/* AI Insights preview */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            AI Insights
          </h2>
          <Link href="/insights" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
            All insights <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {mockAIInsights.slice(1, 3).map((insight) => (
            <div key={insight.id} className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-4">
              <p className="text-xs font-semibold text-indigo-300 mb-1">{insight.title}</p>
              <p className="text-xs text-[#6b6b80] leading-relaxed">{insight.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
