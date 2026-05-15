import { useState, useMemo, useCallback } from 'react';
import Header from './components/Header';
import FilterBar, { FlightScope } from './components/FilterBar';
import StatsCards from './components/StatsCards';
import WorldMap from './components/WorldMap';
import TimeZoneClocks from './components/TimeZoneClocks';
import FlightTracker from './components/FlightTracker';
import AirportStatus from './components/AirportStatus';
import AirportDetail from './components/AirportDetail';
import FlightAlerts from './components/FlightAlerts';
import FleetOverview from './components/FleetOverview';
import { useLiveData } from './hooks/useLiveData';
import { getAirportCountry, isFlightDomestic } from './data/mockData';

export default function App() {
  const live = useLiveData();
  const [selectedAirport, setSelectedAirport] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [flightScope, setFlightScope] = useState<FlightScope>('all');

  const criticalAlerts = useMemo(() =>
    live.alerts.filter(a => a.severity === 'critical' || a.severity === 'high').length,
  [live.alerts]);

  const filteredAirportCodes = useMemo(() => {
    if (selectedCountry === 'all') return null;
    return new Set(live.airports.filter(a => a.country === selectedCountry).map(a => a.code));
  }, [selectedCountry, live.airports]);

  const filteredFlights = useMemo(() => {
    let r = live.flights;
    if (selectedCountry !== 'all') {
      r = r.filter(f => {
        const oc = getAirportCountry(f.origin);
        const dc = getAirportCountry(f.destination);
        return oc === selectedCountry || dc === selectedCountry;
      });
    }
    if (flightScope === 'domestic') r = r.filter(isFlightDomestic);
    else if (flightScope === 'international') r = r.filter(f => !isFlightDomestic(f));
    return r;
  }, [selectedCountry, flightScope, live.flights]);

  // Stable callbacks — prevent child re-renders from new function refs
  const handleSearch = useCallback((q: string) => setSearchQuery(q), []);
  const handleAirportSelect = useCallback((c: string) => setSelectedAirport(c), []);
  const handleCloseDetail = useCallback(() => setSelectedAirport(null), []);
  const handleCountryChange = useCallback((c: string) => setSelectedCountry(c), []);
  const handleScopeChange = useCallback((s: FlightScope) => setFlightScope(s), []);

  return (
    <div className="min-h-screen bg-dark-950">
      <Header
        alertCount={criticalAlerts}
        onSearch={handleSearch}
        lastUpdated={live.lastUpdated}
        countdownRef={live.countdownRef}
        onRefresh={live.onRefresh}
        updateCycle={live.updateCycle}
      />
      <main className="p-4 lg:p-5 space-y-4 max-w-[1920px] mx-auto">
        <FilterBar selectedCountry={selectedCountry} onCountryChange={handleCountryChange} flightScope={flightScope} onFlightScopeChange={handleScopeChange} />
        <StatsCards filteredFlights={filteredFlights} globalStats={live.globalStats} />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2 space-y-4">
            <WorldMap selectedAirport={selectedAirport} onAirportSelect={handleAirportSelect} filteredAirportCodes={filteredAirportCodes} filteredFlights={filteredFlights} />
            {selectedAirport && <AirportDetail airportCode={selectedAirport} onClose={handleCloseDetail} filteredFlights={filteredFlights} liveAirports={live.airports} />}
          </div>
          <div className="space-y-4">
            <TimeZoneClocks filteredAirportCodes={filteredAirportCodes} />
            <FleetOverview filteredFlights={filteredFlights} />
          </div>
        </div>

        {/* Bottom panels — content-visibility:auto skips rendering when scrolled out of view */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 cv-auto">
          <FlightTracker searchQuery={searchQuery} filteredFlights={filteredFlights} />
          <AirportStatus selectedAirport={selectedAirport} onAirportSelect={handleAirportSelect} searchQuery={searchQuery} selectedCountry={selectedCountry} liveAirports={live.airports} />
          <FlightAlerts selectedCountry={selectedCountry} filteredFlights={filteredFlights} liveAlerts={live.alerts} />
        </div>

        <footer className="text-center py-4 border-t border-dark-700/30">
          <p className="text-[11px] text-dark-500 font-medium">
            SkyPulse Global Flight Operations Center • Auto-refreshes every 5 min • © {new Date().getFullYear()}
          </p>
        </footer>
      </main>
    </div>
  );
}
