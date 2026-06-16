'use client';

import { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Wallet, Sparkles, ArrowRight, AlertTriangle, X, Share2 } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { AccountCard } from '@/components/dashboard/AccountCard';
import { SpendingDonut } from '@/components/charts/SpendingDonut';
import { CashFlowChart } from '@/components/charts/CashFlowChart';
import { NetWorthChart } from '@/components/charts/NetWorthChart';
import { SpendingWrappedCard } from '@/components/dashboard/SpendingWrappedCard';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog';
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

const NET_WORTH_SPARKLINE = [100, 120, 115, 130, 125, 140, 150];

type FlowPeriod = 'this' | 'last';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function DashboardPage() {
  const [alertDismissed, setAlertDismissed] = useState(false);
  const [flowPeriod, setFlowPeriod] = useState<FlowPeriod>('this');
  const [greeting, setGreeting] = useState('Good morning');

  useEffect(() => {
    setGreeting(getGreeting());
  }, []);

  const totalAssets = getTotalAssets();
  const totalLiabilities = getTotalLiabilities();
  const netWorth = getNetWorth();
  const thisMonthSpend = mockSpendingByCategory
    .filter(c => c.category !== 'Income')
    .reduce((s, c) => s + c.amount, 0);
  const recentTransactions = mockTransactions.slice(0, 5);

  const lastMonthFlow = mockMonthlyFlow.slice(0, -1);
  const displayFlow = flowPeriod === 'this' ? mockMonthlyFlow : lastMonthFlow;

  return (
    <div className="space-y-6 max-w-[1280px]">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">{greeting}, Sanya</h1>
        <p className="text-sm text-[#6b6b80] mt-0.5">Here&apos;s your financial snapshot for June 2026</p>
      </div>

      {/* AI Alert Banner */}
      {!alertDismissed && mockAIInsights[0] && (
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-amber-300">{mockAIInsights[0].title}</p>
            <p className="text-xs text-[#a0a0b8] mt-0.5">{mockAIInsights[0].body}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Link href="/insights" className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1">
              View <ArrowRight className="w-3 h-3" />
            </Link>
            <button
              type="button"
              onClick={() => setAlertDismissed(true)}
              className="text-[#6b6b80] hover:text-white transition-colors p-0.5 rounded"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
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
          sparkline={NET_WORTH_SPARKLINE}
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

      {/* Cash Flow + Recent Transactions */}
      <div className="grid grid-cols-3 gap-4">
        {/* Cash Flow */}
        <div className="col-span-2 bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Cash Flow</h2>
            <div className="flex items-center gap-3">
              {/* This month / Last month toggle */}
              <div className="flex items-center bg-[#1a1a25] rounded-lg p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setFlowPeriod('this')}
                  className={`px-2.5 py-1 rounded-md transition-colors font-medium ${
                    flowPeriod === 'this'
                      ? 'bg-indigo-600 text-white'
                      : 'text-[#6b6b80] hover:text-white'
                  }`}
                >
                  This month
                </button>
                <button
                  type="button"
                  onClick={() => setFlowPeriod('last')}
                  className={`px-2.5 py-1 rounded-md transition-colors font-medium ${
                    flowPeriod === 'last'
                      ? 'bg-indigo-600 text-white'
                      : 'text-[#6b6b80] hover:text-white'
                  }`}
                >
                  Last month
                </button>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#6b6b80]">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> Income</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" /> Expenses</span>
              </div>
            </div>
          </div>
          <CashFlowChart data={displayFlow} />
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

      {/* Share Your Month */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Share2 className="w-4 h-4 text-violet-400" />
            Share Your Month
          </h2>
        </div>
        <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5 flex items-center gap-6">
          {/* Mini preview */}
          <div
            className="flex-shrink-0 rounded-xl overflow-hidden"
            style={{ width: '90px', height: '160px' }}
          >
            <div style={{ transform: 'scale(0.30)', transformOrigin: 'top left', width: '300px' }}>
              <SpendingWrappedCard
                data={mockSpendingByCategory}
                month="June 2026"
                totalSpend={4178}
              />
            </div>
          </div>

          {/* Text + CTA */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white mb-1">June 2026 Wrapped</p>
            <p className="text-xs text-[#6b6b80] leading-relaxed mb-4">
              Your month at a glance — top categories, total spending, and the receipts. Share it or keep it between you and your wallet.
            </p>
            <Dialog>
              <DialogTrigger
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg px-3 py-2 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                View Full Card
              </DialogTrigger>
              <DialogContent
                className="p-0 border-0 bg-transparent shadow-none max-w-xs overflow-visible"
                showCloseButton={false}
              >
                <div className="relative">
                  <SpendingWrappedCard
                    data={mockSpendingByCategory}
                    month="June 2026"
                    totalSpend={4178}
                  />
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
}
