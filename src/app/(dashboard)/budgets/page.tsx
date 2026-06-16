'use client';

import { mockBudgets, mockSavingsGoals, CATEGORY_COLORS } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { AlertTriangle, CheckCircle, Target, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BudgetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Budgets & Goals</h1>
          <p className="text-sm text-[#6b6b80] mt-0.5">June 2026 · 15 days remaining</p>
        </div>
        <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2 text-xs">
          <Plus className="w-3.5 h-3.5" />
          Add Budget
        </Button>
      </div>

      {/* Budget cards */}
      <div>
        <h2 className="text-sm font-semibold text-[#6b6b80] uppercase tracking-wider mb-3">Monthly Budgets</h2>
        <div className="grid grid-cols-2 gap-3">
          {mockBudgets.map((budget) => {
            const pct = Math.min((budget.currentSpend / budget.monthlyLimit) * 100, 100);
            const isOver = budget.currentSpend > budget.monthlyLimit;
            const isNear = pct >= 80 && !isOver;
            const remaining = budget.monthlyLimit - budget.currentSpend;
            const catColor = CATEGORY_COLORS[budget.category] || '#94a3b8';
            const daysElapsed = 15;
            const daysTotal = 30;
            const projectedSpend = (budget.currentSpend / daysElapsed) * daysTotal;

            return (
              <div key={budget.id} className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-4 hover:border-[#2a2a3e] transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: catColor }} />
                    <span className="text-sm font-semibold text-white">{budget.category}</span>
                  </div>
                  {isOver ? (
                    <span className="flex items-center gap-1 text-[10px] text-red-400 font-medium">
                      <AlertTriangle className="w-3 h-3" /> Over budget
                    </span>
                  ) : isNear ? (
                    <span className="flex items-center gap-1 text-[10px] text-amber-400 font-medium">
                      <AlertTriangle className="w-3 h-3" /> Near limit
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-medium">
                      <CheckCircle className="w-3 h-3" /> On track
                    </span>
                  )}
                </div>

                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-xl font-bold text-white">{formatCurrency(budget.currentSpend)}</span>
                  <span className="text-xs text-[#6b6b80]">of {formatCurrency(budget.monthlyLimit)}</span>
                </div>

                <Progress
                  value={pct}
                  className="h-1.5 bg-[#1e1e2e]"
                  style={{ '--progress-color': isOver ? '#ef4444' : isNear ? '#f59e0b' : catColor } as React.CSSProperties}
                />

                <div className="flex justify-between mt-2">
                  <span className="text-[10px] text-[#6b6b80]">
                    {isOver
                      ? `${formatCurrency(Math.abs(remaining))} over limit`
                      : `${formatCurrency(remaining)} left`
                    }
                  </span>
                  <span className="text-[10px] text-[#6b6b80]">
                    Projected: {formatCurrency(projectedSpend)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Savings Goals */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-[#6b6b80] uppercase tracking-wider">Savings Goals</h2>
          <Button variant="ghost" size="sm" className="text-xs text-indigo-400 hover:text-indigo-300 gap-1">
            <Plus className="w-3 h-3" /> Add Goal
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {mockSavingsGoals.map((goal) => {
            const pct = (goal.currentAmount / goal.targetAmount) * 100;
            const remaining = goal.targetAmount - goal.currentAmount;
            const monthsLeft = Math.ceil(remaining / goal.monthlyContribution);
            const targetDate = new Date(goal.targetDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

            return (
              <div key={goal.id} className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-indigo-400" />
                    <span className="text-sm font-semibold text-white">{goal.name}</span>
                  </div>
                  <span className="text-[10px] text-[#6b6b80]">by {targetDate}</span>
                </div>

                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-xl font-bold text-white">{formatCurrency(goal.currentAmount)}</span>
                  <span className="text-xs text-[#6b6b80]">of {formatCurrency(goal.targetAmount)}</span>
                </div>

                <Progress value={pct} className="h-2 bg-[#1e1e2e]" />

                <div className="flex justify-between mt-2">
                  <span className="text-[10px] text-emerald-400 font-medium">{pct.toFixed(0)}% complete</span>
                  <span className="text-[10px] text-[#6b6b80]">~{monthsLeft} months left</span>
                </div>

                <p className="text-[10px] text-[#6b6b80] mt-2 border-t border-[#1e1e2e] pt-2">
                  Saving {formatCurrency(goal.monthlyContribution)}/month
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
