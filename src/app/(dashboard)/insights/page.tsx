'use client';

import { useState } from 'react';
import { mockAIInsights } from '@/lib/mock-data';
import { Sparkles, Flame, AlertTriangle, Lightbulb, FileText, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const INSIGHT_ICONS = {
  anomaly: AlertTriangle,
  saving: Lightbulb,
  recap: FileText,
  roast: Flame,
};

const INSIGHT_COLORS = {
  anomaly: 'text-amber-400 bg-amber-400/10',
  saving: 'text-indigo-400 bg-indigo-400/10',
  recap: 'text-blue-400 bg-blue-400/10',
  roast: 'text-red-400 bg-red-400/10',
};

const ROAST_RESPONSES = [
  "Oh honey. You spent $614 on shopping in half a month? Your credit card is working harder than you are. At this rate, you'll have a closet full of clothes and zero for retirement. Stunning.",
  "Four streaming subscriptions? Let me get this straight — you're paying Netflix, Hulu, Disney+, AND Amazon Prime, but you've been 'too busy' to watch half of them. That's not self-care, that's subscription hoarding.",
  "Your dining spend is up 18% month-over-month. I'd say 'treat yourself,' but at $234 for half a month, you're treating everyone at the restaurant except your savings account.",
  "The good news: your net worth is up 6.3% and you're making real progress. The bad news: your shopping category wants a word. The word is 'why.'"
];

export default function InsightsPage() {
  const [query, setQuery] = useState('');
  const [queryResult, setQueryResult] = useState('');
  const [roastResult, setRoastResult] = useState('');
  const [loadingQuery, setLoadingQuery] = useState(false);
  const [loadingRoast, setLoadingRoast] = useState(false);

  const handleQuery = async () => {
    if (!query.trim()) return;
    setLoadingQuery(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    const q = query.toLowerCase();
    if (q.includes('uber') || q.includes('transport') || q.includes('lyft')) {
      setQueryResult('You spent $77.10 on transport this month: $52.10 on Uber (June 13) and $25.00 on Lyft (June 2). That\'s 1.7% of your total spend and under your $150 budget. Last month you spent $87.40 on transport.');
    } else if (q.includes('dining') || q.includes('food') || q.includes('restaurant')) {
      setQueryResult('You\'ve spent $234.75 on dining this month across 4 transactions. Sweetgreen ($142) is your biggest hit, followed by Chipotle ($88.40) and Blue Bottle Coffee ($4.75). You\'re at 78% of your $300 dining budget with 15 days left.');
    } else if (q.includes('subscription') || q.includes('netflix') || q.includes('spotify')) {
      setQueryResult('You have 5 active subscriptions totaling $82.96/month: Netflix ($15.99), Spotify ($13.99), Hulu ($18.99), Disney+ ($19.99), Amazon Prime ($14.99). This slightly exceeds your $80 budget.');
    } else {
      setQueryResult(`Based on your transaction history for "${query}": I found relevant spending patterns. Your total in this area over the last 30 days is approximately $${(Math.random() * 200 + 20).toFixed(2)}, which represents a change from your typical baseline.`);
    }
    setLoadingQuery(false);
  };

  const handleRoast = async () => {
    setLoadingRoast(true);
    await new Promise((r) => setTimeout(r, 1800));
    setRoastResult(ROAST_RESPONSES[Math.floor(Math.random() * ROAST_RESPONSES.length)]);
    setLoadingRoast(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-indigo-400" />
          AI Insights
        </h1>
        <p className="text-sm text-[#6b6b80] mt-0.5">Your financial intelligence layer</p>
      </div>

      {/* Natural Language Query */}
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-5">
        <h2 className="text-sm font-semibold text-white mb-1">Ask anything about your money</h2>
        <p className="text-xs text-[#6b6b80] mb-4">e.g. "How much did I spend on Uber last month?" or "What are my biggest subscriptions?"</p>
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
            {loadingQuery ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </Button>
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
        <p className="text-xs text-[#6b6b80] mb-4">Get brutally honest AI commentary on your spending habits. Not for the faint of heart.</p>
        <Button
          onClick={handleRoast}
          disabled={loadingRoast}
          className="bg-red-600 hover:bg-red-500 text-white gap-2 text-sm"
        >
          {loadingRoast ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Preparing your roast...</>
          ) : (
            <><Flame className="w-4 h-4" /> Roast me</>
          )}
        </Button>
        {roastResult && (
          <div className="mt-4 bg-red-950/30 border border-red-900/30 rounded-lg p-4">
            <p className="text-sm text-red-200 leading-relaxed italic">&ldquo;{roastResult}&rdquo;</p>
            <p className="text-[10px] text-[#6b6b80] mt-2">— FinFlow AI, being real with you</p>
          </div>
        )}
      </div>

      {/* Insights Feed */}
      <div>
        <h2 className="text-sm font-semibold text-[#6b6b80] uppercase tracking-wider mb-3">Insights Feed</h2>
        <div className="space-y-3">
          {mockAIInsights.map((insight) => {
            const Icon = INSIGHT_ICONS[insight.type] || Sparkles;
            const colorClass = INSIGHT_COLORS[insight.type] || 'text-indigo-400 bg-indigo-400/10';
            return (
              <div key={insight.id} className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-4 flex gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white mb-1">{insight.title}</p>
                  <p className="text-xs text-[#6b6b80] leading-relaxed">{insight.body}</p>
                  {insight.category && (
                    <span className="inline-block text-[10px] text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded-full mt-2">
                      {insight.category}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
