import { useState, useMemo, memo, useCallback } from 'react';
import { airports, flightRoutes, Flight } from '../data/mockData';

function toSVG(lat: number, lng: number): [number, number] {
  return [((lng + 180) / 360) * 1000, ((90 - lat) / 180) * 500];
}
function arc(f: [number,number], t: [number,number]): string {
  const d = Math.sqrt((t[0]-f[0])**2 + (t[1]-f[1])**2);
  return `M${f[0]},${f[1]} Q${(f[0]+t[0])/2},${(f[1]+t[1])/2-d*0.15} ${t[0]},${t[1]}`;
}

const OUTLINE = `M130,120L145,105L160,110L175,95L190,100L200,90L210,95L220,85L240,90L250,85L260,90L270,80L285,85L295,90L305,85L290,100L280,110L270,120L260,130L250,140L240,145L225,155L210,170L200,185L195,200L185,215L175,230L165,245L155,250L145,240L140,225L135,210L130,195L125,180L120,160L125,145Z M310,115L325,110L340,105L350,100L365,95L380,100L395,95L410,100L420,95L435,100L450,105L460,110L470,115L480,120L475,130L465,140L455,145L445,150L440,160L435,170L430,180L425,190L420,200L415,210L410,220L400,230L385,240L370,245L355,250L345,255L335,260L320,270L310,275L305,265L310,255L315,245L325,235L330,225L335,215L330,205L325,195L320,185L315,175L310,165L305,155L305,145L310,135L315,125Z M470,105L490,100L510,95L530,100L545,95L560,100L575,105L590,110L600,115L610,120L620,110L630,105L645,100L660,105L675,110L685,120L695,130L700,140L695,150L685,155L670,160L655,165L640,170L625,175L615,180L610,190L605,200L590,195L575,190L560,185L545,180L535,175L530,170L520,165L510,155L500,145L490,135L480,125L475,115Z M700,100L720,95L740,100L755,95L770,100L785,105L800,100L815,105L825,110L830,120L825,130L815,140L805,150L790,155L775,160L760,165L745,170L730,168L715,160L705,150L700,140L695,130L700,115Z M730,330L745,320L760,315L775,320L790,325L800,335L810,345L815,355L810,365L800,375L785,380L770,378L755,375L740,368L735,355L730,345Z M380,155L395,150L410,152L420,160L430,170L425,180L415,188L400,192L385,188L375,178L375,168Z`;

// Pre-compute airport positions once
const POS: Record<string, [number,number]> = {};
airports.forEach(a => { POS[a.code] = toSVG(a.lat, a.lng); });

interface Props {
  selectedAirport: string | null;
  onAirportSelect: (code: string) => void;
  filteredAirportCodes: Set<string> | null;
  filteredFlights: Flight[];
}

