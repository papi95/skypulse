import { useMemo, memo } from 'react';
import { Flight, Alert, getAirportCountry } from '../data/mockData';
import { AlertTriangle, XCircle, CloudLightning, Shield, ArrowRightLeft, Info, Bell } from 'lucide-react';

const typeConfig: Record<string, { icon: React.ReactNode; color: string }> = {
  'delay': { icon: <AlertTriangle className="w-3.5 h-3.5" />, color: 'text-warning' },
  'cancellation': { icon: <XCircle className="w-3.5 h-3.5" />, color: 'text-danger' },
  'weather': { icon: <CloudLightning className="w-3.5 h-3.5" />, color: 'text-purple-400' },
  'security': { icon: <Shield className="w-3.5 h-3.5" />, color: 'text-orange-400' },
  'diversion': { icon: <ArrowRightLeft className="w-3.5 h-3.5" />, color: 'text-info' },
  'info': { icon: <Info className="w-3.5 h-3.5" />, color: 'text-dark-400' },
};

const severityStyles: Record<string, string> = {
  'critical': 'border-l-danger bg-danger/5',
  'high': 'border-l-warning bg-warning/5',
  'medium': 'border-l-brand-400 bg-brand-500/5',
  'low': 'border-l-dark-500 bg-dark-800/30',
};

interface FlightAlertsProps {
  selectedCountry: string;
  filteredFlights: Flight[];
  liveAlerts: Alert[];
}

export default memo(function FlightAlerts({ selectedCountry, filteredFlights, liveAlerts }: FlightAlertsProps) {
  const filteredAlerts = useMemo(() => {
    if (selectedCountry === 'all') return liveAlerts;
    const flightNumbers = new Set(filteredFlights.map(f => f.flightNumber));
    const relevantAirportCodes = new Set<string>();
    filteredFlights.forEach(f => { relevantAirportCodes.add(f.origin); relevantAirportCodes.add(f.destination); });
    return liveAlerts.filter(alert => {
      if (alert.airport && relevantAirportCodes.has(alert.airport)) return true;
      if (alert.flight && flightNumbers.has(alert.flight)) return true;
      if (alert.airport && getAirportCountry(alert.airport) === selectedCountry) return true;
      return false;
    });
  }, [selectedCountry, filteredFlights, liveAlerts]);

  const urgentCount = filteredAlerts.filter(a => a.severity === 'critical' || a.severity === 'high').length;

  return (
    <div className="glass-card rounded-xl flex flex-col h-full">
      <div className="p-4 border-b border-dark-700/40">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <Bell className="w-4 h-4 text-warning" />
          Live Alerts & Notices
          {urgentCount > 0 && (
            <span className="ml-auto text-[10px] font-semibold bg-danger/15 text-danger px-2 py-0.5 rounded-full">
              {urgentCount} urgent
            </span>
          )}
        </h3>
        {selectedCountry !== 'all' && (
          <p className="text-[11px] text-dark-400 mt-0.5">Showing alerts for <span className="text-brand-400">{selectedCountry}</span></p>
        )}
      </div>
      <div className="flex-1 overflow-y-auto max-h-[500px]">
        {filteredAlerts.map((alert, i) => {
          const config = typeConfig[alert.type] || typeConfig['info'];
          return (
            <div
              key={alert.id}
              className={`p-3 border-b border-dark-700/25 border-l-2 transition-all hover:bg-dark-800/20 animate-slide-in ${severityStyles[alert.severity] || ''}`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start gap-2.5">
                <div className={`mt-0.5 shrink-0 ${config.color}`}>{config.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-xs font-semibold text-white leading-snug">{alert.title}</h4>
                    <span className="text-[9px] text-dark-500 shrink-0 font-medium">{alert.time}</span>
                  </div>
                  <p className="text-[11px] text-dark-400 leading-relaxed">{alert.message}</p>
                  <div className="flex items-center gap-2 mt-2">
                    {alert.flight && <span className="text-[9px] font-mono font-semibold bg-dark-700/50 text-dark-300 px-1.5 py-0.5 rounded">✈ {alert.flight}</span>}
                    {alert.airport && <span className="text-[9px] font-mono font-semibold bg-dark-700/50 text-dark-300 px-1.5 py-0.5 rounded">📍 {alert.airport}</span>}
                    <span className={`text-[9px] font-bold uppercase tracking-wider ml-auto ${
                      alert.severity === 'critical' ? 'text-danger' : alert.severity === 'high' ? 'text-warning' : alert.severity === 'medium' ? 'text-brand-400' : 'text-dark-500'
                    }`}>{alert.severity}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {filteredAlerts.length === 0 && (
          <div className="p-8 text-center text-dark-400 text-sm">No alerts for current filter selection</div>
        )}
      </div>
    </div>
  );
});
