# FinFlow — CLAUDE.md

## Stack
- **Framework**: Next.js 15 (App Router, `src/` directory, TypeScript strict)
- **Styling**: Tailwind CSS v4 + shadcn/ui (slate base, dark-first)
- **Charts**: Recharts (ResponsiveContainer wrappers only)
- **State**: React local state + fetch (no Redux, no Zustand yet)
- **Data**: All mocked in `src/lib/mock-data.ts` — no real DB in this session
- **Auth**: Stubbed (no Clerk yet — skip auth gates for now)
- **AI**: API routes stub Claude calls; `src/app/api/insights/route.ts`

## File Structure Conventions
```
src/
  app/
    (dashboard)/          ← all authed pages live here
      layout.tsx          ← sidebar + topbar shell (DO NOT touch)
      dashboard/page.tsx  ← main overview (Thread 1 owns)
      transactions/       ← Thread 2 owns
      budgets/            ← Thread 3 owns
      insights/           ← Thread 3 owns
      net-worth/          ← Thread 2 owns
    api/                  ← REST API routes
      transactions/       ← Thread 2 owns
      accounts/           ← Thread 2 owns
      insights/           ← Thread 3 owns
    globals.css           ← DO NOT touch, layout only
    layout.tsx            ← root layout, DO NOT touch
  components/
    ui/                   ← shadcn only, DO NOT add custom files here
    dashboard/            ← layout-level components (Sidebar, TopBar, StatCard, AccountCard)
    charts/               ← all Recharts wrappers (SpendingDonut, CashFlowChart, NetWorthChart)
    transactions/         ← Thread 2 owns
    ai/                   ← Thread 3 owns
  lib/
    utils.ts              ← cn(), formatCurrency(), formatDate(), formatPercent()
    mock-data.ts          ← ALL mock data lives here — import from here, never hardcode inline
  types/
    index.ts              ← ALL shared TypeScript types — never duplicate
  hooks/                  ← custom React hooks (useTransactions, etc.)
```

## What Each Thread Owns

**Thread 1 (Dashboard UI)** — Already bootstrapped by Claude Code main agent
- `src/app/(dashboard)/dashboard/page.tsx` — main overview page ✅
- `src/components/dashboard/` — StatCard, AccountCard, Sidebar, TopBar ✅
- `src/components/charts/` — SpendingDonut, CashFlowChart, NetWorthChart ✅
- **Your job**: Polish animations, add a "Spending Wrapped" share card component, improve mobile layout

**Thread 2 (Data + Transactions)** — START HERE
- `src/app/(dashboard)/transactions/page.tsx` — already exists, enhance it
- `src/app/(dashboard)/net-worth/page.tsx` — already exists, enhance it
- `src/app/api/transactions/route.ts`, `src/app/api/accounts/route.ts` ✅
- `src/hooks/useTransactions.ts` — create this custom hook
- `src/components/transactions/TransactionRow.tsx` — extracted row component
- `src/components/transactions/RecurringBadge.tsx`
- Add filtering, sorting, and search to transactions page
- Add "Spending Wrapped" export card to net-worth page

**Thread 3 (AI + Budgets)** — START HERE
- `src/app/(dashboard)/budgets/page.tsx` — already exists, enhance it
- `src/app/(dashboard)/insights/page.tsx` — already exists, add more functionality
- `src/app/api/insights/route.ts` ✅
- `src/components/ai/InsightCard.tsx`
- `src/components/ai/RoastCard.tsx`
- `src/components/ai/QueryInterface.tsx`
- Wire up real fetch calls to the API routes from the insights page
- Add animated loading states
- Implement the weekly digest view

## Shared Types — NEVER duplicate, always import from `@/types`
```ts
Account, Transaction, Budget, SavingsGoal,
NetWorthSnapshot, SpendingByCategory, MonthlyFlow, AIInsight,
TransactionCategory, AccountType
```

## Shared Utilities — import from `@/lib/utils`
- `cn()` — className merge
- `formatCurrency(amount)` — "$1,234.56"
- `formatDate(dateStr)` — "Jun 15"
- `formatPercent(value)` — "+6.3%"

## Mock Data — import from `@/lib/mock-data`
- `mockAccounts`, `mockTransactions`, `mockBudgets`, `mockSavingsGoals`
- `mockNetWorthHistory`, `mockSpendingByCategory`, `mockMonthlyFlow`, `mockAIInsights`
- `CATEGORY_COLORS` — consistent color map for all categories
- `getTotalAssets()`, `getTotalLiabilities()`, `getNetWorth()`

## Design System
- Background: `#0a0a0f`, Cards: `#12121a`, Borders: `#1e1e2e`
- Primary: `indigo-600 (#6366f1)`, Success: `emerald-400 (#34d399)`, Error: `red-400 (#f87171)`
- Text primary: white, secondary: `#a0a0b8`, muted: `#6b6b80`
- Border radius: `rounded-xl` for cards, `rounded-lg` for inputs
- All cards have `hover:border-[#2a2a3e] transition-colors`

## DO NOT
- Add real auth — stub it
- Add a real database — use mock-data.ts
- Install new chart libraries — use Recharts only
- Add animations with framer-motion yet — CSS transitions only for now
- Create files in `src/components/ui/` — that's shadcn territory
- Duplicate type definitions
- Add comments explaining what code does

## Running the app
```bash
cd /Users/apple/finflow
npm run dev
# → http://localhost:3000 (redirects to /dashboard)
```

## Git workflow
- Commit small, atomic, working chunks
- Branch from main if experimenting
- Never commit broken builds
