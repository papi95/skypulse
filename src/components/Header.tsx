import { useState, memo, RefObject } from 'react';
import { Plane, Search, Bell, Settings, Globe, Radio, RefreshCw } from 'lucide-react';
import { useTime, getUTCTime } from '../hooks/useTime';

interface HeaderProps {
  alertCount: number;
  onSearch: (query: string) => void;
  lastUpdated: Date;
  countdownRef: RefObject<HTMLSpanElement | null>;
  onRefresh: () => void;
  updateCycle: number;
}

export default memo(function Header({ alertCount, onSearch, lastUpdated, countdownRef, onRefresh, updateCycle }: HeaderProps) {
  const now = useTime();
  const [searchQuery, setSearchQuery] = useState('');

  const updatedStr = lastUpdated.toLocaleTimeString('en-GB', { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false });

  return (
    <header className="glass-card border-b border-dark-700/50 px-4 lg:px-6 py-3 flex items-center justify-between gap-3 sticky top-0 z-50">
      <div className="flex items-center gap-3 shrink-0">
        <div className="relative">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-500/25">
            <Plane className="w-5 h-5 text-white" />
          </div>
          <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-success rounded-full border-2 border-dark-900 animate-pulse-dot" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
            SkyPulse
            <span className="text-[10px] font-medium bg-brand-500/20 text-brand-400 px-2 py-0.5 rounded-full uppercase tracking-wider">Live</span>
          </h1>
          <p className="text-[11px] text-dark-400 font-medium -mt-0.5">Global Flight Operations Center</p>
        </div>
      </div>

      <form onSubmit={e => { e.preventDefault(); onSearch(searchQuery); }} className="flex-1 max-w-md hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
          <input type="text" placeholder="Search flights, airports, airlines..."
            value={searchQuery}
            onChange={e => { setSearchQuery(e.target.value); onSearch(e.target.value); }}
            className="w-full pl-10 pr-4 py-2 bg-dark-800/80 border border-dark-600/50 rounded-xl text-sm text-dark-200 placeholder:text-dark-500 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/25 transition-colors" />
        </div>
      </form>

      <div className="flex items-center gap-2 lg:gap-3 shrink-0">
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-dark-800/60 rounded-lg border border-dark-700/40">
          <Globe className="w-3.5 h-3.5 text-brand-400" />
          <span className="text-xs font-mono font-semibold text-dark-300">UTC</span>
          <span className="text-sm font-mono font-bold text-white">{getUTCTime(now)}</span>
        </div>

        {/* Live countdown — DOM ref, no state re-renders */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-dark-800/60 rounded-lg border border-dark-700/40">
          <Radio className="w-3.5 h-3.5 text-success animate-pulse-dot" />
          <span className="text-[10px] font-semibold text-success uppercase">Live</span>
          <div className="w-px h-4 bg-dark-600" />
          <span ref={countdownRef} className="text-xs font-mono font-bold text-white min-w-[40px] text-center">5:00</span>
          <button onClick={onRefresh} title="Refresh now" className="p-1 rounded-md hover:bg-dark-600/50 text-dark-400 hover:text-brand-400 transition-colors">
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="hidden xl:flex items-center gap-1.5 px-2 py-1 bg-dark-800/40 rounded-md border border-dark-700/30">
          <span className="text-[9px] text-dark-500">Updated</span>
          <span className="text-[10px] font-mono font-semibold text-dark-300">{updatedStr}</span>
          {updateCycle > 0 && <span className="text-[8px] font-bold bg-brand-500/15 text-brand-400 px-1.5 py-0.5 rounded-full">#{updateCycle}</span>}
        </div>

        <button className="relative p-2 rounded-lg hover:bg-dark-700/50 transition-colors">
          <Bell className="w-5 h-5 text-dark-300" />
          {alertCount > 0 && <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center">{alertCount > 9 ? '9+' : alertCount}</span>}
        </button>
        <button className="p-2 rounded-lg hover:bg-dark-700/50 transition-colors">
          <Settings className="w-5 h-5 text-dark-300" />
        </button>
      </div>
    </header>
  );
});
