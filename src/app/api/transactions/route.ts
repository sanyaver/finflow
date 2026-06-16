import { NextRequest, NextResponse } from 'next/server';
import { mockTransactions } from '@/lib/mock-data';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category');
  const search = searchParams.get('search');
  const limit = parseInt(searchParams.get('limit') ?? '50', 10);

  let transactions = [...mockTransactions];

  if (category && category !== 'All') {
    transactions = transactions.filter((t) => t.category === category);
  }
  if (search) {
    transactions = transactions.filter((t) =>
      t.merchantName.toLowerCase().includes(search.toLowerCase())
    );
  }

  return NextResponse.json({ transactions: transactions.slice(0, limit), total: transactions.length });
}
