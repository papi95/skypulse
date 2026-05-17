import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  airports as baseAirports,
  flights as baseFlights,
  alerts as baseAlerts,
  globalStats as baseGlobalStats,
  Airport, Flight, Alert,
} from '../data/mockData';

// ── Helpers ──
function rand(a: number, b: number) { return Math.floor(Math.random() * (b - a + 1)) + a; }
function randF(a: number, b: number) { return +(Math.random() * (b - a) + a).toFixed(1); }
function pick<T>(a: T[]): T { return a[rand(0, a.length - 1)]; }
function chance(p: number) { return Math.random() * 100 < p; }

const WX: { condition: string; icon: string }[] = [
  {condition:'Clear',icon:'☀️'},{condition:'Sunny',icon:'☀️'},{condition:'Partly Cloudy',icon:'⛅'},
  {condition:'Cloudy',icon:'☁️'},{condition:'Overcast',icon:'☁️'},{condition:'Light Rain',icon:'🌧️'},
  {condition:'Rain',icon:'🌧️'},{condition:'Thunderstorm',icon:'⛈️'},{condition:'Fog',icon:'🌫️'},
  {condition:'Hazy',icon:'🌤️'},{condition:'Snow',icon:'🌨️'},{condition:'Windy',icon:'💨'},
];

const ALERT_TPL: { type: Alert['type']; severity: Alert['severity']; tpl: string }[] = [
  {type:'weather',severity:'critical',tpl:'Severe Weather — {ap}'},{type:'weather',severity:'high',tpl:'Wind Advisory — {ap}'},
  {type:'weather',severity:'medium',tpl:'Fog Advisory — {ap}'},{type:'delay',severity:'high',tpl:'{fn} Major Delay'},
  {type:'delay',severity:'medium',tpl:'Ground Delay — {ap}'},{type:'cancellation',severity:'high',tpl:'{fn} Cancelled'},
  {type:'diversion',severity:'high',tpl:'{fn} Diverted'},{type:'security',severity:'medium',tpl:'Security Alert — {ap}'},
  {type:'info',severity:'low',tpl:'Ops Notice — {ap}'},
];
const ALERT_MSG: Record<string, string> = {
  weather:'Conditions deteriorating. Monitor for updates.',delay:'Flow control in effect. Expect delays.',
  cancellation:'Passengers being rebooked.',diversion:'Aircraft diverted to alternate.',
  security:'Enhanced screening. Allow extra time.',info:'Normal operations resuming.',
};

// ── Simulation functions ──
function simAirports(prev: Airport[]): Airport[] {
  return prev.map(a => {
    if (!chance(45)) return a;
    const w = chance(30) ? pick(WX) : {condition:a.weather.condition,icon:a.weather.icon};
    const temp = Math.round(a.weather.temp + randF(-2, 2));
    const wind = Math.max(0, a.weather.wind + rand(-4, 4));
    const vis = Math.max(1, Math.min(15, a.weather.visibility + rand(-1, 1)));
    const cong = Math.max(10, Math.min(98, a.congestion + rand(-6, 6)));
    const status: Airport['status'] = cong > 85 || vis <= 2 || wind > 30 ? (chance(40) ? 'severe-delays' : 'delays') : cong > 65 || vis <= 5 ? (chance(30) ? 'delays' : 'operational') : 'operational';
    return {...a, weather:{...a.weather,condition:w.condition,icon:w.icon,temp,wind,visibility:vis}, congestion:cong, status};
  });
}

