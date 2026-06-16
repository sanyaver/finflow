'use client';

import { Bell, RefreshCw, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function TopBar() {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-[#1e1e2e] bg-[#0a0a0f]/80 backdrop-blur-sm flex-shrink-0">
      <div>
        <p className="text-xs text-[#6b6b80] uppercase tracking-wider font-medium">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="text-[#6b6b80] hover:text-white">
          <RefreshCw className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="text-[#6b6b80] hover:text-white relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full" />
        </Button>
        <Button
          size="sm"
          className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2 text-xs font-medium"
        >
          <Plus className="w-3.5 h-3.5" />
          Connect Account
        </Button>
      </div>
    </header>
  );
}
