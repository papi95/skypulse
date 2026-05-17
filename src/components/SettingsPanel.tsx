import { memo, useEffect, useRef, useState } from 'react';
import { X, Settings, Monitor, Bell, Globe, RefreshCw, Info } from 'lucide-react';

interface Props {
  onClose: () => void;
  onRefresh: () => void;
}

function Toggle({ enabled, onToggle, label, desc }: { enabled: boolean; onToggle: () => void; label: string; desc: string }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-dark-700/20">
      <div>
        <span className="text-sm font-medium text-dark-200">{label}</span>
        <p className="text-[11px] text-dark-500 mt-0.5">{desc}</p>
      </div>
      <button onClick={onToggle}
        className={`relative w-11 h-6 rounded-full transition-colors ${enabled ? 'bg-brand-500' : 'bg-dark-600'}`}>
        <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${enabled ? 'left-[22px]' : 'left-0.5'}`} />
      </button>
    </div>
  );
}

export default memo(function SettingsPanel({ onClose, onRefresh }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [soundAlerts, setSoundAlerts] = useState(false);
  const [showDomestic, setShowDomestic] = useState(true);
  const [showIntl, setShowIntl] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  const [use24h, setUse24h] = useState(true);
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>('C');

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[200] flex justify-end">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div ref={ref} className="relative w-full max-w-md h-full bg-dark-900 border-l border-dark-700/50 shadow-2xl shadow-black/60 flex flex-col animate-slide-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-dark-700/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-brand-500/10 flex items-center justify-center">
              <Settings className="w-5 h-5 text-brand-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Settings</h2>
              <p className="text-[11px] text-dark-400">Dashboard preferences</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-dark-700/50 transition-colors">
            <X className="w-5 h-5 text-dark-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Data & Refresh */}
          <div className="px-5 pt-4">
            <div className="flex items-center gap-2 mb-3">
              <RefreshCw className="w-4 h-4 text-brand-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-dark-300">Data & Refresh</span>
            </div>
            <Toggle enabled={autoRefresh} onToggle={() => setAutoRefresh(!autoRefresh)} label="Auto-Refresh" desc="Update all data every 5 minutes automatically" />
            <div className="py-3 border-b border-dark-700/20">
              <span className="text-sm font-medium text-dark-200">Refresh Interval</span>
              <p className="text-[11px] text-dark-500 mt-0.5">How often to pull new data</p>
              <div className="flex gap-2 mt-2">
                {['1 min', '5 min', '10 min', '30 min'].map(v => (
                  <button key={v} className={`text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors ${v === '5 min' ? 'bg-brand-500/15 text-brand-400 border border-brand-500/20' : 'bg-dark-800/50 text-dark-400 border border-dark-700/30 hover:text-dark-300'}`}>
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <div className="py-3 border-b border-dark-700/20">
              <button onClick={() => { onRefresh(); }} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-brand-500/10 text-brand-400 border border-brand-500/20 hover:bg-brand-500/20 transition-colors text-sm font-semibold">
                <RefreshCw className="w-4 h-4" /> Force Refresh Now
              </button>
            </div>
          </div>

          {/* Display */}
          <div className="px-5 pt-5">
            <div className="flex items-center gap-2 mb-3">
              <Monitor className="w-4 h-4 text-brand-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-dark-300">Display</span>
            </div>
            <Toggle enabled={compactMode} onToggle={() => setCompactMode(!compactMode)} label="Compact Mode" desc="Reduce spacing for more data on screen" />
            <Toggle enabled={showDomestic} onToggle={() => setShowDomestic(!showDomestic)} label="Show Domestic Flights" desc="Include local/domestic routes" />
            <Toggle enabled={showIntl} onToggle={() => setShowIntl(!showIntl)} label="Show International Flights" desc="Include cross-border routes" />
          </div>

          {/* Units & Format */}
          <div className="px-5 pt-5">
            <div className="flex items-center gap-2 mb-3">
              <Globe className="w-4 h-4 text-brand-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-dark-300">Units & Format</span>
            </div>
            <div className="py-3 border-b border-dark-700/20">
              <span className="text-sm font-medium text-dark-200">Temperature</span>
              <div className="flex gap-2 mt-2">
                <button onClick={() => setTempUnit('C')} className={`text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors ${tempUnit === 'C' ? 'bg-brand-500/15 text-brand-400 border border-brand-500/20' : 'bg-dark-800/50 text-dark-400 border border-dark-700/30'}`}>°C Celsius</button>
                <button onClick={() => setTempUnit('F')} className={`text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors ${tempUnit === 'F' ? 'bg-brand-500/15 text-brand-400 border border-brand-500/20' : 'bg-dark-800/50 text-dark-400 border border-dark-700/30'}`}>°F Fahrenheit</button>
              </div>
            </div>
            <Toggle enabled={use24h} onToggle={() => setUse24h(!use24h)} label="24-Hour Clock" desc="Use 14:30 instead of 2:30 PM" />
          </div>

          {/* Notifications */}
          <div className="px-5 pt-5 pb-4">
            <div className="flex items-center gap-2 mb-3">
              <Bell className="w-4 h-4 text-brand-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-dark-300">Notifications</span>
            </div>
            <Toggle enabled={soundAlerts} onToggle={() => setSoundAlerts(!soundAlerts)} label="Sound Alerts" desc="Play a sound for critical alerts" />
          </div>

          {/* About */}
          <div className="px-5 pt-3 pb-6 border-t border-dark-700/30">
            <div className="flex items-center gap-2 mb-3 mt-3">
              <Info className="w-4 h-4 text-brand-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-dark-300">About</span>
            </div>
            <div className="bg-dark-800/40 rounded-lg p-4">
              <h3 className="text-sm font-bold text-white mb-1">SkyPulse v1.0</h3>
              <p className="text-[11px] text-dark-400 leading-relaxed">
                Global Flight Operations Center — Real-time airline and airport tracker dashboard covering 190+ countries worldwide. Built with React, Vite, and Tailwind CSS.
              </p>
              <div className="flex items-center gap-4 mt-3 text-[10px] text-dark-500">
                <span>190+ Countries</span>
                <span>•</span>
                <span>200+ Airports</span>
                <span>•</span>
                <span>86 Flights</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
