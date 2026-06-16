export type AccountType = 'checking' | 'savings' | 'credit' | 'investment' | 'loan';

export type TransactionCategory =
  | 'Rent'
  | 'Groceries'
  | 'Dining'
  | 'Transport'
  | 'Subscriptions'
  | 'Healthcare'
  | 'Entertainment'
  | 'Shopping'
  | 'Travel'
  | 'Transfers'
  | 'Income'
  | 'Other';

export interface Account {
  id: string;
  userId: string;
  institutionName: string;
  institutionLogo?: string;
  name: string;
  type: AccountType;
  balance: number;
  currency: string;
  lastSynced: string;
  mask: string; // last 4 digits
}

export interface Transaction {
  id: string;
  accountId: string;
  userId: string;
  date: string;
  amount: number; // negative = debit, positive = credit
  merchantName: string;
  merchantLogo?: string;
  category: TransactionCategory;
  originalCategory?: string;
  isRecurring: boolean;
  isPending: boolean;
  note?: string;
}

export interface Budget {
  id: string;
  userId: string;
  category: TransactionCategory;
  monthlyLimit: number;
  currentSpend: number;
  month: string; // "2026-06"
}

export interface SavingsGoal {
  id: string;
  userId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  monthlyContribution: number;
}

export interface NetWorthSnapshot {
  date: string;
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
}

export interface SpendingByCategory {
  category: TransactionCategory;
  amount: number;
  percentage: number;
  color: string;
  change?: number; // month-over-month % change
}

export interface MonthlyFlow {
  month: string;
  income: number;
  expenses: number;
  net: number;
}

export interface AIInsight {
  id: string;
  type: 'anomaly' | 'saving' | 'recap' | 'roast';
  title: string;
  body: string;
  category?: TransactionCategory;
  createdAt: string;
}
