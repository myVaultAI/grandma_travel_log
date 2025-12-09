import React, { useState, useEffect } from 'react';
import { Plane, Cloud, CloudLightning, Wifi, WifiOff, CheckCircle2, Loader2 } from 'lucide-react';

interface HeaderProps {
  syncStatus: 'offline' | 'loading' | 'synced' | 'saving' | 'error';
  shareId: string | null;
}

export const Header: React.FC<HeaderProps> = ({ syncStatus, shareId }) => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      };
      setTime(now.toLocaleDateString('en-US', options));
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sync Status Badge Config
  const getStatusBadge = () => {
    switch (syncStatus) {
      case 'saving':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 text-amber-100 rounded-full border border-amber-500/30 text-xs font-medium animate-pulse">
            <Loader2 size={12} className="animate-spin" />
            <span>Saving...</span>
          </div>
        );
      case 'synced':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-100 rounded-full border border-emerald-500/30 text-xs font-medium">
            <Cloud size={12} />
            <span>Live Synced</span>
          </div>
        );
      case 'loading':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-500/20 text-blue-100 rounded-full border border-blue-500/30 text-xs font-medium">
            <Loader2 size={12} className="animate-spin" />
            <span>Loading...</span>
          </div>
        );
      case 'error':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-red-500/20 text-red-100 rounded-full border border-red-500/30 text-xs font-medium">
            <WifiOff size={12} />
            <span>Sync Error</span>
          </div>
        );
      default: // offline
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-white/10 text-gray-300 rounded-full border border-white/10 text-xs font-medium">
            <Wifi size={12} />
            <span>Local Mode</span>
          </div>
        );
    }
  };

  return (
    <header className="bg-gradient-to-r from-primary to-indigo-800 text-white shadow-lg sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm shadow-inner">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Grandma's Travel Log</h1>
              <div className="flex items-center gap-2">
                <p className="text-indigo-200 text-xs font-medium uppercase tracking-wider">Family Itinerary Planner</p>
                {shareId && <span className="text-[10px] bg-indigo-900/50 px-1.5 py-0.5 rounded text-indigo-300 font-mono">ID: {shareId.slice(0,4)}...</span>}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {getStatusBadge()}
            <div className="hidden sm:block bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10 shadow-sm">
              <p className="text-sm font-mono font-medium text-indigo-50 tabular-nums" id="liveClock">
                {time}
              </p>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};