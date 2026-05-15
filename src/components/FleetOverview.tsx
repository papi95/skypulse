import { useMemo, memo } from 'react';
import { Flight } from '../data/mockData';
import { BarChart3 } from 'lucide-react';

interface FleetOverviewProps {
  filteredFlights: Flight[];
}

export default memo(function FleetOverview({ filteredFlights }: FleetOverviewProps) {
  const stats = useMemo(() => {
    const statusCounts: Record<string, number> = {};
    const airlineCounts: Record<string, number> = {};

    filteredFlights.forEach(f => {
      statusCounts[f.status] = (statusCounts[f.status] || 0) + 1;
      airlineCounts[f.airline] = (airlineCounts[f.airline] || 0) + 1;
    });

    return { statusCounts, airlineCounts };
  }, [filteredFlights]);

  const statusData = [
    { key: 'in-flight', label: 'In Flight', color: 'bg-info', count: stats.statusCounts['in-flight'] || 0 },
    { key: 'boarding', label: 'Boarding', color: 'bg-brand-400', count: stats.statusCounts['boarding'] || 0 },
    { key: 'on-time', label: 'On Time', color: 'bg-success', count: stats.statusCounts['on-time'] || 0 },
    { key: 'delayed', label: 'Delayed', color: 'bg-warning', count: stats.statusCounts['delayed'] || 0 },
    { key: 'landed', label: 'Landed', color: 'bg-emerald-400', count: stats.statusCounts['landed'] || 0 },
    { key: 'cancelled', label: 'Cancelled', color: 'bg-danger', count: stats.statusCounts['cancelled'] || 0 },
    { key: 'diverted', label: 'Diverted', color: 'bg-purple-400', count: stats.statusCounts['diverted'] || 0 },
  ];

  const total = filteredFlights.length;
  const maxAirline = Math.max(...Object.values(stats.airlineCounts), 1);

  const topAirlines = Object.entries(stats.airlineCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return (
    <div className="glass-card rounded-xl p-4">
      <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
        <BarChart3 className="w-4 h-4 text-brand-400" />
        Operations Overview
      </h3>

      {/* Status Distribution */}
      <div className="mb-4">
        <p className="text-[10px] text-dark-400 uppercase tracking-wider font-semibold mb-2">Flight Status Distribution</p>

        {total > 0 ? (
          <>
            <div className="flex h-5 rounded-full overflow-hidden mb-2">
              {statusData.map(s => s.count > 0 && (
                <div
                  key={s.key}
                  className={`${s.color} transition-all duration-500 relative group`}
                  style={{ width: `${(s.count / total) * 100}%` }}
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[8px] font-bold text-white drop-shadow">{s.count}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {statusData.filter(s => s.count > 0).map(s => (
                <div key={s.key} className="flex items-center gap-1">
                  <span className={`w-2 h-2 rounded-full ${s.color}`} />
                  <span className="text-[10px] text-dark-400">{s.label}</span>
                  <span className="text-[10px] font-semibold text-dark-300">{s.count}</span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-xs text-dark-500">No flights match current filters</p>
        )}
      </div>

      {/* Airlines breakdown */}
      <div>
        <p className="text-[10px] text-dark-400 uppercase tracking-wider font-semibold mb-2">Top Airlines</p>
        {topAirlines.length > 0 ? (
          <div className="space-y-1.5">
            {topAirlines.map(([airline, count]) => (
              <div key={airline} className="flex items-center gap-2">
                <span className="text-[10px] text-dark-300 w-28 truncate">{airline}</span>
                <div className="flex-1 h-2 bg-dark-700/40 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full transition-all duration-500"
                    style={{ width: `${(count / maxAirline) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] font-semibold text-dark-300 w-4 text-right">{count}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-dark-500">No data</p>
        )}
      </div>
    </div>
  );
});
