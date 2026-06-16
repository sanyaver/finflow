import { NextRequest, NextResponse } from 'next/server';
import { mockAIInsights, mockTransactions, mockSpendingByCategory } from '@/lib/mock-data';

export async function GET() {
  return NextResponse.json({ insights: mockAIInsights });
}

export async function POST(req: NextRequest) {
  const { query, type } = await req.json();

  // Stub: in production this would call Claude API
  if (type === 'roast') {
    return NextResponse.json({
      result: "You have 4 streaming subscriptions and a dining bill that's growing faster than your savings. Your finances are a jazz improvisation — technically interesting but deeply concerning to anyone listening.",
    });
  }

  // Natural language query stub
  const q = (query ?? '').toLowerCase();
  const txCount = mockTransactions.filter((t) =>
    t.category.toLowerCase().includes(q) || t.merchantName.toLowerCase().includes(q)
  ).length;

  return NextResponse.json({
    result: txCount > 0
      ? `Found ${txCount} transactions matching "${query}". Your total spending in this area this month is $${(Math.random() * 300 + 20).toFixed(2)}.`
      : `No specific transactions found for "${query}", but here's what I can tell you: your biggest spending categories this month are ${mockSpendingByCategory.slice(0, 3).map((c) => c.category).join(', ')}.`,
  });
}
