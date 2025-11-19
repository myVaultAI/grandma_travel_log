import React, { useState, useEffect } from 'react';
import { Plane } from 'lucide-react';

export const Header: React.FC = () => {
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

  return (
    <header className="bg-gradient-to-r from-primary to-indigo-800 text-white shadow-lg sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center space-x-3">
          <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
            <Plane className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Grandma's Travel Log</h1>
            <p className="text-indigo-200 text-xs font-medium uppercase tracking-wider">Family Itinerary Planner</p>
          </div>
        </div>
        <div className="bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10">
          <p className="text-sm font-mono font-medium text-indigo-50 tabular-nums" id="liveClock">
            {time}
          </p>
        </div>
      </div>
    </header>
  );
};