function simFlightsCycle(prev: Flight[]): Flight[] {
  return prev.map(f => {
    if (f.status === 'in-flight' && f.progress != null) {
      const p = Math.min(100, f.progress + rand(3, 10));
      if (p >= 100) return {...f, status:'landed' as const, progress:100, altitude:undefined, speed:undefined};
      if (chance(2)) return {...f, status:'diverted' as const};
      return {...f, progress:p, altitude:f.altitude?f.altitude+rand(-300,300):undefined, speed:f.speed?f.speed+rand(-10,10):undefined};
    }
    if (f.status === 'boarding' && chance(45)) return {...f, status:'in-flight' as const, progress:rand(3,8), altitude:rand(18000,28000), speed:rand(320,480)};
    if (f.status === 'on-time') { if (chance(18)) return {...f, status:'boarding' as const}; if (chance(7)) return {...f, status:'delayed' as const, delay:rand(15,75)}; }
    if (f.status === 'delayed') { if (chance(22)) return {...f, status:'boarding' as const, delay:undefined}; if (chance(4)) return {...f, status:'cancelled' as const, delay:undefined}; return {...f, delay:Math.max(5,(f.delay||30)+rand(-8,12))}; }
    if (f.status === 'landed' && chance(25)) return {...f, status:'on-time' as const, progress:undefined, altitude:undefined, speed:undefined};
    if (f.status === 'cancelled' && chance(12)) return {...f, status:'on-time' as const};
    if (f.status === 'diverted' && chance(25)) return {...f, status:'landed' as const};
    return f;
  });
}

function simAlerts(prev: Alert[], airports: Airport[], flights: Flight[]): Alert[] {
  const kept = prev.slice(0, 8);
  const now = Date.now();
  const fresh: Alert[] = [];
  for (let i = 0; i < rand(1, 3); i++) {
    const t = pick(ALERT_TPL), ap = pick(airports), fl = pick(flights);
    fresh.push({id:`A${now}-${i}`,type:t.type,severity:t.severity,
      title:t.tpl.replace('{ap}',`${ap.city} ${ap.code}`).replace('{fn}',fl.flightNumber),
      message:ALERT_MSG[t.type]||ALERT_MSG.info, time:`${rand(1,50)} min ago`,
      airport:['weather','security','info'].includes(t.type)?ap.code:undefined,
      flight:['delay','cancellation','diversion'].includes(t.type)?fl.flightNumber:undefined,
    });
  }
  return [...fresh,...kept].slice(0,12);
}

function simStats(s: typeof baseGlobalStats) {
  return {...s,
    totalFlightsActive:Math.max(10000,s.totalFlightsActive+rand(-100,120)),
    totalFlightsToday:s.totalFlightsToday+rand(40,200),
    avgOnTimeRate:+Math.max(60,Math.min(98,s.avgOnTimeRate+randF(-1,1))).toFixed(1),
    totalPassengers:s.totalPassengers+rand(3000,15000),
    cancelledFlights:Math.max(0,s.cancelledFlights+rand(-10,15)),
    delayedFlights:Math.max(0,s.delayedFlights+rand(-80,100)),
    avgDelayMinutes:Math.max(5,s.avgDelayMinutes+rand(-2,3)),
    fuelPriceIndex:+Math.max(1.5,Math.min(4,s.fuelPriceIndex+randF(-0.06,0.06))).toFixed(2),
    airspaceUtilization:Math.max(40,Math.min(95,s.airspaceUtilization+rand(-2,2))),
  };
}

function tickProgress(prev: Flight[]): Flight[] {
  let changed = false;
  const out = prev.map(f => {
    if (f.status !== 'in-flight' || f.progress == null) return f;
    changed = true;
    return {...f, progress:Math.min(99, f.progress+rand(1,2)), speed:f.speed?f.speed+rand(-3,3):undefined};
  });
  return changed ? out : prev;
}

