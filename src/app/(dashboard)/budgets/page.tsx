'use client';

import { useState } from 'react';
import { mockBudgets, mockSavingsGoals, CATEGORY_COLORS } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { AlertTriangle, CheckCircle, Target, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import type { Budget, TransactionCategory } from '@/types';

const BUDGET_CATEGORIES: TransactionCategory[] = [
  'Dining',
  'Groceries',
  'Transport',
  'Subscriptions',
  'Entertainment',
  'Shopping',
  'Healthcare',
  'Travel',
  'Other',
];

const DAYS_ELAPSED = 15;
const DAYS_TOTAL = 30;

export default function BudgetsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [newCategory, setNewCategory] = useState<TransactionCategory>('Dining');
  const [newLimit, setNewLimit] = useState('');
  const [extraBudgets, setExtraBudgets] = useState<Budget[]>([]);

  const allBudgets = [...mockBudgets, ...extraBudgets];

  const handleAddBudget = () => {
    const limit = parseFloat(newLimit);
    if (!newCategory || !limit || limit <= 0) return;
    const budget: Budget = {
      id: `b_${Date.now()}`,
      userId: 'user_1',
      category: newCategory,
      monthlyLimit: limit,
      currentSpend: 0,
      month: '2026-06',
    };
    setExtraBudgets((prev) => [...prev, budget]);
    setNewLimit('');
    setNewCategory('Dining');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Budgets &amp; Goals</h1>
          <p className="text-sm text-[#6b6b80] mt-0.5">June 2026 · 15 days remaining</p>
        </div>
        <Button
          size="sm"
          onClick={() => setModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2 text-xs"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Budget
        </Button>
      </div>

      {/* Add Budget Modal */}
      <Dialog open={modalOpen} onOpenChange={(open) => setModalOpen(open)}>
        <DialogContent className="bg-[#12121a] border border-[#1e1e2e] text-white">
          <DialogHeader>
            <DialogTitle className="text-white">Add Budget</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="budget-category" className="text-sm text-[#a0a0b8]">
                Category
              </Label>
              <select
                id="budget-category"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as TransactionCategory)}
                className="w-full bg-[#1a1a25] border border-[#2a2a3e] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500/50"
              >
                {BUDGET_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-[#12121a]">
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget-limit" className="text-sm text-[#a0a0b8]">
                Monthly Limit ($)
              </Label>
              <Input
                id="budget-limit"
                type="number"
                min={1}
                value={newLimit}
                onChange={(e) => setNewLimit(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddBudget()}
                placeholder="e.g. 200"
                className="bg-[#1a1a25] border-[#2a2a3e] text-white placeholder:text-[#6b6b80] focus-visible:border-indigo-500/50"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setModalOpen(false)}
              className="text-[#a0a0b8] hover:text-white"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddBudget}
              disabled={!newLimit || parseFloat(newLimit) <= 0}
              className="bg-indigo-600 hover:bg-indigo-500 text-white"
            >
              Add Budget
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Budget cards */}
      <div>
        <h2 className="text-sm font-semibold text-[#6b6b80] uppercase tracking-wider mb-3">
          Monthly Budgets
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {allBudgets.map((budget) => {
            const pct = Math.min((budget.currentSpend / budget.monthlyLimit) * 100, 100);
            const isOver = budget.currentSpend > budget.monthlyLimit;
            const isNear = pct >= 80 && !isOver;
            const remaining = budget.monthlyLimit - budget.currentSpend;
            const catColor = CATEGORY_COLORS[budget.category] || '#94a3b8';
            const projectedSpend = (budget.currentSpend / DAYS_ELAPSED) * DAYS_TOTAL;

            return (
              <div
                key={budget.id}
                className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-4 hover:border-[#2a2a3e] transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ background: catColor }}
                    />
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
                  <span className="text-xl font-bold text-white">
                    {formatCurrency(budget.currentSpend)}
                  </span>
                  <span className="text-xs text-[#6b6b80]">
                    of {formatCurrency(budget.monthlyLimit)}
                  </span>
                </div>

                <Progress
                  value={pct}
                  className="h-1.5 bg-[#1e1e2e]"
                  style={
                    {
                      '--progress-color': isOver ? '#ef4444' : isNear ? '#f59e0b' : catColor,
                    } as React.CSSProperties
                  }
                />

                <div className="flex justify-between mt-2 mb-3">
                  <span className="text-[10px] text-[#6b6b80]">
                    {isOver
                      ? `${formatCurrency(Math.abs(remaining))} over limit`
                      : `${formatCurrency(remaining)} left`}
                  </span>
                  <span className="text-[10px] text-[#6b6b80]">
                    Projected: {formatCurrency(projectedSpend)}
                  </span>
                </div>

                {/* Month timeline sparkline */}
                <div className="border-t border-[#1e1e2e] pt-2">
                  <div className="flex gap-px">
                    {Array.from({ length: DAYS_TOTAL }, (_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-sm ${
                          i < DAYS_ELAPSED ? 'bg-indigo-500/50' : 'bg-[#1e1e2e]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] text-[#6b6b80] mt-1">
                    Day {DAYS_ELAPSED} of {DAYS_TOTAL}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Savings Goals */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-[#6b6b80] uppercase tracking-wider">
            Savings Goals
          </h2>
          <Button
            variant="ghost"
            size="sm"
            className="text-xs text-indigo-400 hover:text-indigo-300 gap-1"
          >
            <Plus className="w-3 h-3" /> Add Goal
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {mockSavingsGoals.map((goal) => {
            const pct = (goal.currentAmount / goal.targetAmount) * 100;
            const remaining = goal.targetAmount - goal.currentAmount;
            const monthsLeft = Math.ceil(remaining / goal.monthlyContribution);
            const daysUntilGoal = Math.ceil(remaining / (goal.monthlyContribution / 30));
            const targetDate = new Date(goal.targetDate).toLocaleDateString('en-US', {
              month: 'long',
              year: 'numeric',
            });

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
                  <span className="text-xl font-bold text-white">
                    {formatCurrency(goal.currentAmount)}
                  </span>
                  <span className="text-xs text-[#6b6b80]">
                    of {formatCurrency(goal.targetAmount)}
                  </span>
                </div>

                <Progress value={pct} className="h-2 bg-[#1e1e2e]" />

                <div className="flex justify-between mt-2">
                  <span className="text-[10px] text-emerald-400 font-medium">
                    {pct.toFixed(0)}% complete
                  </span>
                  <span className="text-[10px] text-[#6b6b80]">~{monthsLeft} months left</span>
                </div>

                <p className="text-[10px] text-[#6b6b80] mt-2 border-t border-[#1e1e2e] pt-2">
                  Saving {formatCurrency(goal.monthlyContribution)}/month
                </p>
                <p className="text-[10px] text-indigo-400 mt-1">
                  ~{daysUntilGoal} days at current pace
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
