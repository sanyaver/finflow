import type {
  Account,
  Transaction,
  Budget,
  SavingsGoal,
  NetWorthSnapshot,
  SpendingByCategory,
  MonthlyFlow,
  AIInsight,
} from '@/types';

export const CATEGORY_COLORS: Record<string, string> = {
  Rent: '#6366f1',
  Groceries: '#22c55e',
  Dining: '#f59e0b',
  Transport: '#3b82f6',
  Subscriptions: '#a855f7',
  Healthcare: '#ef4444',
  Entertainment: '#ec4899',
  Shopping: '#14b8a6',
  Travel: '#f97316',
  Transfers: '#64748b',
  Income: '#10b981',
  Other: '#94a3b8',
};

export const mockAccounts: Account[] = [
  {
    id: 'acc_1',
    userId: 'user_1',
    institutionName: 'Chase',
    name: 'Chase Total Checking',
    type: 'checking',
    balance: 4823.17,
    currency: 'USD',
    lastSynced: '2026-06-15T10:00:00Z',
    mask: '4892',
  },
  {
    id: 'acc_2',
    userId: 'user_1',
    institutionName: 'Chase',
    name: 'Chase Savings',
    type: 'savings',
    balance: 12450.00,
    currency: 'USD',
    lastSynced: '2026-06-15T10:00:00Z',
    mask: '3341',
  },
  {
    id: 'acc_3',
    userId: 'user_1',
    institutionName: 'American Express',
    name: 'Amex Gold Card',
    type: 'credit',
    balance: -2341.88,
    currency: 'USD',
    lastSynced: '2026-06-15T10:00:00Z',
    mask: '1005',
  },
  {
    id: 'acc_4',
    userId: 'user_1',
    institutionName: 'Fidelity',
    name: 'Fidelity Brokerage',
    type: 'investment',
    balance: 34782.50,
    currency: 'USD',
    lastSynced: '2026-06-15T10:00:00Z',
    mask: '7729',
  },
];