export default memo(function WorldMap({ selectedAirport, onAirportSelect, filteredAirportCodes, filteredFlights }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);

  const activeFlights = useMemo(() => filteredFlights.filter(f => f.status === 'in-flight'), [filteredFlights]);

  const visibleRoutes = useMemo(() => {
    if (!filteredAirportCodes) return flightRoutes;
    const pairs = new Set(filteredFlights.map(f => `${f.origin}-${f.destination}`));
    return flightRoutes.filter(r => pairs.has(`${r.from}-${r.to}`) || pairs.has(`${r.to}-${r.from}`));
  }, [filteredFlights, filteredAirportCodes]);

  const relevant = useMemo(() => {
    if (!filteredAirportCodes) return null;
    const s = new Set<string>();
    filteredFlights.forEach(f => { s.add(f.origin); s.add(f.destination); });
    filteredAirportCodes.forEach(c => s.add(c));
    return s;
  }, [filteredFlights, filteredAirportCodes]);

  const handleClick = useCallback((code: string) => onAirportSelect(code), [onAirportSelect]);

  return (
    <div className="glass-card rounded-xl overflow-hidden relative">
      <div className="absolute top-4 left-4 z-10">
        <h2 className="text-sm font-semibold text-white flex items-center gap-2">
          <span className="w-2 h-2 bg-brand-400 rounded-full animate-pulse-dot" />
          Global Flight Operations
        </h2>
        <p className="text-[11px] text-dark-400 mt-0.5">{activeFlights.length} in air • {filteredAirportCodes ? filteredAirportCodes.size : airports.length} airports</p>
      </div>

      <svg viewBox="0 0 1000 500" className="w-full h-auto" style={{ minHeight: 280 }}>
        <defs>
          <radialGradient id="mapGlow" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#0c1a30" />
            <stop offset="100%" stopColor="#040810" />
          </radialGradient>
        </defs>
        <rect width="1000" height="500" fill="url(#mapGlow)" />
        {/* Grid — static, no key regeneration */}
        <g stroke="#1e293b" strokeWidth="0.5" opacity="0.35">
          {[125,250,375,500,625,750,875].map(x => <line key={x} x1={x} y1="0" x2={x} y2="500" />)}
          {[125,250,375].map(y => <line key={y} x1="0" y1={y} x2="1000" y2={y} />)}
        </g>
        <line x1="0" y1="250" x2="1000" y2="250" stroke="#1e293b" strokeWidth="0.8" strokeDasharray="8,4" opacity="0.4" />
        <path d={OUTLINE} fill="#1e293b" fillOpacity="0.25" stroke="#334155" strokeWidth="1" opacity="0.5" />

        {/* Routes — CSS animated dashes, no JS timer */}
        {visibleRoutes.map((r, i) => {
          const f = POS[r.from], t = POS[r.to];
          if (!f || !t) return null;
          const d = arc(f, t);
          return (
            <g key={i}>
              <path d={d} fill="none" stroke="#3b82f6" strokeWidth="0.8" opacity="0.12" strokeDasharray="4,4" />
              <path d={d} fill="none" stroke="#60a5fa" strokeWidth="1.2" opacity="0.35" strokeDasharray="8,20" className="route-animate" />
            </g>
          );
        })}

        {/* Aircraft — no SVG blur filter */}
        {activeFlights.map(fl => {
          const f = POS[fl.origin], t = POS[fl.destination];
          if (!f || !t || !fl.progress) return null;
          const p = fl.progress / 100;
          const mx = (f[0]+t[0])/2, my = (f[1]+t[1])/2 - Math.sqrt((t[0]-f[0])**2+(t[1]-f[1])**2)*0.15;
          const px = (1-p)*(1-p)*f[0]+2*(1-p)*p*mx+p*p*t[0];
          const py = (1-p)*(1-p)*f[1]+2*(1-p)*p*my+p*p*t[1];
          const dx = 2*(1-p)*(mx-f[0])+2*p*(t[0]-mx);
          const dy = 2*(1-p)*(my-f[1])+2*p*(t[1]-my);
          const ang = Math.atan2(dy,dx)*180/Math.PI;
          return (
            <g key={fl.id}>
              <circle cx={px} cy={py} r="8" fill="#3b82f6" opacity="0.08" />
              <circle cx={px} cy={py} r="4" fill="#3b82f6" opacity="0.2" />
              <g transform={`translate(${px},${py})rotate(${ang})`}><polygon points="-5,0 0,-2.5 5,0 0,2.5" fill="#60a5fa" stroke="#93c5fd" strokeWidth="0.3" /></g>
              <text x={px+9} y={py-6} fill="#93c5fd" fontSize="6" fontFamily="Inter" fontWeight="700">{fl.flightNumber}</text>
              {fl.altitude && <text x={px+9} y={py+1} fill="#64748b" fontSize="4.5" fontFamily="Inter">FL{Math.round(fl.altitude/100)}</text>}
            </g>
          );
        })}

        {/* Airports — no blur filters */}
        {airports.map(ap => {
          const [x,y] = POS[ap.code];
          const sel = selectedAirport === ap.code;
          const hov = hovered === ap.code;
          const dim = relevant !== null && !relevant.has(ap.code);
          const col = ap.status === 'operational' ? '#22c55e' : ap.status === 'delays' ? '#f59e0b' : ap.status === 'severe-delays' ? '#ef4444' : '#64748b';
          return (
            <g key={ap.code} opacity={dim ? 0.18 : 1} className="cursor-pointer"
              onClick={() => handleClick(ap.code)}
              onMouseEnter={() => setHovered(ap.code)} onMouseLeave={() => setHovered(null)}>
              <circle cx={x} cy={y} r={sel ? 5 : hov ? 4.5 : 3} fill={col} opacity={sel ? 1 : 0.8} />
              <circle cx={x} cy={y} r={sel ? 6.5 : 5} fill="none" stroke={col} strokeWidth="0.7" opacity={sel ? 0.5 : 0.25} />
              <text x={x} y={y-9} textAnchor="middle" fill={sel||hov ? '#fff' : '#94a3b8'} fontSize={sel||hov ? '8.5' : '7'} fontFamily="Inter" fontWeight={sel||hov ? '700' : '600'}>{ap.code}</text>
              {hov && !sel && (
                <g>
                  <rect x={x-55} y={y+10} width="110" height="36" rx="4" fill="#0f172a" opacity="0.97" stroke="#334155" strokeWidth="0.5" />
                  <text x={x} y={y+22} textAnchor="middle" fill="#ffffff" fontSize="7" fontFamily="Inter" fontWeight="600">{ap.city}</text>
                  <text x={x} y={y+31} textAnchor="middle" fill="#94a3b8" fontSize="6" fontFamily="Inter">{ap.weather.icon} {ap.weather.temp}°C • 💨 {ap.weather.wind}kts</text>
                  <text x={x} y={y+40} textAnchor="middle" fill={ap.congestion > 70 ? '#f59e0b' : '#22c55e'} fontSize="5.5" fontFamily="Inter" fontWeight="600">Congestion {ap.congestion}%</text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
      <div className="absolute bottom-3 right-4 flex items-center gap-4 text-[10px] text-dark-400">
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-success" />Operational</div>
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-warning" />Delays</div>
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-danger" />Severe</div>
        <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-brand-400 rotate-45" />In-Flight</div>
      </div>
    </div>
  );
});
