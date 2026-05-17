import { useState, memo, RefObject, useRef, useEffect } from 'react';
import { Plane, Search, Bell, Settings, Globe, Radio, RefreshCw, LogOut, Users, ChevronDown } from 'lucide-react';
import { useTime, getUTCTime } from '../hooks/useTime';
import { User, ROLE_CONFIG, hasPermission } from '../data/users';

interface HeaderProps {
  alertCount: number;
  onSearch: (query: string) => void;
  lastUpdated: Date;
  countdownRef: RefObject<HTMLSpanElement | null>;
  onRefresh: () => void;
  updateCycle: number;
  onOpenNotifications: () => void;
  onOpenSettings: () => void;
  onOpenUserManagement: () => void;
  onLogout: () => void;
  isLive: boolean;
  apiStatus: string;
  user: User;
}

export default memo(function Header({ alertCount, onSearch, lastUpdated, countdownRef, onRefresh, updateCycle, onOpenNotifications, onOpenSettings, onOpenUserManagement, onLogout, isLive, apiStatus, user }: HeaderProps) {
  const now = useTime();
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [menuPos, setMenuPos] = useState({ top: 0, right: 0 });
  const btnRef = useRef<HTMLButtonElement>(null);

  // Calculate fixed position when menu opens
  useEffect(() => {
    if (showUserMenu && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setMenuPos({
        top: rect.bottom + 6,
        right: window.innerWidth - rect.right,
      });
    }
  }, [showUserMenu]);

  // Close on scroll (menu position would be stale)
  useEffect(() => {
    if (!showUserMenu) return;
    const close = () => setShowUserMenu(false);
    window.addEventListener('scroll', close, { passive: true });
    return () => window.removeEventListener('scroll', close);
  }, [showUserMenu]);

  const updatedStr = lastUpdated.toLocaleTimeString('en-GB', { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false });
  const rc = ROLE_CONFIG[user.role];

  return (
    <>
      <header className="glass-card border-b border-dark-700/50 px-4 lg:px-6 py-2.5 flex items-center justify-between gap-3 sticky top-0" style={{ zIndex: 60 }}>
        {/* Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-500/25">
              <Plane className="w-4 h-4 text-white" />
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-success rounded-full border-2 border-dark-900 animate-pulse-dot" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              SkyPulse
              <span className="text-[9px] font-medium bg-brand-500/20 text-brand-400 px-1.5 py-0.5 rounded-full uppercase tracking-wider">Live</span>
            </h1>
            <p className="text-[10px] text-dark-400 font-medium -mt-0.5">Flight Operations Center</p>
          </div>
        </div>

        {/* Search */}
        <form onSubmit={e => { e.preventDefault(); onSearch(searchQuery); }} className="flex-1 max-w-sm hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-dark-500" />
            <input type="text" placeholder='Search flights, airports… ( / )'
              value={searchQuery} onChange={e => { setSearchQuery(e.target.value); onSearch(e.target.value); }}
              className="w-full pl-9 pr-4 py-2 bg-dark-800/60 border border-dark-600/40 rounded-lg text-xs text-dark-200 placeholder:text-dark-500 focus:outline-none focus:border-brand-500/40 focus:ring-1 focus:ring-brand-500/20 transition-colors" />
          </div>
        </form>

        {/* Right controls */}
        <div className="flex items-center gap-1.5 lg:gap-2 shrink-0">
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 bg-dark-800/50 rounded-lg border border-dark-700/30">
            <Globe className="w-3 h-3 text-brand-400" />
            <span className="text-[10px] font-mono font-semibold text-dark-400">UTC</span>
            <span className="text-xs font-mono font-bold text-white">{getUTCTime(now)}</span>
          </div>

          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 bg-dark-800/50 rounded-lg border border-dark-700/30" title={apiStatus}>
            <Radio className={`w-3 h-3 animate-pulse-dot ${isLive ? 'text-success' : 'text-warning'}`} />
            <span className={`text-[9px] font-bold uppercase ${isLive ? 'text-success' : 'text-warning'}`}>{isLive ? 'Live' : 'Sim'}</span>
            <span className="w-px h-3.5 bg-dark-600" />
            <span ref={countdownRef} className="text-[11px] font-mono font-bold text-white min-w-[36px] text-center">5:00</span>
            <button onClick={onRefresh} title="Refresh" className="p-0.5 rounded hover:bg-dark-600/50 text-dark-400 hover:text-brand-400 transition-colors">
              <RefreshCw className="w-3 h-3" />
            </button>
          </div>

          <div className="hidden xl:flex items-center gap-1 px-2 py-1 bg-dark-800/30 rounded-md border border-dark-700/20">
            <span className="text-[9px] text-dark-500">Updated</span>
            <span className="text-[10px] font-mono font-semibold text-dark-300">{updatedStr}</span>
            {updateCycle > 0 && <span className="text-[8px] font-bold bg-brand-500/15 text-brand-400 px-1 py-0.5 rounded-full">#{updateCycle}</span>}
          </div>

          <button onClick={onOpenNotifications} className="relative p-1.5 rounded-lg hover:bg-dark-700/50 transition-colors" title="Notifications">
            <Bell className="w-4 h-4 text-dark-300 hover:text-white" />
            {alertCount > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-danger text-white text-[9px] font-bold rounded-full flex items-center justify-center">{alertCount > 9 ? '9+' : alertCount}</span>}
          </button>

          <button onClick={onOpenSettings} className="p-1.5 rounded-lg hover:bg-dark-700/50 transition-colors" title="Settings">
            <Settings className="w-4 h-4 text-dark-300 hover:text-white" />
          </button>

          {/* User Profile Button */}
          <button ref={btnRef} onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-dark-700/50 transition-colors border border-dark-700/30">
            <span className="text-base">{rc.icon}</span>
            <div className="hidden lg:block text-left">
              <span className="text-[11px] font-semibold text-white block leading-tight">{user.fullName.split(' ')[0]}</span>
              <span className={`text-[8px] font-bold uppercase ${rc.color}`}>{rc.label}</span>
            </div>
            <ChevronDown className={`w-3 h-3 text-dark-400 hidden lg:block transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </header>

      {/* User dropdown — FIXED position, escapes all stacking contexts */}
      {showUserMenu && (
        <>
          <div className="fixed inset-0" style={{ zIndex: 9998 }} onClick={() => setShowUserMenu(false)} />
          <div className="fixed w-64 rounded-xl bg-dark-900 border border-dark-600/50 shadow-2xl shadow-black/60 animate-slide-down"
            style={{ zIndex: 9999, top: menuPos.top, right: menuPos.right }}>
            <div className="px-4 py-3 border-b border-dark-700/30">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{rc.icon}</span>
                <div>
                  <span className="text-sm font-bold text-white block">{user.fullName}</span>
                  <span className="text-[11px] text-dark-400">@{user.username}</span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${rc.bg} ${rc.color}`}>{rc.label}</span>
                    <span className="text-[9px] text-dark-500">{user.organization}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="py-1">
              {hasPermission(user, 'manage_users') && (
                <button onClick={() => { setShowUserMenu(false); onOpenUserManagement(); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-dark-200 hover:bg-dark-700/40 hover:text-white transition-colors">
                  <Users className="w-4 h-4 text-dark-400" /> Manage Users
                </button>
              )}
              <button onClick={() => { setShowUserMenu(false); onOpenSettings(); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-dark-200 hover:bg-dark-700/40 hover:text-white transition-colors">
                <Settings className="w-4 h-4 text-dark-400" /> Settings
              </button>
            </div>
            <div className="border-t border-dark-700/30 py-1">
              <button onClick={() => { setShowUserMenu(false); onLogout(); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-danger hover:bg-danger/5 transition-colors">
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
});
