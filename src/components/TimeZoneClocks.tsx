import { memo } from 'react';
import { useTime, formatTimeForTimezone, formatDateForTimezone } from '../hooks/useTime';
import { airports } from '../data/mockData';

interface Props { filteredAirportCodes: Set<string> | null; }

// Pre-compute clock data once (module-level)
const PREFERRED = ['LAX','ORD','JFK','LHR','CDG','IST','DXB','SIN','HND','SYD'];
const CLOCK_DATA: { tz: string; city: string; code: string }[] = (() => {
  const seen = new Set<string>();
  const out: { tz: string; city: string; code: string }[] = [];
  const sorted = [...airports].sort((a,b) => {
    const ai = PREFERRED.indexOf(a.code), bi = PREFERRED.indexOf(b.code);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return 0;
  });
  for (const a of sorted) {
    if (!seen.has(a.timezone) && out.length < 10) {
      seen.add(a.timezone);
      out.push({ tz: a.timezone, city: a.city, code: a.code });
    }
  }
  return out;
})();

// Pre-compute hour marker positions (never changes)
const MARKERS = Array.from({ length: 12 }, (_, i) => {
  const a = (i * 30 - 90) * Math.PI / 180;
  return { x1: 50+Math.cos(a)*38, y1: 50+Math.sin(a)*38, x2: 50+Math.cos(a)*42, y2: 50+Math.sin(a)*42, major: i%3===0 };
});

const ClockFace = memo(function ClockFace({ tz, city, code, isDimmed }: { tz: string; city: string; code: string; isDimmed: boolean }) {
  const now = useTime(); // shared single timer
  const t = formatTimeForTimezone(now, tz);
  const d = formatDateForTimezone(now, tz);
  const [hh, mm, ss] = t.split(':').map(Number);
  const hDeg = (hh % 12) * 30 + mm * 0.5;
  const mDeg = mm * 6;
  const sDeg = ss * 6;
  const day = hh >= 6 && hh < 20;

  return (
    <div className={`flex flex-col items-center gap-1.5 p-2 rounded-xl glass-card-light transition-opacity ${isDimmed ? 'opacity-25' : ''}`}>
      <svg viewBox="0 0 100 100" className="w-14 h-14 lg:w-[72px] lg:h-[72px]">
        <circle cx="50" cy="50" r="46" fill={day ? '#0f172a' : '#020617'} stroke="#334155" strokeWidth="1.5" />
        {MARKERS.map((m, i) => <line key={i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke={m.major ? '#64748b' : '#334155'} strokeWidth={m.major ? '2' : '1'} strokeLinecap="round" />)}
        <line x1="50" y1="50" x2={50+Math.cos((hDeg-90)*Math.PI/180)*24} y2={50+Math.sin((hDeg-90)*Math.PI/180)*24} stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="50" y1="50" x2={50+Math.cos((mDeg-90)*Math.PI/180)*32} y2={50+Math.sin((mDeg-90)*Math.PI/180)*32} stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="50" y1="50" x2={50+Math.cos((sDeg-90)*Math.PI/180)*35} y2={50+Math.sin((sDeg-90)*Math.PI/180)*35} stroke="#3b82f6" strokeWidth="0.8" strokeLinecap="round" />
        <circle cx="50" cy="50" r="2" fill="#3b82f6" />
      </svg>
      <div className="text-center">
        <div className="font-mono text-[11px] font-bold text-white">{t}</div>
        <div className="text-[10px] text-dark-400">{city}</div>
        <div className="flex items-center justify-center gap-1 mt-0.5">
          <span className="text-[9px] font-mono text-dark-500 bg-dark-800 px-1 py-0.5 rounded">{code}</span>
          <span className="text-[8px] text-dark-500">{d}</span>
        </div>
      </div>
    </div>
  );
});

export default memo(function TimeZoneClocks({ filteredAirportCodes }: Props) {
  return (
    <div className="glass-card rounded-xl p-4">
      <h3 className="text-xs font-semibold text-dark-300 uppercase tracking-wider mb-3 flex items-center gap-2">
        🕐 World Clocks
      </h3>
      <div className="grid grid-cols-5 lg:grid-cols-10 gap-1.5">
        {CLOCK_DATA.map(c => (
          <ClockFace key={c.code} tz={c.tz} city={c.city} code={c.code}
            isDimmed={filteredAirportCodes !== null && !filteredAirportCodes.has(c.code)} />
        ))}
      </div>
    </div>
  );
});