// ── API airline flags — hoisted outside function so it's created once ──
const API_FLAGS: Record<string,string> = {
  'AA':'🇺🇸','UA':'🇺🇸','DL':'🇺🇸','WN':'🇺🇸','B6':'🇺🇸','AS':'🇺🇸','NK':'🇺🇸','F9':'🇺🇸',
  'BA':'🇬🇧','VS':'🇬🇧','EK':'🇦🇪','EY':'🇦🇪','QR':'🇶🇦','SV':'🇸🇦',
  'LH':'🇩🇪','AF':'🇫🇷','KL':'🇳🇱','IB':'🇪🇸','AZ':'🇮🇹','LX':'🇨🇭','OS':'🇦🇹','TP':'🇵🇹',
  'SK':'🇸🇪','AY':'🇫🇮','EI':'🇮🇪','SU':'🇷🇺','TK':'🇹🇷','LO':'🇵🇱',
  'AC':'🇨🇦','AM':'🇲🇽','AV':'🇨🇴','LA':'🇨🇱','CM':'🇵🇦','AR':'🇦🇷','G3':'🇧🇷',
  'SQ':'🇸🇬','TG':'🇹🇭','MH':'🇲🇾','GA':'🇮🇩','PR':'🇵🇭','VN':'🇻🇳','CX':'🇭🇰',
  'QF':'🇦🇺','NZ':'🇳🇿','NH':'🇯🇵','JL':'🇯🇵','CA':'🇨🇳','MU':'🇨🇳','OZ':'🇰🇷','KE':'🇰🇷',
  'AI':'🇮🇳','6E':'🇮🇳','PK':'🇵🇰','ET':'🇪🇹','SA':'🇿🇦','KQ':'🇰🇪','MS':'🇪🇬',
};

function fmtTime(s: string|null): string {
  if(!s) return '--:--';
  try { const d=new Date(s); return `${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`; }
  catch{ return '--:--'; }
}

// ══════════════════════════════
//  Main Hook
// ══════════════════════════════
const INTERVAL = 5 * 60 * 1000;

export interface LiveData {
  airports: Airport[];
  flights: Flight[];
  alerts: Alert[];
  globalStats: typeof baseGlobalStats;
  lastUpdated: Date;
  countdownRef: React.RefObject<HTMLSpanElement | null>;
  onRefresh: () => void;
  updateCycle: number;
  isLive: boolean;
  apiStatus: string;
}

