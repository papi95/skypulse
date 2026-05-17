import { useState, useMemo, useCallback, useEffect } from 'react';
import { ArrowUp, Plane, MapPin, Bell as BellIcon, BarChart3 } from 'lucide-react';
import LoginPage from './components/LoginPage';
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
import NotificationsPanel from './components/NotificationsPanel';
import SettingsPanel from './components/SettingsPanel';
import UserManagement from './components/UserManagement';
import { useLiveData } from './hooks/useLiveData';
import { getAirportCountry, isFlightDomestic } from './data/mockData';
import { User, getSession, logout as doLogout, hasPermission, ROLE_CONFIG } from './data/users';
import { firebaseSignOut, checkRedirectResult } from './lib/firebase';
import { loginWithGoogleProfile } from './data/users';

export default function App() {
  // ── ALL hooks MUST be called before any conditional return ──
  const [user, setUser] = useState<User | null>(() => getSession());
  const live = useLiveData();
  const [selectedAirport, setSelectedAirport] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [flightScope, setFlightScope] = useState<FlightScope>('all');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showUserMgmt, setShowUserMgmt] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mobileTab, setMobileTab] = useState<'map'|'flights'|'airports'|'alerts'>('map');

  // Stable callbacks — declared unconditionally
  const handleLogin = useCallback((u: User) => setUser(u), []);
  const handleLogout = useCallback(() => { firebaseSignOut().catch(() => {}); doLogout(); setUser(null); }, []);
  const handleSearch = useCallback((q: string) => setSearchQuery(q), []);
  const handleAirportSelect = useCallback((c: string) => setSelectedAirport(c), []);
  const handleCloseDetail = useCallback(() => setSelectedAirport(null), []);
  const handleCountryChange = useCallback((c: string) => setSelectedCountry(c), []);
  const handleScopeChange = useCallback((s: FlightScope) => setFlightScope(s), []);
  const openNotifications = useCallback(() => { setShowNotifications(true); setShowSettings(false); setShowUserMgmt(false); }, []);
  const closeNotifications = useCallback(() => setShowNotifications(false), []);
  const openSettings = useCallback(() => { setShowSettings(true); setShowNotifications(false); setShowUserMgmt(false); }, []);
  const closeSettings = useCallback(() => setShowSettings(false), []);
  const openUserMgmt = useCallback(() => { setShowUserMgmt(true); setShowSettings(false); setShowNotifications(false); }, []);
  const closeUserMgmt = useCallback(() => setShowUserMgmt(false), []);

  // Role-based flight filtering
  const roleFilteredFlights = useMemo(() => {
    if (!user) return live.flights;
    let r = live.flights;
    if (user.role === 'airline_manager' && user.assignedAirline) {
      const pfx = user.assignedAirline;
      r = r.filter(f => f.flightNumber.startsWith(pfx));
    }
    if (user.role === 'airport_manager' && user.assignedAirport) {
      const ap = user.assignedAirport;
      r = r.filter(f => f.origin === ap || f.destination === ap);
    }
    return r;
  }, [live.flights, user]);

  // Country + scope filters
  const filteredFlights = useMemo(() => {
    let r = roleFilteredFlights;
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
  }, [selectedCountry, flightScope, roleFilteredFlights]);

  const criticalAlerts = useMemo(() =>
    live.alerts.filter(a => a.severity === 'critical' || a.severity === 'high').length,
  [live.alerts]);

  const filteredAirportCodes = useMemo(() => {
    if (user?.role === 'airport_manager' && user.assignedAirport) return new Set([user.assignedAirport]);
    if (selectedCountry === 'all') return null;
    return new Set(live.airports.filter(a => a.country === selectedCountry).map(a => a.code));
  }, [selectedCountry, live.airports, user]);

  const inFlight = useMemo(() => filteredFlights.filter(f => f.status === 'in-flight').length, [filteredFlights]);
  const delayed = useMemo(() => filteredFlights.filter(f => f.status === 'delayed').length, [filteredFlights]);

  // Keyboard shortcuts
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') { setShowNotifications(false); setShowSettings(false); setShowUserMgmt(false); }
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        (document.querySelector('input[placeholder*="Search"]') as HTMLInputElement)?.focus();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Check for Google redirect result on page load
  useEffect(() => {
    if (user) return; // already logged in
    checkRedirectResult().then(firebaseUser => {
      if (firebaseUser) {
        const localUser = loginWithGoogleProfile({
          name: firebaseUser.displayName || 'Google User',
          email: firebaseUser.email || '',
          photoURL: firebaseUser.photoURL,
        });
        setUser(localUser);
      }
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Scroll to top
  useEffect(() => {
    const h = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  // ── CONDITIONAL RETURN: Login page (AFTER all hooks) ──
  if (!user) return <LoginPage onLogin={handleLogin} />;

  const rc = ROLE_CONFIG[user.role];

  return (
    <div className="min-h-screen bg-dark-950 mobile-bottom-pad">
      {/* Status bar */}
      <div className={`px-4 py-1 flex items-center justify-between text-[10px] font-medium ${live.isLive ? 'status-bar-live' : 'status-bar-sim'}`}>
        <div className="flex items-center gap-2">
          <span className={`w-1.5 h-1.5 rounded-full animate-pulse-dot ${live.isLive ? 'bg-success' : 'bg-warning'}`} />
          <span className={live.isLive ? 'text-success' : 'text-warning'}>{live.apiStatus}</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-dark-400">
          <span className={`font-bold ${rc.color}`}>{rc.icon} {user.fullName}</span>
          <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${rc.bg} ${rc.color}`}>{rc.label}</span>
          {user.assignedAirport && <span className="font-mono text-info">• {user.assignedAirport}</span>}
          {user.assignedAirline && <span className="font-mono text-brand-400">• {user.assignedAirline}</span>}
        </div>
      </div>

      <Header alertCount={criticalAlerts} onSearch={handleSearch} lastUpdated={live.lastUpdated}
        countdownRef={live.countdownRef} onRefresh={live.onRefresh} updateCycle={live.updateCycle}
        onOpenNotifications={openNotifications} onOpenSettings={openSettings}
        onOpenUserManagement={openUserMgmt} onLogout={handleLogout}
        isLive={live.isLive} apiStatus={live.apiStatus} user={user} />

      <main className="p-3 lg:p-5 space-y-3 lg:space-y-4 max-w-[1920px] mx-auto">
        {/* Role banner */}
        {(user.role === 'airport_manager' || user.role === 'airline_manager') && (
          <div className={`rounded-xl px-5 py-3 border animate-fade-in-up ${user.role === 'airport_manager' ? 'bg-info/5 border-info/15' : 'bg-brand-500/5 border-brand-500/15'}`}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{rc.icon}</span>
              <div>
                <h2 className="text-sm font-bold text-white">{user.organization} Dashboard</h2>
                <p className="text-[11px] text-dark-400">
                  {user.role === 'airport_manager' ? `Operations for ${user.assignedAirport} • ${filteredFlights.length} flights` :
                   `${user.assignedAirline} flights • ${filteredFlights.length} tracked`}
                </p>
              </div>
            </div>
          </div>
        )}

        <FilterBar selectedCountry={selectedCountry} onCountryChange={handleCountryChange} flightScope={flightScope} onFlightScopeChange={handleScopeChange} />
        <StatsCards filteredFlights={filteredFlights} globalStats={live.globalStats} />

        {/* Desktop */}
        <div className="hidden md:grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2 space-y-4">
            <WorldMap selectedAirport={selectedAirport} onAirportSelect={handleAirportSelect} filteredAirportCodes={filteredAirportCodes} filteredFlights={filteredFlights} />
            {selectedAirport && <AirportDetail airportCode={selectedAirport} onClose={handleCloseDetail} filteredFlights={filteredFlights} liveAirports={live.airports} />}
          </div>
          <div className="space-y-4">
            <TimeZoneClocks filteredAirportCodes={filteredAirportCodes} />
            <FleetOverview filteredFlights={filteredFlights} />
          </div>
        </div>
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-4 cv-auto">
          <FlightTracker searchQuery={searchQuery} filteredFlights={filteredFlights} />
          <AirportStatus selectedAirport={selectedAirport} onAirportSelect={handleAirportSelect} searchQuery={searchQuery} selectedCountry={selectedCountry} liveAirports={live.airports} />
          <FlightAlerts selectedCountry={selectedCountry} filteredFlights={filteredFlights} liveAlerts={live.alerts} />
        </div>

        {/* Mobile */}
        <div className="md:hidden space-y-3">
          {mobileTab === 'map' && (
            <>
              <WorldMap selectedAirport={selectedAirport} onAirportSelect={handleAirportSelect} filteredAirportCodes={filteredAirportCodes} filteredFlights={filteredFlights} />
              {selectedAirport && <AirportDetail airportCode={selectedAirport} onClose={handleCloseDetail} filteredFlights={filteredFlights} liveAirports={live.airports} />}
              <TimeZoneClocks filteredAirportCodes={filteredAirportCodes} />
              <FleetOverview filteredFlights={filteredFlights} />
            </>
          )}
          {mobileTab === 'flights' && <FlightTracker searchQuery={searchQuery} filteredFlights={filteredFlights} />}
          {mobileTab === 'airports' && <AirportStatus selectedAirport={selectedAirport} onAirportSelect={handleAirportSelect} searchQuery={searchQuery} selectedCountry={selectedCountry} liveAirports={live.airports} />}
          {mobileTab === 'alerts' && <FlightAlerts selectedCountry={selectedCountry} filteredFlights={filteredFlights} liveAlerts={live.alerts} />}
        </div>

        <footer className="border-t border-dark-700/30 pt-4 pb-2">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 mb-2">
            <span className="text-[11px] text-dark-400 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-brand-400" />{filteredFlights.length} tracked</span>
            <span className="text-[11px] text-dark-400 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-info" />{inFlight} in air</span>
            <span className="text-[11px] text-dark-400 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-warning" />{delayed} delayed</span>
            <span className="text-[11px] text-dark-400 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-danger" />{criticalAlerts} urgent</span>
          </div>
          <p className="text-[10px] text-dark-500 text-center">
            SkyPulse v1.0 • 190+ Countries • <kbd className="px-1 py-0.5 bg-dark-800 rounded text-dark-400 text-[9px] font-mono">/</kbd> search • © {new Date().getFullYear()}
          </p>
        </footer>
      </main>

      {/* Mobile nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-dark-900/95 border-t border-dark-700/50 px-2 py-1.5 flex items-center justify-around">
        {([
          {id:'map' as const,icon:<Plane className="w-5 h-5"/>,label:'Map'},
          {id:'flights' as const,icon:<BarChart3 className="w-5 h-5"/>,label:'Flights'},
          {id:'airports' as const,icon:<MapPin className="w-5 h-5"/>,label:'Airports'},
          {id:'alerts' as const,icon:<BellIcon className="w-5 h-5"/>,label:'Alerts',badge:criticalAlerts},
        ]).map(t => (
          <button key={t.id} onClick={() => setMobileTab(t.id)}
            className={`relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors ${mobileTab===t.id?'text-brand-400 bg-brand-500/10':'text-dark-400'}`}>
            {t.icon}<span className="text-[9px] font-semibold">{t.label}</span>
            {t.badge!=null&&t.badge>0&&<span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-danger text-white text-[8px] font-bold rounded-full flex items-center justify-center">{t.badge}</span>}
          </button>
        ))}
      </nav>

      {/* Scroll to top */}
      <button onClick={() => window.scrollTo({top:0,behavior:'smooth'})}
        className={`fixed bottom-20 md:bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-brand-500 text-white shadow-lg shadow-brand-500/25 flex items-center justify-center scroll-top-btn ${showScrollTop?'visible':''}`}>
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Panels */}
      {showNotifications && <NotificationsPanel alerts={live.alerts} onClose={closeNotifications} />}
      {showSettings && <SettingsPanel onClose={closeSettings} onRefresh={live.onRefresh} />}
      {showUserMgmt && hasPermission(user,'manage_users') && <UserManagement onClose={closeUserMgmt} currentUser={user} />}
    </div>
  );
}