export const mockTransactions: Transaction[] = [
  { id: 't1', accountId: 'acc_1', userId: 'user_1', date: '2026-06-14', amount: -4.75, merchantName: 'Blue Bottle Coffee', category: 'Dining', isRecurring: false, isPending: false },
  { id: 't2', accountId: 'acc_3', userId: 'user_1', date: '2026-06-14', amount: -67.43, merchantName: 'Whole Foods', category: 'Groceries', isRecurring: false, isPending: false },
  { id: 't3', accountId: 'acc_3', userId: 'user_1', date: '2026-06-13', amount: -15.99, merchantName: 'Netflix', category: 'Subscriptions', isRecurring: true, isPending: false },
  { id: 't4', accountId: 'acc_1', userId: 'user_1', date: '2026-06-13', amount: -52.10, merchantName: 'Uber', category: 'Transport', isRecurring: false, isPending: false },
  { id: 't5', accountId: 'acc_1', userId: 'user_1', date: '2026-06-12', amount: -142.00, merchantName: 'Sweetgreen', category: 'Dining', isRecurring: false, isPending: false },
  { id: 't6', accountId: 'acc_3', userId: 'user_1', date: '2026-06-12', amount: -13.99, merchantName: 'Spotify', category: 'Subscriptions', isRecurring: true, isPending: false },
  { id: 't7', accountId: 'acc_1', userId: 'user_1', date: '2026-06-11', amount: -2800.00, merchantName: 'Landlord', category: 'Rent', isRecurring: true, isPending: false },
  { id: 't8', accountId: 'acc_3', userId: 'user_1', date: '2026-06-10', amount: -89.00, merchantName: 'CVS Pharmacy', category: 'Healthcare', isRecurring: false, isPending: false },
  { id: 't9', accountId: 'acc_3', userId: 'user_1', date: '2026-06-10', amount: -234.50, merchantName: 'Zara', category: 'Shopping', isRecurring: false, isPending: false },
  { id: 't10', accountId: 'acc_1', userId: 'user_1', date: '2026-06-09', amount: 7500.00, merchantName: 'Acme Corp Payroll', category: 'Income', isRecurring: true, isPending: false },
  { id: 't11', accountId: 'acc_3', userId: 'user_1', date: '2026-06-09', amount: -18.99, merchantName: 'Hulu', category: 'Subscriptions', isRecurring: true, isPending: false },
  { id: 't12', accountId: 'acc_3', userId: 'user_1', date: '2026-06-08', amount: -32.00, merchantName: 'AMC Theaters', category: 'Entertainment', isRecurring: false, isPending: false },
  { id: 't13', accountId: 'acc_1', userId: 'user_1', date: '2026-06-07', amount: -124.30, merchantName: 'Delta Airlines', category: 'Travel', isRecurring: false, isPending: false },
  { id: 't14', accountId: 'acc_1', userId: 'user_1', date: '2026-06-06', amount: -56.78, merchantName: 'Trader Joe\'s', category: 'Groceries', isRecurring: false, isPending: false },
  { id: 't15', accountId: 'acc_3', userId: 'user_1', date: '2026-06-05', amount: -19.99, merchantName: 'Disney+', category: 'Subscriptions', isRecurring: true, isPending: false },
  { id: 't16', accountId: 'acc_1', userId: 'user_1', date: '2026-06-04', amount: -88.40, merchantName: 'Chipotle', category: 'Dining', isRecurring: false, isPending: false },
  { id: 't17', accountId: 'acc_3', userId: 'user_1', date: '2026-06-03', amount: -14.99, merchantName: 'Amazon Prime', category: 'Subscriptions', isRecurring: true, isPending: false },
  { id: 't18', accountId: 'acc_1', userId: 'user_1', date: '2026-06-02', amount: -25.00, merchantName: 'Lyft', category: 'Transport', isRecurring: false, isPending: false },
  { id: 't19', accountId: 'acc_3', userId: 'user_1', date: '2026-06-01', amount: -380.00, merchantName: 'Apple Store', category: 'Shopping', isRecurring: false, isPending: false },
  { id: 't20', accountId: 'acc_1', userId: 'user_1', date: '2026-05-30', amount: -11.00, merchantName: 'Blue Bottle Coffee', category: 'Dining', isRecurring: false, isPending: false },
];

export const mockBudgets: Budget[] = [
  { id: 'b1', userId: 'user_1', category: 'Dining', monthlyLimit: 300, currentSpend: 234.75, month: '2026-06' },
  { id: 'b2', userId: 'user_1', category: 'Groceries', monthlyLimit: 400, currentSpend: 124.21, month: '2026-06' },
  { id: 'b3', userId: 'user_1', category: 'Transport', monthlyLimit: 150, currentSpend: 77.10, month: '2026-06' },
  { id: 'b4', userId: 'user_1', category: 'Subscriptions', monthlyLimit: 80, currentSpend: 82.96, month: '2026-06' },
  { id: 'b5', userId: 'user_1', category: 'Entertainment', monthlyLimit: 100, currentSpend: 32.00, month: '2026-06' },
  { id: 'b6', userId: 'user_1', category: 'Shopping', monthlyLimit: 200, currentSpend: 614.50, month: '2026-06' },
];

export const mockSavingsGoals: SavingsGoal[] = [
  { id: 'sg1', userId: 'user_1', name: 'Japan Trip', targetAmount: 5000, currentAmount: 1850, targetDate: '2026-12-01', monthlyContribution: 520 },
  { id: 'sg2', userId: 'user_1', name: 'Emergency Fund', targetAmount: 15000, currentAmount: 12450, targetDate: '2026-09-01', monthlyContribution: 850 },
];

export const mockNetWorthHistory: NetWorthSnapshot[] = [
  { date: '2025-12-01', totalAssets: 42000, totalLiabilities: 3100, netWorth: 38900 },
  { date: '2026-01-01', totalAssets: 43500, totalLiabilities: 2900, netWorth: 40600 },
  { date: '2026-02-01', totalAssets: 44800, totalLiabilities: 2700, netWorth: 42100 },
  { date: '2026-03-01', totalAssets: 46200, totalLiabilities: 3200, netWorth: 43000 },
  { date: '2026-04-01', totalAssets: 47500, totalLiabilities: 2800, netWorth: 44700 },
  { date: '2026-05-01', totalAssets: 49100, totalLiabilities: 2500, netWorth: 46600 },
  { date: '2026-06-01', totalAssets: 52055, totalLiabilities: 2342, netWorth: 49713 },
];