export function useLiveData(): LiveData {
  const [airports, setAirports] = useState(baseAirports);
  const [simFlightsData, setSimFlights] = useState(baseFlights);
  const [apiFlightsData, setApiFlights] = useState<Flight[]>([]);
  const [isLive, setIsLive] = useState(false);
  const [apiStatus, setApiStatus] = useState('Connecting...');
  const [alerts, setAlerts] = useState(baseAlerts);
  const [stats, setStats] = useState(baseGlobalStats);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [cycle, setCycle] = useState(0);
  const countdownRef = useRef<HTMLSpanElement | null>(null);
  const secsLeft = useRef(INTERVAL / 1000);

  // Stable merged flights — only recalculates when either source changes
  const flights = useMemo(() =>
    apiFlightsData.length > 0 ? [...apiFlightsData, ...simFlightsData] : simFlightsData,
  [apiFlightsData, simFlightsData]);

  // API fetch — tries multiple CORS proxies to bypass HTTP/HTTPS mixed content block
  const fetchAPI = useCallback(async () => {
    if (document.hidden) return;
    const apiUrl = 'http://api.aviationstack.com/v1/flights?access_key=ac7ac5b11d05d65eb994d0d8cc17e937&limit=100';
    const urls = [
      // Direct HTTPS (works if AviationStack upgraded your plan)
      'https://api.aviationstack.com/v1/flights?access_key=ac7ac5b11d05d65eb994d0d8cc17e937&limit=100',
      // CORS proxies — multiple fallbacks
      `https://api.allorigins.win/raw?url=${encodeURIComponent(apiUrl)}`,
      `https://corsproxy.io/?${encodeURIComponent(apiUrl)}`,
      `https://cors-anywhere.herokuapp.com/${apiUrl}`,
      `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(apiUrl)}`,
      `https://thingproxy.freeboard.io/fetch/${apiUrl}`,
    ];
    for (const url of urls) {
      try {
        const res = await fetch(url, {signal: AbortSignal.timeout(12000)});
        if (!res.ok) continue;
        const json = await res.json();
        if (!json.data || !Array.isArray(json.data) || json.data.length === 0) continue;
        const mapped: Flight[] = [];
        for (let i = 0; i < json.data.length; i++) {
          const raw = json.data[i];
          const fi = raw.flight?.iata, di = raw.departure?.iata, ai = raw.arrival?.iata;
          if (!fi || !di || !ai || !raw.airline?.name || raw.airline.name === 'empty') continue;
          const delay = raw.departure?.delay || raw.arrival?.delay || 0;
          const st = raw.flight_status;
          const status: Flight['status'] = st==='active'?'in-flight':st==='landed'?'landed':st==='cancelled'?'cancelled':st==='diverted'?'diverted':delay>15?'delayed':'on-time';
          mapped.push({
            id:`LIVE-${i}-${fi}`, flightNumber:fi.replace(/(\D+)(\d+)/,'$1 $2').toUpperCase(),
            airline:raw.airline.name, airlineLogo:API_FLAGS[raw.airline?.iata||'']||'✈️',
            origin:di, destination:ai, departureTime:fmtTime(raw.departure?.scheduled), arrivalTime:fmtTime(raw.arrival?.scheduled),
            status, gate:raw.departure?.gate||'-', terminal:raw.departure?.terminal||'-', aircraft:raw.aircraft?.iata||'Unknown',
            altitude:raw.live?.altitude?Math.round(raw.live.altitude*3.281):undefined,
            speed:raw.live?.speed_horizontal?Math.round(raw.live.speed_horizontal*0.621):undefined,
            progress:raw.live&&status==='in-flight'?Math.min(95,rand(15,85)):undefined,
            delay:delay>0?delay:undefined, passengers:rand(80,280),
          });
        }
        if (mapped.length > 0) {
          setApiFlights(mapped); setIsLive(true);
          setApiStatus(`Live — ${mapped.length} flights via AviationStack`);
          return;
        }
      } catch { continue; }
    }
    setApiStatus('Simulation mode — real-time data simulated'); setIsLive(false);
  }, []);

  // Single unified run — simulates AND fetches API
  const run = useCallback(() => {
    setAirports(p => simAirports(p));
    setSimFlights(p => {
      const next = simFlightsCycle(p);
      setAirports(ap => { setAlerts(al => simAlerts(al, ap, next)); return ap; });
      return next;
    });
    setStats(p => simStats(p));
    setLastUpdated(new Date());
    secsLeft.current = INTERVAL / 1000;
    setCycle(c => c + 1);
    fetchAPI();
  }, [fetchAPI]);

  // Initial API fetch on mount
  useEffect(() => { fetchAPI(); }, [fetchAPI]);

  // Single 5-min interval for everything
  useEffect(() => { const id = setInterval(run, INTERVAL); return () => clearInterval(id); }, [run]);

  // 30s progress tick
  useEffect(() => { const id = setInterval(() => setSimFlights(tickProgress), 30000); return () => clearInterval(id); }, []);

  // Tab visibility — refetch on return
  useEffect(() => {
    const h = () => { if (!document.hidden) fetchAPI(); };
    document.addEventListener('visibilitychange', h);
    return () => document.removeEventListener('visibilitychange', h);
  }, [fetchAPI]);

  // Countdown — DOM-only, zero re-renders
  useEffect(() => {
    const id = setInterval(() => {
      secsLeft.current = Math.max(0, secsLeft.current - 1);
      if (countdownRef.current) {
        const m = Math.floor(secsLeft.current / 60);
        const s = secsLeft.current % 60;
        countdownRef.current.textContent = `${m}:${s.toString().padStart(2,'0')}`;
      }
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return { airports, flights, alerts, globalStats: stats, lastUpdated, countdownRef, onRefresh: run, updateCycle: cycle, isLive, apiStatus };
}
