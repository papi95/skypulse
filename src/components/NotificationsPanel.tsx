import { memo, useEffect, useRef } from 'react';
import { X, AlertTriangle, XCircle, CloudLightning, Shield, ArrowRightLeft, Info, Bell, CheckCheck } from 'lucide-react';
import { Alert } from '../data/mockData';

const typeIcon: Record<string, { icon: React.ReactNode; color: string }> = {
  delay: { icon: <AlertTriangle className="w-4 h-4" />, color: 'text-warning' },
  cancellation: { icon: <XCircle className="w-4 h-4" />, color: 'text-danger' },
  weather: { icon: <CloudLightning className="w-4 h-4" />, color: 'text-purple-400' },
  security: { icon: <Shield className="w-4 h-4" />, color: 'text-orange-400' },
  diversion: { icon: <ArrowRightLeft className="w-4 h-4" />, color: 'text-info' },
  info: { icon: <Info className="w-4 h-4" />, color: 'text-dark-400' },
};

const sevBorder: Record<string, string> = {
  critical: 'border-l-danger',
  high: 'border-l-warning',
  medium: 'border-l-brand-400',
  low: 'border-l-dark-500',
};

interface Props {
  alerts: Alert[];
  onClose: () => void;
}

export default memo(function NotificationsPanel({ alerts, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [onClose]);

  const urgent = alerts.filter(a => a.severity === 'critical' || a.severity === 'high');
  const other = alerts.filter(a => a.severity !== 'critical' && a.severity !== 'high');

  return (
    <div className="fixed inset-0 z-[200] flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Panel */}
      <div ref={ref} className="relative w-full max-w-md h-full bg-dark-900 border-l border-dark-700/50 shadow-2xl shadow-black/60 flex flex-col animate-slide-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-dark-700/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-warning/10 flex items-center justify-center">
              <Bell className="w-5 h-5 text-warning" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Notifications</h2>
              <p className="text-[11px] text-dark-400">{alerts.length} alerts • {urgent.length} urgent</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-dark-700/50 transition-colors">
            <X className="w-5 h-5 text-dark-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Urgent section */}
          {urgent.length > 0 && (
            <div>
              <div className="px-5 py-2 bg-danger/5 border-b border-dark-700/30">
                <span className="text-[10px] font-bold uppercase tracking-wider text-danger">🔴 Urgent Alerts</span>
              </div>
              {urgent.map(a => <AlertItem key={a.id} alert={a} />)}
            </div>
          )}

          {/* Other alerts */}
          {other.length > 0 && (
            <div>
              <div className="px-5 py-2 bg-dark-800/30 border-b border-dark-700/30">
                <span className="text-[10px] font-bold uppercase tracking-wider text-dark-400">All Notices</span>
              </div>
              {other.map(a => <AlertItem key={a.id} alert={a} />)}
            </div>
          )}

          {alerts.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-dark-500">
              <CheckCheck className="w-10 h-10 mb-3 text-success/50" />
              <p className="text-sm font-medium">All clear</p>
              <p className="text-xs mt-1">No active alerts right now</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-dark-700/40 bg-dark-800/30">
          <p className="text-[10px] text-dark-500 text-center">Alerts auto-refresh every 5 minutes</p>
        </div>
      </div>
    </div>
  );
});

function AlertItem({ alert }: { alert: Alert }) {
  const cfg = typeIcon[alert.type] || typeIcon.info;
  return (
    <div className={`px-5 py-3.5 border-b border-dark-700/20 border-l-2 hover:bg-dark-800/20 transition-colors ${sevBorder[alert.severity] || ''}`}>
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 shrink-0 ${cfg.color}`}>{cfg.icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="text-sm font-semibold text-white leading-snug">{alert.title}</h4>
          </div>
          <p className="text-xs text-dark-400 leading-relaxed mb-2">{alert.message}</p>
          <div className="flex items-center gap-2 flex-wrap">
            {alert.flight && (
              <span className="text-[10px] font-mono font-semibold bg-dark-700/50 text-dark-300 px-2 py-0.5 rounded">✈ {alert.flight}</span>
            )}
            {alert.airport && (
              <span className="text-[10px] font-mono font-semibold bg-dark-700/50 text-dark-300 px-2 py-0.5 rounded">📍 {alert.airport}</span>
            )}
            <span className="text-[10px] text-dark-500 ml-auto">{alert.time}</span>
            <span className={`text-[9px] font-bold uppercase tracking-wider ${
              alert.severity === 'critical' ? 'text-danger' :
              alert.severity === 'high' ? 'text-warning' :
              alert.severity === 'medium' ? 'text-brand-400' : 'text-dark-500'
            }`}>{alert.severity}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
