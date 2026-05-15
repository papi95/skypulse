import { memo } from 'react';
import { Airport, Flight } from '../data/mockData';
import { useTime, formatTimeForTimezone, formatDateForTimezone } from '../hooks/useTime';
import { X, PlaneTakeoff, PlaneLanding, Thermometer, Wind, Eye, CloudRain, Building2, Users } from 'lucide-react';

interface AirportDetailProps {
  airportCode: string;
  onClose: () => void;
  filteredFlights: Flight[];
  liveAirports: Airport[];
}

export default memo(function AirportDetail({ airportCode, onClose, filteredFlights, liveAirports }: AirportDetailProps) {
  const now = useTime();
  const airport = liveAirports.find(a => a.code === airportCode);
  if (!airport) return null;

  const departures = filteredFlights.filter(f => f.origin === airportCode);
  const arrivals = filteredFlights.filter(f => f.destination === airportCode);

  const statusColor = airport.status === 'operational' ? 'text-success' :
                      airport.status === 'delays' ? 'text-warning' :
                      airport.status === 'severe-delays' ? 'text-danger' : 'text-dark-400';

  return (
    <div className="glass-card rounded-xl overflow-hidden animate-fade-in-up">
      <div className="bg-gradient-to-r from-brand-900/50 to-dark-800/50 p-4 border-b border-dark-700/40">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-2xl">{airport.weather.icon}</span>
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  {airport.code}
                  <span className={`text-xs font-semibold ${statusColor}`}>● {airport.status.replace('-', ' ').toUpperCase()}</span>
                </h2>
                <p className="text-sm text-dark-300">{airport.name}</p>
                <p className="text-xs text-dark-400">{airport.city}, {airport.country}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="font-mono text-lg font-bold text-white">{formatTimeForTimezone(now, airport.timezone)}</span>
              <span className="text-xs text-dark-400 block">{formatDateForTimezone(now, airport.timezone)}</span>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-dark-700/50 transition-colors">
              <X className="w-5 h-5 text-dark-400" />
            </button>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-4">
          <InfoCell icon={<Thermometer className="w-3.5 h-3.5" />} label="Temperature" value={`${airport.weather.temp}°C`} />
          <InfoCell icon={<Wind className="w-3.5 h-3.5" />} label="Wind" value={`${airport.weather.wind} kts`} />
          <InfoCell icon={<Eye className="w-3.5 h-3.5" />} label="Visibility" value={`${airport.weather.visibility} km`} />
          <InfoCell icon={<CloudRain className="w-3.5 h-3.5" />} label="Conditions" value={airport.weather.condition} />
          <InfoCell icon={<Building2 className="w-3.5 h-3.5" />} label="Terminals" value={`${airport.terminal_count}`} />
          <InfoCell icon={<Users className="w-3.5 h-3.5" />} label="Congestion" value={`${airport.congestion}%`}
            valueColor={airport.congestion > 80 ? 'text-danger' : airport.congestion > 60 ? 'text-warning' : 'text-success'} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-dark-800/30 rounded-lg p-3">
            <h4 className="text-xs font-semibold text-dark-300 mb-2 flex items-center gap-1.5">
              <PlaneTakeoff className="w-3.5 h-3.5 text-brand-400" /> Departures ({departures.length})
            </h4>
            {departures.length > 0 ? departures.map(f => (
              <div key={f.id} className="flex items-center justify-between py-1.5 border-b border-dark-700/20 last:border-0">
                <div>
                  <span className="text-xs font-mono font-semibold text-white">{f.flightNumber}</span>
                  <span className="text-[10px] text-dark-400 ml-2">→ {f.destination}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-dark-300">{f.departureTime}</span>
                  <StatusDot status={f.status} />
                </div>
              </div>
            )) : <p className="text-xs text-dark-500">No tracked departures</p>}
          </div>
          <div className="bg-dark-800/30 rounded-lg p-3">
            <h4 className="text-xs font-semibold text-dark-300 mb-2 flex items-center gap-1.5">
              <PlaneLanding className="w-3.5 h-3.5 text-info" /> Arrivals ({arrivals.length})
            </h4>
            {arrivals.length > 0 ? arrivals.map(f => (
              <div key={f.id} className="flex items-center justify-between py-1.5 border-b border-dark-700/20 last:border-0">
                <div>
                  <span className="text-xs font-mono font-semibold text-white">{f.flightNumber}</span>
                  <span className="text-[10px] text-dark-400 ml-2">← {f.origin}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-dark-300">{f.arrivalTime}</span>
                  <StatusDot status={f.status} />
                </div>
              </div>
            )) : <p className="text-xs text-dark-500">No tracked arrivals</p>}
          </div>
        </div>
      </div>
    </div>
  );
});

function InfoCell({ icon, label, value, valueColor }: { icon: React.ReactNode; label: string; value: string; valueColor?: string }) {
  return (
    <div className="bg-dark-800/40 rounded-lg p-2.5 text-center">
      <div className="flex items-center justify-center text-dark-400 mb-1">{icon}</div>
      <span className={`text-sm font-semibold ${valueColor || 'text-white'} block`}>{value}</span>
      <span className="text-[9px] text-dark-500">{label}</span>
    </div>
  );
}

function StatusDot({ status }: { status: string }) {
  const color = status === 'on-time' ? 'bg-success' :
                status === 'in-flight' ? 'bg-info' :
                status === 'boarding' ? 'bg-brand-400' :
                status === 'delayed' ? 'bg-warning' :
                status === 'cancelled' ? 'bg-danger' :
                status === 'landed' ? 'bg-emerald-400' :
                status === 'diverted' ? 'bg-purple-400' : 'bg-dark-400';
  return <span className={`w-2 h-2 rounded-full ${color}`} />;
}
