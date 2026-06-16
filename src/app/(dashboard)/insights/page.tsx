'use client';

import { useState } from 'react';
import { mockAIInsights } from '@/lib/mock-data';
import { Sparkles, Flame, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { InsightCard } from '@/components/ai/InsightCard';
import { WeeklyDigest } from '@/components/ai/WeeklyDigest';
import { AnomalyAlert } from '@/components/ai/AnomalyAlert';

const SUGGESTED_QUESTIONS = [
  'How much did I spend on dining?',
  'What are my subscriptions?',
  'Show my biggest purchase',
] as const;

const ROAST_RESPONSES = [
  "Oh honey. You spent $614 on shopping in half a month? Your credit card is working harder than you are. At this rate, you'll have a closet full of clothes and zero for retirement. Stunning.",
  "Four streaming subscriptions? Let me get this straight — you're paying Netflix, Hulu, Disney+, AND Amazon Prime, but you've been 'too busy' to watch half of them. That's not self-care, that's subscription hoarding.",
  "Your dining spend is up 18% month-over-month. I'd say 'treat yourself,' but at $234 for half a month, you're treating everyone at the restaurant except your savings account.",
  "The good news: your net worth is up 6.3% and you're making real progress. The bad news: your shopping category wants a word. The word is 'why.'",
];

async function fetchQueryResult(query: string): Promise<string> {
  const res = await fetch('/api/insights', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  if (!res.ok) throw new Error('API error');
  const data = await res.json();
  return data.result as string;
}

function simulateQueryResult(query: string): string {
  const q = query.toLowerCase();
  if (q.includes('uber') || q.includes('transport') || q.includes('lyft')) {
    return "You spent $77.10 on transport this month: $52.10 on Uber (June 13) and $25.00 on Lyft (June 2). That's 1.7% of your total spend and under your $150 budget. Last month you spent $87.40 on transport.";
  }
  if (q.includes('dining') || q.includes('food') || q.includes('restaurant')) {
    return "You've spent $234.75 on dining this month across 4 transactions. Sweetgreen ($142) is your biggest hit, followed by Chipotle ($88.40) and Blue Bottle Coffee ($4.75). You're at 78% of your $300 dining budget with 15 days left.";
  }
  if (q.includes('subscription') || q.includes('netflix') || q.includes('spotify')) {
    return 'You have 5 active subscriptions totaling $82.96/month: Netflix ($15.99), Spotify ($13.99), Hulu ($18.99), Disney+ ($19.99), Amazon Prime ($14.99). This slightly exceeds your $80 budget.';
  }
  if (q.includes('biggest') || q.includes('largest') || q.includes('purchase')) {
    return "Your biggest purchase this month was $380 at Apple Store (June 1), followed by $2,800 rent (June 11) and $234.50 at Zara (June 10). The Apple Store purchase single-handedly pushed your Shopping category 207% over budget.";
  }
  return `Based on your transaction history for "${query}": I found relevant spending patterns. Your total in this area over the last 30 days is approximately $${(Math.random() * 200 + 20).toFixed(2)}, which represents a change from your typical baseline.`;
}

export default function InsightsPage() {
  const [query, setQuery] = useState('');
  const [queryResult, setQueryResult] = useState('');
  const [roastResult, setRoastResult] = useState('');
  const [loadingQuery, setLoadingQuery] = useState(false);
  const [loadingRoast, setLoadingRoast] = useState(false);
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());

  const performQuery = async (q: string) => {
    if (!q.trim()) return;
    setLoadingQuery(true);
    try {
      const result = await fetchQueryResult(q);
      setQueryResult(result);
    } catch {
      await new Promise((r) => setTimeout(r, 800));
      setQueryResult(simulateQueryResult(q));
    }
    setLoadingQuery(false);
  };

  const handleQuery = () => performQuery(query);

  const handleChipClick = (chip: string) => {
    setQuery(chip);
    performQuery(chip);
  };

  const handleRoast = async () => {
    setLoadingRoast(true);
    await new Promise((r) => setTimeout(r, 1800));
    setRoastResult(ROAST_RESPONSES[Math.floor(Math.random() * ROAST_RESPONSES.length)]);
    setLoadingRoast(false);
  };

  const dismissAlert = (id: string) =>
    setDismissedIds((prev) => new Set([...prev, id]));

  const anomalyInsights = mockAIInsights.filter(
    (i) => i.type === 'anomaly' && !dismissedIds.has(i.id)
  );
  const feedInsights = mockAIInsights.filter((i) => i.type !== 'anomaly');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-indigo-400" />
          AI Insights
        </h1>
        <p className="text-sm text-[#6b6b80] mt-0.5">Your financial intelligence layer</p>
      </div>

      <WeeklyDigest />

      {/* Natural Language Query */}
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5">
        <h2 className="text-sm font-semibold text-white mb-1">Ask anything about your money</h2>
        <p className="text-xs text-[#6b6b80] mb-4">
          e.g. &quot;How much did I spend on Uber last month?&quot; or &quot;What are my biggest subscriptions?&quot;
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleQuery()}
            placeholder="Ask about your spending..."
            className="flex-1 bg-[#1a1a25] border border-[#2a2a3e] rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-[#6b6b80] focus:outline-none focus:border-indigo-500/50"
          />
          <Button
            onClick={handleQuery}
            disabled={loadingQuery || !query.trim()}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4"
          >
            {loadingQuery ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>

        {/* Suggested chips */}
        <div className="flex flex-wrap gap-2 mt-3">
          {SUGGESTED_QUESTIONS.map((chip) => (
            <button
              key={chip}
              onClick={() => handleChipClick(chip)}
              disabled={loadingQuery}
              className="text-xs text-indigo-400 bg-indigo-400/10 border border-indigo-400/20 rounded-full px-3 py-1 hover:bg-indigo-400/20 transition-colors disabled:opacity-50"
            >
              {chip}
            </button>
          ))}
        </div>

        {queryResult && (
          <div className="mt-4 bg-indigo-600/10 border border-indigo-600/20 rounded-lg p-4">
            <p className="text-sm text-[#c0c0d0] leading-relaxed">{queryResult}</p>
          </div>
        )}
      </div>

      {/* Roast Mode */}
      <div className="bg-gradient-to-br from-red-950/30 to-[#12121a] border border-red-900/30 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-1">
          <Flame className="w-5 h-5 text-red-400" />
          <h2 className="text-sm font-semibold text-white">Roast My Spending</h2>
          <Badge className="text-[10px] bg-red-500/20 text-red-400 border-red-500/30">BRUTAL MODE</Badge>
        </div>
        <p className="text-xs text-[#6b6b80] mb-4">
          Get brutally honest AI commentary on your spending habits. Not for the faint of heart.
        </p>
        <Button
          onClick={handleRoast}
          disabled={loadingRoast}
          className="bg-red-600 hover:bg-red-500 text-white gap-2 text-sm"
        >
          {loadingRoast ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Preparing your roast...
            </>
          ) : (
            <>
              <Flame className="w-4 h-4" /> Roast me
            </>
          )}
        </Button>
        {roastResult && (
          <div className="mt-4 bg-red-950/30 border border-red-900/30 rounded-lg p-4">
            <p className="text-sm text-red-200 leading-relaxed italic">&ldquo;{roastResult}&rdquo;</p>
            <p className="text-[10px] text-[#6b6b80] mt-2">— FinFlow AI, being real with you</p>
          </div>
        )}
      </div>

      {/* Anomaly Alerts */}
      {anomalyInsights.length > 0 && (
        <div className="space-y-2">
          {anomalyInsights.map((insight) => (
            <AnomalyAlert
              key={insight.id}
              title={insight.title}
              body={insight.body}
              onDismiss={() => dismissAlert(insight.id)}
            />
          ))}
        </div>
      )}

      {/* Insights Feed */}
      <div>
        <h2 className="text-sm font-semibold text-[#6b6b80] uppercase tracking-wider mb-3">
          Insights Feed
        </h2>
        <div className="space-y-3">
          {feedInsights.map((insight, i) => (
            <InsightCard key={insight.id} insight={insight} featured={i === 0} />
          ))}
        </div>
      </div>
    </div>
  );
}
