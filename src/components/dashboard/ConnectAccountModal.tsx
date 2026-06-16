'use client';

import { useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle, Loader2, Search, Building2, ChevronRight, X, ShieldCheck } from 'lucide-react';

interface Institution {
  id: string;
  name: string;
  logo: string;
  color: string;
  popular?: boolean;
}

const INSTITUTIONS: Institution[] = [
  { id: 'chase', name: 'Chase', logo: '🏦', color: '#1a6bcc', popular: true },
  { id: 'bofa', name: 'Bank of America', logo: '🏛️', color: '#c8102e', popular: true },
  { id: 'wells', name: 'Wells Fargo', logo: '🐎', color: '#d71e2b', popular: true },
  { id: 'amex', name: 'American Express', logo: '💳', color: '#007bce', popular: true },
  { id: 'citi', name: 'Citi', logo: '🌐', color: '#0033a0' },
  { id: 'fidelity', name: 'Fidelity', logo: '📈', color: '#00833e' },
  { id: 'schwab', name: 'Charles Schwab', logo: '💰', color: '#00aaff' },
  { id: 'vanguard', name: 'Vanguard', logo: '⛵', color: '#c8102e' },
  { id: 'ally', name: 'Ally Bank', logo: '🟣', color: '#7b2d8b' },
  { id: 'capitalone', name: 'Capital One', logo: '🔴', color: '#d03027' },
  { id: 'discover', name: 'Discover', logo: '🟠', color: '#f76f20' },
  { id: 'tdbank', name: 'TD Bank', logo: '🍀', color: '#2d9d40' },
];

type Step = 'search' | 'credentials' | 'connecting' | 'success';

interface ConnectAccountModalProps {
  open: boolean;
  onClose: () => void;
}