export const mockSpendingByCategory: SpendingByCategory[] = [
  { category: 'Rent', amount: 2800, percentage: 62.1, color: CATEGORY_COLORS.Rent, change: 0 },
  { category: 'Dining', amount: 234.75, percentage: 5.2, color: CATEGORY_COLORS.Dining, change: 18 },
  { category: 'Shopping', amount: 614.50, percentage: 13.6, color: CATEGORY_COLORS.Shopping, change: 43 },
  { category: 'Groceries', amount: 124.21, percentage: 2.8, color: CATEGORY_COLORS.Groceries, change: -5 },
  { category: 'Subscriptions', amount: 82.96, percentage: 1.8, color: CATEGORY_COLORS.Subscriptions, change: 4 },
  { category: 'Transport', amount: 77.10, percentage: 1.7, color: CATEGORY_COLORS.Transport, change: -12 },
  { category: 'Healthcare', amount: 89.00, percentage: 2.0, color: CATEGORY_COLORS.Healthcare, change: 0 },
  { category: 'Entertainment', amount: 32.00, percentage: 0.7, color: CATEGORY_COLORS.Entertainment, change: -30 },
  { category: 'Travel', amount: 124.30, percentage: 2.8, color: CATEGORY_COLORS.Travel, change: 100 },
];

export const mockMonthlyFlow: MonthlyFlow[] = [
  { month: 'Jan', income: 7500, expenses: 4200, net: 3300 },
  { month: 'Feb', income: 7500, expenses: 3900, net: 3600 },
  { month: 'Mar', income: 8200, expenses: 4800, net: 3400 },
  { month: 'Apr', income: 7500, expenses: 4100, net: 3400 },
  { month: 'May', income: 7500, expenses: 5200, net: 2300 },
  { month: 'Jun', income: 7500, expenses: 4178, net: 3322 },
];

export const mockAIInsights: AIInsight[] = [
  {
    id: 'ai1',
    type: 'anomaly',
    title: 'Shopping spike detected',
    body: 'You\'ve spent $614 on shopping this month — 3x your usual $200 budget. The Apple Store purchase on June 1 accounts for 62% of that.',
    category: 'Shopping',
    createdAt: '2026-06-15T08:00:00Z',
  },
  {
    id: 'ai2',
    type: 'saving',
    title: '4 streaming subscriptions, $67.96/month',
    body: 'You\'re paying for Netflix, Spotify, Hulu, Disney+, and Amazon Prime. Based on your watch history patterns, you haven\'t used Hulu in over 60 days.',
    category: 'Subscriptions',
    createdAt: '2026-06-15T08:00:00Z',
  },
  {
    id: 'ai3',
    type: 'anomaly',
    title: 'Subscriptions over budget',
    body: 'You\'ve exceeded your $80 subscription budget by $2.96. Consider canceling one streaming service to stay on track.',
    category: 'Subscriptions',
    createdAt: '2026-06-15T08:00:00Z',
  },
  {
    id: 'ai4',
    type: 'recap',
    title: 'Weekly recap: June 9–15',
    body: 'You spent $485 this week. Biggest categories: Groceries ($67), Dining ($147), Coffee ($5). You\'re on track to come in under your monthly budget.',
    createdAt: '2026-06-15T08:00:00Z',
  },
];

export const getTotalAssets = () =>
  mockAccounts.filter(a => a.balance > 0).reduce((sum, a) => sum + a.balance, 0);

export const getTotalLiabilities = () =>
  Math.abs(mockAccounts.filter(a => a.balance < 0).reduce((sum, a) => sum + a.balance, 0));

export const getNetWorth = () => getTotalAssets() - getTotalLiabilities();
