import { memo, useState, useCallback } from 'react';
import { Airport } from '../data/mockData';
import { useTime, formatTimeForTimezone } from '../hooks/useTime';
import { MapPin, Wind, Eye, Thermometer, PlaneTakeoff } from 'lucide-react';

interface Props {
  selectedAirport: string | null;
  onAirportSelect: (code: string) => void;
  searchQuery: string;
  selectedCountry: string;
  liveAirports: Airport[];
}

const STATUS_BADGE: Record<string, { label: string; cls: string }> = {
  'operational':    { label:'Operational',    cls:'bg-success/15 text-success border-success/20' },
  'delays':         { label:'Delays',         cls:'bg-warning/15 text-warning border-warning/20' },
  'severe-delays':  { label:'Severe Delays',  cls:'bg-danger/15 text-danger border-danger/20' },
  'closed':         { label:'Closed',         cls:'bg-dark-600/30 text-dark-400 border-dark-600/30' },
};

const VISIBLE_LIMIT = 20;

export default memo(function AirportStatus({ selectedAirport, onAirportSelect, searchQuery, selectedCountry, liveAirports }: Props) {
  const now = useTime();
  const [showAll, setShowAll] = useState(false);

  const filtered = liveAirports.filter(a => {
    if (selectedCountry !== 'all' && a.country !== selectedCountry) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return a.code.toLowerCase().includes(q) || a.name.toLowerCase().includes(q) || a.city.toLowerCase().includes(q) || a.country.toLowerCase().includes(q);
    }
    return true;
  });

  const visible = showAll ? filtered : filtered.slice(0, VISIBLE_LIMIT);
  const hasMore = filtered.length > VISIBLE_LIMIT && !showAll;

  const handleSelect = useCallback((code: string) => onAirportSelect(code), [onAirportSelect]);

  return (
    <div className="glass-card rounded-xl flex flex-col h-full">
      <div className="p-4 border-b border-dark-700/40">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <MapPin className="w-4 h-4 text-brand-400" />Airport Operations
        </h3>
        <p className="text-[11px] text-dark-400 mt-0.5">
          {filtered.length} of {liveAirports.length} airports
          {selectedCountry !== 'all' && <span className="text-brand-400"> • {selectedCountry}</span>}
        </p>
      </div>
      <div className="flex-1 overflow-y-auto max-h-[500px]">
        {visible.map(a => (
          <AirportCard key={a.code} airport={a} isSelected={selectedAirport === a.code} onSelect={handleSelect} localTime={formatTimeForTimezone(now, a.timezone)} />
        ))}
        {hasMore && (
          <button onClick={() => setShowAll(true)} className="w-full py-3 text-xs font-semibold text-brand-400 hover:text-brand-300 hover:bg-dark-800/30 transition-colors">
            Show {filtered.length - VISIBLE_LIMIT} more airports…
          </button>
        )}
        {filtered.length === 0 && <div className="p-8 text-center text-dark-400 text-sm">No airports match filters</div>}
      </div>
    </div>
  );
});

const AirportCard = memo(function AirportCard({ airport, isSelected, onSelect, localTime }: { airport: Airport; isSelected: boolean; onSelect: (c: string) => void; localTime: string }) {
  const s = STATUS_BADGE[airport.status] || STATUS_BADGE['operational'];
  return (
    <div className={`p-3 border-b border-dark-700/25 cursor-pointer transition-colors hover:bg-dark-800/30 ${isSelected ? 'bg-brand-500/5 border-l-2 border-l-brand-500' : ''}`}
      onClick={() => onSelect(airport.code)}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">{airport.weather.icon}</span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white font-mono">{airport.code}</span>
              <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full border ${s.cls}`}>{s.label}</span>
            </div>
            <span className="text-[11px] text-dark-400">{airport.city}, {airport.country}</span>
          </div>
        </div>
        <div className="text-right">
          <span className="font-mono text-xs font-semibold text-dark-200">{localTime}</span>
          <span className="text-[9px] text-dark-500 block">Local</span>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2 mt-1">
        <Stat icon={<Thermometer className="w-3 h-3" />} v={`${airport.weather.temp}°C`} />
        <Stat icon={<Wind className="w-3 h-3" />} v={`${airport.weather.wind}kts`} />
        <Stat icon={<Eye className="w-3 h-3" />} v={`${airport.weather.visibility}km`} />
        <Stat icon={<PlaneTakeoff className="w-3 h-3" />} v={`${airport.daily_flights}/d`} />
      </div>
      <div className="mt-2">
        <div className="flex items-center justify-between mb-0.5">
          <span className="text-[9px] text-dark-500">Congestion</span>
          <span className={`text-[9px] font-semibold ${airport.congestion > 80 ? 'text-danger' : airport.congestion > 60 ? 'text-warning' : 'text-success'}`}>{airport.congestion}%</span>
        </div>
        <div className="w-full h-1 bg-dark-700/50 rounded-full overflow-hidden">
          <div className={`h-full rounded-full ${airport.congestion > 80 ? 'bg-danger' : airport.congestion > 60 ? 'bg-warning' : 'bg-success'}`} style={{ width: `${airport.congestion}%` }} />
        </div>
      </div>
    </div>
  );
});

function Stat({ icon, v }: { icon: React.ReactNode; v: string }) {
  return <div className="flex items-center gap-1 text-dark-500"><span>{icon}</span><span className="text-[10px] text-dark-300">{v}</span></div>;
}
