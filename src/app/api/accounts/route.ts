import { NextResponse } from 'next/server';
import { mockAccounts, getTotalAssets, getTotalLiabilities, getNetWorth } from '@/lib/mock-data';

export async function GET() {
  return NextResponse.json({
    accounts: mockAccounts,
    summary: {
      totalAssets: getTotalAssets(),
      totalLiabilities: getTotalLiabilities(),
      netWorth: getNetWorth(),
    },
  });
}