export function ConnectAccountModal({ open, onClose }: ConnectAccountModalProps) {
  const [step, setStep] = useState<Step>('search');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Institution | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const filtered = INSTITUTIONS.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );
  const popular = filtered.filter((i) => i.popular);
  const others = filtered.filter((i) => !i.popular);

  function handleSelectInstitution(inst: Institution) {
    setSelected(inst);
    setStep('credentials');
  }

  async function handleConnect() {
    if (!username || !password) return;
    setStep('connecting');
    // Simulate Plaid OAuth + account fetch
    await new Promise((r) => setTimeout(r, 2200));
    setStep('success');
  }

  function handleDone() {
    setStep('search');
    setSearch('');
    setSelected(null);
    setUsername('');
    setPassword('');
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) handleDone(); }}>
      <DialogContent className="bg-[#0d0d16] border border-[#1e1e2e] text-white p-0 max-w-md overflow-hidden">

        {/* Search step */}
        {step === 'search' && (
          <div>
            <div className="px-6 pt-6 pb-4 border-b border-[#1e1e2e]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-semibold text-white">Connect a bank</h2>
                  <p className="text-xs text-[#6b6b80] mt-0.5">Secured by Plaid · Bank-level encryption</p>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full border border-emerald-400/20">
                  <ShieldCheck className="w-3 h-3" />
                  256-bit SSL
                </div>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#6b6b80]" />
                <input
                  autoFocus
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search your bank or institution..."
                  className="w-full bg-[#1a1a25] border border-[#2a2a3e] rounded-lg pl-9 pr-3 py-2.5 text-sm text-white placeholder:text-[#6b6b80] focus:outline-none focus:border-indigo-500/50"
                />
              </div>
            </div>

            <div className="px-6 py-4 max-h-80 overflow-y-auto space-y-4">
              {popular.length > 0 && (
                <div>
                  <p className="text-[10px] font-semibold text-[#6b6b80] uppercase tracking-wider mb-2">
                    {search ? 'Results' : 'Popular'}
                  </p>
                  <div className="space-y-1">
                    {popular.map((inst) => (
                      <button
                        key={inst.id}
                        onClick={() => handleSelectInstitution(inst)}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#1a1a25] transition-colors text-left group"
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
                          style={{ background: inst.color + '22', border: `1px solid ${inst.color}33` }}
                        >
                          {inst.logo}
                        </div>
                        <span className="text-sm font-medium text-white flex-1">{inst.name}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#6b6b80] group-hover:text-white transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {others.length > 0 && (
                <div>
                  {popular.length > 0 && (
                    <p className="text-[10px] font-semibold text-[#6b6b80] uppercase tracking-wider mb-2">More</p>
                  )}
                  <div className="space-y-1">
                    {others.map((inst) => (
                      <button
                        key={inst.id}
                        onClick={() => handleSelectInstitution(inst)}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#1a1a25] transition-colors text-left group"
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
                          style={{ background: inst.color + '22', border: `1px solid ${inst.color}33` }}
                        >
                          {inst.logo}
                        </div>
                        <span className="text-sm font-medium text-white flex-1">{inst.name}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#6b6b80] group-hover:text-white transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {filtered.length === 0 && (
                <div className="text-center py-8">
                  <Building2 className="w-8 h-8 text-[#2a2a3e] mx-auto mb-2" />
                  <p className="text-sm text-[#6b6b80]">No institutions found</p>
                  <p className="text-xs text-[#4a4a5e] mt-1">Try a different search term</p>
                </div>
              )}
            </div>

            <div className="px-6 pb-4 text-center">
              <p className="text-[10px] text-[#4a4a5e]">
                FinFlow uses Plaid to connect your accounts. Your credentials are never stored.
              </p>
            </div>
          </div>
        )}

        {/* Credentials step */}
        {step === 'credentials' && selected && (
          <div className="px-6 py-6">
            <button
              onClick={() => setStep('search')}
              className="text-xs text-[#6b6b80] hover:text-white mb-5 flex items-center gap-1"
            >
              ← Back
            </button>
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{ background: selected.color + '22', border: `1px solid ${selected.color}33` }}
              >
                {selected.logo}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{selected.name}</p>
                <p className="text-xs text-[#6b6b80]">Enter your online banking credentials</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-[#a0a0b8] block mb-1.5">Username / Email</label>
                <input
                  autoFocus
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={`Your ${selected.name} username`}
                  className="w-full bg-[#1a1a25] border border-[#2a2a3e] rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-[#6b6b80] focus:outline-none focus:border-indigo-500/50"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#a0a0b8] block mb-1.5">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleConnect()}
                  placeholder="••••••••"
                  className="w-full bg-[#1a1a25] border border-[#2a2a3e] rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-[#6b6b80] focus:outline-none focus:border-indigo-500/50"
                />
              </div>
            </div>

            <div className="flex items-center gap-1.5 mt-4 mb-6">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <p className="text-[10px] text-[#6b6b80]">
                Credentials are sent directly to {selected.name} via Plaid and never stored by FinFlow.
              </p>
            </div>

            <Button
              onClick={handleConnect}
              disabled={!username || !password}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white"
            >
              Connect {selected.name}
            </Button>
          </div>
        )}

        {/* Connecting step */}
        {step === 'connecting' && selected && (
          <div className="px-6 py-12 text-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4"
              style={{ background: selected.color + '22', border: `1px solid ${selected.color}33` }}
            >
              {selected.logo}
            </div>
            <Loader2 className="w-6 h-6 text-indigo-400 animate-spin mx-auto mb-3" />
            <p className="text-sm font-semibold text-white mb-1">Connecting to {selected.name}</p>
            <p className="text-xs text-[#6b6b80]">Fetching your accounts and transaction history…</p>
            <div className="mt-6 space-y-2 text-left max-w-xs mx-auto">
              {['Verifying credentials', 'Fetching accounts', 'Importing transactions'].map((step, i) => (
                <div key={step} className="flex items-center gap-2 text-xs text-[#6b6b80]">
                  <Loader2 className="w-3 h-3 animate-spin text-indigo-400 flex-shrink-0" style={{ animationDelay: `${i * 0.2}s` }} />
                  {step}…
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Success step */}
        {step === 'success' && selected && (
          <div className="px-6 py-10 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-7 h-7 text-emerald-400" />
            </div>
            <p className="text-base font-semibold text-white mb-1">{selected.name} connected!</p>
            <p className="text-xs text-[#6b6b80] mb-2">3 accounts found · 90 days of history imported</p>
            <div className="bg-[#1a1a25] border border-[#2a2a3e] rounded-lg p-3 mb-6 text-left space-y-2">
              {['Checking ····4892', 'Savings ····3341', 'Credit Card ····1005'].map((acc) => (
                <div key={acc} className="flex items-center gap-2 text-xs">
                  <CheckCircle className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                  <span className="text-[#c0c0d0]">{acc}</span>
                </div>
              ))}
            </div>
            <Button onClick={handleDone} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white">
              Go to Dashboard
            </Button>
          </div>
        )}

      </DialogContent>
    </Dialog>
  );
}
