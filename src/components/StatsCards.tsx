import { Plane, Clock, Users, XCircle, AlertTriangle, TrendingUp, Fuel, BarChart3 } from 'lucide-react';
import { Flight } from '../data/mockData';
import { useMemo, memo } from 'react';

interface StatsCardsProps {
  filteredFlights: Flight[];
  globalStats: {
    totalFlightsActive: number;
    totalFlightsToday: number;
    avgOnTimeRate: number;
    totalPassengers: number;
    cancelledFlights: number;
    delayedFlights: number;
    divertedFlights: number;
    avgDelayMinutes: number;
    busiestRoute: string;
    busiestAirport: string;
    fuelPriceIndex: number;
    airspaceUtilization: number;
  };
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  suffix?: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  color: string;
  bgColor: string;
}

function StatCard({ icon, label, value, suffix, change, changeType = 'neutral', color, bgColor }: StatCardProps) {
  return (
    <div className="glass-card stat-card rounded-xl p-4 group cursor-default">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${bgColor} group-hover:scale-110 transition-transform`}>
          <div className={color}>{icon}</div>
        </div>
        {change && (
          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${
            changeType === 'positive' ? 'bg-success/10 text-success' :
            changeType === 'negative' ? 'bg-danger/10 text-danger' :
            'bg-dark-700/40 text-dark-400'
          }`}>
            {change}
          </span>
        )}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-extrabold text-white tracking-tight">{value}</span>
        {suffix && <span className="text-[11px] font-medium text-dark-500">{suffix}</span>}
      </div>
      <p className="text-[11px] text-dark-400 mt-1 font-medium">{label}</p>
      {/* Mini accent bar */}
      <div className={`mt-2.5 h-0.5 rounded-full w-8 opacity-40 ${
        changeType === 'positive' ? 'bg-success' : changeType === 'negative' ? 'bg-danger' : 'bg-brand-500'
      }`} />
    </div>
  );
}

export default memo(function StatsCards({ filteredFlights, globalStats }: StatsCardsProps) {
  const derived = useMemo(() => {
    const total = filteredFlights.length;
    const inFlight = filteredFlights.filter(f => f.status === 'in-flight').length;
    const delayed = filteredFlights.filter(f => f.status === 'delayed').length;
    const cancelled = filteredFlights.filter(f => f.status === 'cancelled').length;
    const onTime = filteredFlights.filter(f => f.status === 'on-time' || f.status === 'boarding' || f.status === 'landed').length;
    const passengers = filteredFlights.reduce((s, f) => s + f.passengers, 0);
    const delayMinutes = filteredFlights.filter(f => f.delay).reduce((s, f) => s + (f.delay || 0), 0);
    const delayedCount = filteredFlights.filter(f => f.delay).length;
    const avgDelay = delayedCount > 0 ? Math.round(delayMinutes / delayedCount) : 0;
    const onTimeRate = total > 0 ? Math.round((onTime / total) * 1000) / 10 : 0;
    return { total, inFlight, delayed, cancelled, passengers, avgDelay, onTimeRate };
  }, [filteredFlights]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-3">
      <StatCard
        icon={<Plane className="w-4 h-4" />}
        label="Active Flights"
        value={globalStats.totalFlightsActive.toLocaleString()}
        change={`${derived.inFlight} tracked`}
        changeType="neutral"
        color="text-brand-400"
        bgColor="bg-brand-500/10"
      />
      <StatCard
        icon={<BarChart3 className="w-4 h-4" />}
        label="Tracked Flights"
        value={derived.total}
        suffix="flights"
        change={`${derived.inFlight} in air`}
        changeType="neutral"
        color="text-info"
        bgColor="bg-info/10"
      />
      <StatCard
        icon={<Clock className="w-4 h-4" />}
        label="On-Time Rate"
        value={derived.onTimeRate}
        suffix="%"
        change={derived.onTimeRate >= 70 ? 'Good' : 'Low'}
        changeType={derived.onTimeRate >= 70 ? 'positive' : 'negative'}
        color="text-success"
        bgColor="bg-success/10"
      />
      <StatCard
        icon={<Users className="w-4 h-4" />}
        label="Passengers"
        value={derived.passengers > 999 ? (derived.passengers / 1000).toFixed(1) : derived.passengers}
        suffix={derived.passengers > 999 ? 'K' : ''}
        changeType="neutral"
        color="text-purple-400"
        bgColor="bg-purple-500/10"
      />
      <StatCard
        icon={<XCircle className="w-4 h-4" />}
        label="Cancelled"
        value={derived.cancelled}
        change={derived.cancelled > 0 ? `${derived.cancelled} flights` : 'None'}
        changeType={derived.cancelled > 0 ? 'negative' : 'positive'}
        color="text-danger"
        bgColor="bg-danger/10"
      />
      <StatCard
        icon={<AlertTriangle className="w-4 h-4" />}
        label="Delayed"
        value={derived.delayed}
        change={derived.delayed > 0 ? `${derived.delayed} flights` : 'None'}
        changeType={derived.delayed > 0 ? 'negative' : 'positive'}
        color="text-warning"
        bgColor="bg-warning/10"
      />
      <StatCard
        icon={<TrendingUp className="w-4 h-4" />}
        label="Avg Delay"
        value={derived.avgDelay}
        suffix="min"
        change={derived.avgDelay <= 30 ? 'Normal' : 'High'}
        changeType={derived.avgDelay <= 30 ? 'positive' : 'negative'}
        color="text-orange-400"
        bgColor="bg-orange-500/10"
      />
      <StatCard
        icon={<Fuel className="w-4 h-4" />}
        label="Jet Fuel Index"
        value={'$' + globalStats.fuelPriceIndex}
        suffix="/gal"
        color="text-emerald-400"
        bgColor="bg-emerald-500/10"
      />
    </div>
  );
});
