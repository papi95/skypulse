import { useState, useMemo, memo, useCallback } from 'react';
import { Plane, ArrowRight, Clock, AlertTriangle, ChevronDown, ChevronUp, Filter } from 'lucide-react';
import { Flight, isFlightDomestic } from '../data/mockData';

const STATUS_CFG: Record<string, { label: string; color: string; bg: string; dot: string }> = {
  'on-time':   { label:'On Time',   color:'text-success',      bg:'bg-success/10',      dot:'bg-success' },
  'delayed':   { label:'Delayed',   color:'text-warning',      bg:'bg-warning/10',      dot:'bg-warning' },
  'boarding':  { label:'Boarding',  color:'text-brand-400',    bg:'bg-brand-500/10',    dot:'bg-brand-400' },
  'in-flight': { label:'In Flight', color:'text-info',         bg:'bg-info/10',         dot:'bg-info' },
  'landed':    { label:'Landed',    color:'text-emerald-400',  bg:'bg-emerald-500/10',  dot:'bg-emerald-400' },
  'cancelled': { label:'Cancelled', color:'text-danger',       bg:'bg-danger/10',       dot:'bg-danger' },
  'diverted':  { label:'Diverted',  color:'text-purple-400',   bg:'bg-purple-500/10',   dot:'bg-purple-400' },
};

const VISIBLE_LIMIT = 25;

interface Props { searchQuery: string; filteredFlights: Flight[]; }

export default memo(function FlightTracker({ searchQuery, filteredFlights }: Props) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedFlight, setExpandedFlight] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'status' | 'flight' | 'departure'>('status');
  const [showAll, setShowAll] = useState(false);

  const displayed = useMemo(() => {
    let r = filteredFlights;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      r = r.filter(f => f.flightNumber.toLowerCase().includes(q) || f.airline.toLowerCase().includes(q) || f.origin.toLowerCase().includes(q) || f.destination.toLowerCase().includes(q));
    }
    if (statusFilter !== 'all') r = r.filter(f => f.status === statusFilter);
    const order = ['cancelled','diverted','delayed','boarding','in-flight','on-time','landed'];
    r = [...r].sort((a,b) => sortBy === 'status' ? order.indexOf(a.status) - order.indexOf(b.status) : sortBy === 'flight' ? a.flightNumber.localeCompare(b.flightNumber) : a.departureTime.localeCompare(b.departureTime));
    return r;
  }, [searchQuery, statusFilter, sortBy, filteredFlights]);

  const statusCounts = useMemo(() => {
    const c: Record<string, number> = { all: filteredFlights.length };
    filteredFlights.forEach(f => { c[f.status] = (c[f.status] || 0) + 1; });
    return c;
  }, [filteredFlights]);

  const visible = showAll ? displayed : displayed.slice(0, VISIBLE_LIMIT);
  const hasMore = displayed.length > VISIBLE_LIMIT && !showAll;

  const toggleFlight = useCallback((id: string) => setExpandedFlight(p => p === id ? null : id), []);
  const cycleSortBy = useCallback(() => setSortBy(s => s === 'status' ? 'flight' : s === 'flight' ? 'departure' : 'status'), []);

  return (
    <div className="glass-card rounded-xl flex flex-col h-full">
      <div className="p-4 border-b border-dark-700/40">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Plane className="w-4 h-4 text-brand-400" />
            Flight Board
            <span className="text-[10px] text-dark-400">({filteredFlights.length})</span>
          </h3>
          <button onClick={cycleSortBy} className="text-[10px] font-medium text-dark-400 px-2 py-1 rounded-md bg-dark-800/60 border border-dark-700/40 hover:border-dark-500/50 transition-colors flex items-center gap-1">
            <Filter className="w-3 h-3" />{sortBy === 'status' ? 'Priority' : sortBy === 'flight' ? 'Flight #' : 'Time'}
          </button>
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {['all','in-flight','boarding','on-time','delayed','cancelled','diverted','landed'].map(s => {
            const cnt = statusCounts[s] || 0;
            if (s !== 'all' && cnt === 0) return null;
            const cfg = s === 'all' ? null : STATUS_CFG[s];
            return (
              <button key={s} onClick={() => setStatusFilter(s)}
                className={`text-[10px] font-semibold px-2 py-1 rounded-md transition-colors ${statusFilter === s ? (cfg ? `${cfg.bg} ${cfg.color}` : 'bg-brand-500/20 text-brand-400') : 'bg-dark-800/40 text-dark-400 hover:text-dark-300'}`}>
                {s === 'all' ? 'All' : cfg?.label} ({cnt})
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto max-h-[500px]">
        {visible.map(f => <FlightRow key={f.id} flight={f} isExpanded={expandedFlight === f.id} onToggle={toggleFlight} />)}
        {hasMore && (
          <button onClick={() => setShowAll(true)} className="w-full py-3 text-xs font-semibold text-brand-400 hover:text-brand-300 hover:bg-dark-800/30 transition-colors">
            Show {displayed.length - VISIBLE_LIMIT} more flights…
          </button>
        )}
        {visible.length === 0 && <div className="p-8 text-center text-dark-400 text-sm">No flights match criteria</div>}
      </div>
    </div>
  );
});

const FlightRow = memo(function FlightRow({ flight, isExpanded, onToggle }: { flight: Flight; isExpanded: boolean; onToggle: (id: string) => void }) {
  const cfg = STATUS_CFG[flight.status];
  const dom = isFlightDomestic(flight);
  return (
    <div className="border-b border-dark-700/25 hover:bg-dark-800/30 transition-colors cursor-pointer" onClick={() => onToggle(flight.id)}>
      <div className="px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span className="text-lg shrink-0">{flight.airlineLogo}</span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-sm font-bold text-white font-mono">{flight.flightNumber}</span>
              <span className="text-[10px] text-dark-400 truncate">{flight.airline}</span>
              <span className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded ${dom ? 'bg-emerald-500/10 text-emerald-400' : 'bg-purple-500/10 text-purple-400'}`}>{dom ? 'DOM' : 'INTL'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs">
              <span className="font-semibold text-dark-200">{flight.origin}</span>
              <ArrowRight className="w-3 h-3 text-dark-500" />
              <span className="font-semibold text-dark-200">{flight.destination}</span>
              <span className="text-dark-500 ml-1">{flight.departureTime}→{flight.arrivalTime}</span>
            </div>
          </div>
          {flight.status === 'in-flight' && flight.progress != null && (
            <div className="hidden md:flex flex-col items-end gap-0.5 shrink-0 w-24">
              <span className="text-[10px] text-dark-400">{flight.progress}%</span>
              <div className="w-full h-1.5 bg-dark-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-brand-500 to-info rounded-full" style={{ width: `${flight.progress}%` }} />
              </div>
            </div>
          )}
          {flight.delay != null && <div className="hidden md:flex items-center gap-1 text-warning text-[11px] font-semibold shrink-0"><Clock className="w-3 h-3" />+{flight.delay}m</div>}
          <div className={`shrink-0 flex items-center gap-1.5 px-2 py-1 rounded-full ${cfg.bg}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
            <span className={`text-[11px] font-semibold ${cfg.color}`}>{cfg.label}</span>
          </div>
          <div className="shrink-0 text-dark-500">{isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}</div>
        </div>
      </div>
      {isExpanded && (
        <div className="px-4 pb-3">
          <div className="bg-dark-800/50 rounded-lg p-3 grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <Detail label="Aircraft" value={flight.aircraft} />
            <Detail label="Gate / Terminal" value={`${flight.gate} / ${flight.terminal}`} />
            {flight.altitude != null && <Detail label="Altitude" value={`${flight.altitude.toLocaleString()} ft`} />}
            {flight.speed != null && <Detail label="Speed" value={`${flight.speed} mph`} />}
            <Detail label="Passengers" value={String(flight.passengers || '—')} />
            <Detail label="Type" value={dom ? '🏠 Domestic' : '✈️ International'} />
            {flight.delay != null && (
              <div><span className="text-dark-500 block mb-0.5">Delay</span><span className="text-warning font-semibold flex items-center gap-1"><AlertTriangle className="w-3 h-3" />{flight.delay} min</span></div>
            )}
          </div>
        </div>
      )}
    </div>
  );
});

function Detail({ label, value }: { label: string; value: string }) {
  return <div><span className="text-dark-500 block mb-0.5">{label}</span><span className="text-dark-200 font-medium">{value}</span></div>;
}
