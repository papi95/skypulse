import { useState, useRef, useEffect, memo } from 'react';
import { ChevronDown, Plane, MapPin, X, Check, SlidersHorizontal } from 'lucide-react';
import { airports, getUniqueCountries } from '../data/mockData';

export type FlightScope = 'all' | 'domestic' | 'international';

interface FilterBarProps {
  selectedCountry: string;
  onCountryChange: (country: string) => void;
  flightScope: FlightScope;
  onFlightScopeChange: (scope: FlightScope) => void;
}

const countryFlags: Record<string, string> = {
  'United States':'🇺🇸','Canada':'🇨🇦','Mexico':'🇲🇽',
  'Panama':'🇵🇦','Costa Rica':'🇨🇷','Jamaica':'🇯🇲','Dominican Republic':'🇩🇴',
  'Guatemala':'🇬🇹','Honduras':'🇭🇳','El Salvador':'🇸🇻','Nicaragua':'🇳🇮','Belize':'🇧🇿',
  'Cuba':'🇨🇺','Haiti':'🇭🇹','Trinidad & Tobago':'🇹🇹','Bahamas':'🇧🇸','Barbados':'🇧🇧',
  'Antigua & Barbuda':'🇦🇬','Saint Lucia':'🇱🇨','Curaçao':'🇨🇼',
  'Brazil':'🇧🇷','Argentina':'🇦🇷','Colombia':'🇨🇴','Chile':'🇨🇱','Peru':'🇵🇪',
  'Ecuador':'🇪🇨','Bolivia':'🇧🇴','Paraguay':'🇵🇾','Uruguay':'🇺🇾','Venezuela':'🇻🇪',
  'Suriname':'🇸🇷','Guyana':'🇬🇾',
  'United Kingdom':'🇬🇧','France':'🇫🇷','Germany':'🇩🇪','Spain':'🇪🇸','Italy':'🇮🇹',
  'Netherlands':'🇳🇱','Switzerland':'🇨🇭','Austria':'🇦🇹','Portugal':'🇵🇹',
  'Sweden':'🇸🇪','Norway':'🇳🇴','Denmark':'🇩🇰','Finland':'🇫🇮','Ireland':'🇮🇪',
  'Greece':'🇬🇷','Poland':'🇵🇱','Czech Republic':'🇨🇿','Hungary':'🇭🇺',
  'Turkey':'🇹🇷','Iceland':'🇮🇸','Romania':'🇷🇴','Croatia':'🇭🇷','Belgium':'🇧🇪','Russia':'🇷🇺',
  'Albania':'🇦🇱','Bosnia & Herzegovina':'🇧🇦','Bulgaria':'🇧🇬','Cyprus':'🇨🇾',
  'Estonia':'🇪🇪','Georgia':'🇬🇪','Latvia':'🇱🇻','Lithuania':'🇱🇹','Luxembourg':'🇱🇺',
  'Malta':'🇲🇹','Moldova':'🇲🇩','Montenegro':'🇲🇪','North Macedonia':'🇲🇰',
  'Serbia':'🇷🇸','Slovakia':'🇸🇰','Slovenia':'🇸🇮','Ukraine':'🇺🇦','Belarus':'🇧🇾',
  'Kosovo':'🇽🇰','Monaco':'🇲🇨','San Marino':'🇸🇲','Andorra':'🇦🇩','Liechtenstein':'🇱🇮',
  'UAE':'🇦🇪','Qatar':'🇶🇦','Saudi Arabia':'🇸🇦','Oman':'🇴🇲','Bahrain':'🇧🇭',
  'Kuwait':'🇰🇼','Jordan':'🇯🇴','Israel':'🇮🇱','Lebanon':'🇱🇧',
  'Iraq':'🇮🇶','Iran':'🇮🇷','Yemen':'🇾🇪',
  'Kazakhstan':'🇰🇿','Kyrgyzstan':'🇰🇬','Tajikistan':'🇹🇯','Turkmenistan':'🇹🇲',
  'Uzbekistan':'🇺🇿','Afghanistan':'🇦🇫','Mongolia':'🇲🇳','Azerbaijan':'🇦🇿','Armenia':'🇦🇲',
  'South Africa':'🇿🇦','Egypt':'🇪🇬','Morocco':'🇲🇦','Kenya':'🇰🇪','Ethiopia':'🇪🇹',
  'Nigeria':'🇳🇬','Ghana':'🇬🇭','Tanzania':'🇹🇿','Algeria':'🇩🇿',
  'Angola':'🇦🇴','Benin':'🇧🇯','Botswana':'🇧🇼','Burkina Faso':'🇧🇫','Burundi':'🇧🇮',
  'Cameroon':'🇨🇲','Cape Verde':'🇨🇻','DR Congo':'🇨🇩','Congo':'🇨🇬',
  "Côte d'Ivoire":'🇨🇮','Djibouti':'🇩🇯','Eritrea':'🇪🇷','Gabon':'🇬🇦','Gambia':'🇬🇲',
  'Guinea':'🇬🇳','Lesotho':'🇱🇸','Liberia':'🇱🇷','Libya':'🇱🇾','Madagascar':'🇲🇬',
  'Malawi':'🇲🇼','Mali':'🇲🇱','Mauritania':'🇲🇷','Mauritius':'🇲🇺','Mozambique':'🇲🇿',
  'Namibia':'🇳🇦','Niger':'🇳🇪','Rwanda':'🇷🇼','Senegal':'🇸🇳','Seychelles':'🇸🇨',
  'Sierra Leone':'🇸🇱','Somalia':'🇸🇴','South Sudan':'🇸🇸','Sudan':'🇸🇩','Eswatini':'🇸🇿',
  'Togo':'🇹🇬','Tunisia':'🇹🇳','Uganda':'🇺🇬','Zambia':'🇿🇲','Zimbabwe':'🇿🇼',
  'Chad':'🇹🇩','Comoros':'🇰🇲','Equatorial Guinea':'🇬🇶','Central African Republic':'🇨🇫',
  'Guinea-Bissau':'🇬🇼','São Tomé & Príncipe':'🇸🇹',
  'India':'🇮🇳','Pakistan':'🇵🇰','Sri Lanka':'🇱🇰','Bangladesh':'🇧🇩','Nepal':'🇳🇵','Maldives':'🇲🇻',
  'Japan':'🇯🇵','China':'🇨🇳','Hong Kong SAR':'🇭🇰','South Korea':'🇰🇷','Taiwan':'🇹🇼',
  'Singapore':'🇸🇬','Thailand':'🇹🇭','Malaysia':'🇲🇾','Indonesia':'🇮🇩',
  'Philippines':'🇵🇭','Vietnam':'🇻🇳','Myanmar':'🇲🇲','Cambodia':'🇰🇭',
  'Laos':'🇱🇦','Brunei':'🇧🇳','Timor-Leste':'🇹🇱',
  'Australia':'🇦🇺','New Zealand':'🇳🇿','Fiji':'🇫🇯',
  'Papua New Guinea':'🇵🇬','Samoa':'🇼🇸','Tonga':'🇹🇴','Vanuatu':'🇻🇺',
  'Solomon Islands':'🇸🇧','Palau':'🇵🇼','Marshall Islands':'🇲🇭','Kiribati':'🇰🇮',
  'French Polynesia':'🇵🇫','New Caledonia':'🇳🇨',
};

const regionOrder = ['North America','Central America & Caribbean','South America','Europe','Middle East','Central Asia','Africa','South Asia','East Asia','Southeast Asia','Oceania'];

const countryRegionMap: Record<string, string> = {};
airports.forEach(a => { countryRegionMap[a.country] = a.region; });

interface DropdownOption { value: string; label: string; icon?: string; group?: string; }

function CustomDropdown({ value, onChange, options, icon, label, placeholder }: {
  value: string; onChange: (v: string) => void; options: DropdownOption[];
  icon: React.ReactNode; label: string; placeholder: string;
}) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 });

  // Calculate fixed position when opening
  useEffect(() => {
    if (open && btnRef.current) {
      const r = btnRef.current.getBoundingClientRect();
      setPos({ top: r.bottom + 6, left: r.left, width: Math.max(r.width, 230) });
    }
  }, [open]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    function handle(e: MouseEvent) {
      if (btnRef.current?.contains(e.target as Node)) return;
      if (panelRef.current?.contains(e.target as Node)) return;
      setOpen(false);
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, [open]);

  // Close on scroll
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener('scroll', close, { passive: true });
    return () => window.removeEventListener('scroll', close);
  }, [open]);

  const sel = options.find(o => o.value === value);
  const displayLabel = sel?.label || placeholder;
  const displayIcon = sel?.icon;

  const grouped: Record<string, DropdownOption[]> = {};
  options.forEach(o => { const g = o.group || ''; if (!grouped[g]) grouped[g] = []; grouped[g].push(o); });
  const gKeys = Object.keys(grouped).sort((a, b) => {
    if (a === '') return -1; if (b === '') return 1;
    return regionOrder.indexOf(a) - regionOrder.indexOf(b);
  });

  return (
    <>
      <div>
        <label className="text-[9px] uppercase tracking-widest font-semibold text-dark-500 mb-1 block ml-1">{label}</label>
        <button ref={btnRef} onClick={() => setOpen(!open)}
          className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all text-sm min-w-[190px] ${
            open ? 'bg-dark-800 border-brand-500/50 ring-2 ring-brand-500/20' :
            value && value !== 'all' ? 'bg-dark-800/80 border-brand-500/30 text-white' :
            'bg-dark-800/60 border-dark-600/50 text-dark-300 hover:border-dark-500/60'
          }`}>
          <span className="text-dark-400 shrink-0">{icon}</span>
          {displayIcon && <span className="text-base">{displayIcon}</span>}
          <span className="flex-1 text-left truncate font-medium">{displayLabel}</span>
          {value && value !== 'all' && (
            <span onClick={e => { e.stopPropagation(); onChange('all'); setOpen(false); }}
              className="shrink-0 p-0.5 rounded-full hover:bg-dark-600 text-dark-400 hover:text-white">
              <X className="w-3 h-3" />
            </span>
          )}
          <ChevronDown className={`w-3.5 h-3.5 shrink-0 text-dark-400 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Dropdown panel — FIXED position, escapes all stacking contexts */}
      {open && (
        <>
          <div className="fixed inset-0" style={{ zIndex: 9990 }} onClick={() => setOpen(false)} />
          <div ref={panelRef}
            className="fixed rounded-xl border border-dark-600/60 max-h-[340px] overflow-y-auto animate-fade-in-up py-1.5"
            style={{ zIndex: 9991, top: pos.top, left: pos.left, width: pos.width, background: '#0f172a', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8)' }}>
            {gKeys.map((group, gi) => (
              <div key={group || '_root'}>
                {group && <div className={`px-3 py-1.5 text-[9px] uppercase tracking-widest font-bold text-dark-500 ${gi > 0 ? 'border-t border-dark-700/30 mt-1' : ''}`}>{group}</div>}
                {grouped[group].map(opt => (
                  <button key={opt.value} onClick={() => { onChange(opt.value); setOpen(false); }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm transition-colors ${
                      value === opt.value ? 'bg-brand-500/15 text-brand-400' : 'text-dark-200 hover:bg-dark-700/50 hover:text-white'
                    }`}>
                    {opt.icon && <span className="text-base shrink-0">{opt.icon}</span>}
                    <span className="flex-1 text-left font-medium">{opt.label}</span>
                    {value === opt.value && <Check className="w-3.5 h-3.5 text-brand-400 shrink-0" />}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default memo(function FilterBar({ selectedCountry, onCountryChange, flightScope, onFlightScopeChange }: FilterBarProps) {
  const countries = getUniqueCountries();

  const countryOptions: DropdownOption[] = [{ value: 'all', label: 'All Countries', icon: '🌍', group: '' }];
  countries.forEach(c => countryOptions.push({ value: c, label: c, icon: countryFlags[c] || '🏳️', group: countryRegionMap[c] || '' }));

  const scopeOptions: DropdownOption[] = [
    { value: 'all', label: 'All Flights', icon: '🌐' },
    { value: 'domestic', label: 'Local / Domestic', icon: '🏠' },
    { value: 'international', label: 'International', icon: '✈️' },
  ];

  const activeFilterCount = (selectedCountry !== 'all' ? 1 : 0) + (flightScope !== 'all' ? 1 : 0);

  return (
    <div className="rounded-xl px-5 py-3 border border-dark-700/50 glass-card">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex items-center gap-2 self-center mr-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600/20 to-purple-600/20 border border-brand-500/20 flex items-center justify-center">
            <SlidersHorizontal className="w-4 h-4 text-brand-400" />
          </div>
          <div>
            <span className="text-sm font-semibold text-white">Filters</span>
            {activeFilterCount > 0 && <span className="ml-2 text-[10px] font-bold bg-brand-500/20 text-brand-400 px-2 py-0.5 rounded-full">{activeFilterCount} active</span>}
          </div>
        </div>

        <CustomDropdown value={selectedCountry} onChange={onCountryChange} options={countryOptions} icon={<MapPin className="w-4 h-4" />} label="Country" placeholder="All Countries" />
        <CustomDropdown value={flightScope} onChange={v => onFlightScopeChange(v as FlightScope)} options={scopeOptions} icon={<Plane className="w-4 h-4" />} label="Flight Type" placeholder="All Flights" />

        <div className="flex items-center gap-2 self-center ml-auto flex-wrap">
          {selectedCountry !== 'all' && (
            <span className="flex items-center gap-1.5 text-[11px] font-semibold bg-brand-500/10 text-brand-400 border border-brand-500/15 px-2.5 py-1 rounded-lg">
              {countryFlags[selectedCountry] || '🏳️'} {selectedCountry}
              <button onClick={() => onCountryChange('all')} className="ml-0.5 hover:text-white"><X className="w-3 h-3" /></button>
            </span>
          )}
          {flightScope !== 'all' && (
            <span className={`flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg border ${flightScope === 'domestic' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15' : 'bg-purple-500/10 text-purple-400 border-purple-500/15'}`}>
              {flightScope === 'domestic' ? '🏠 Domestic' : '✈️ International'}
              <button onClick={() => onFlightScopeChange('all')} className="ml-0.5 hover:text-white"><X className="w-3 h-3" /></button>
            </span>
          )}
          {activeFilterCount > 0 && (
            <button onClick={() => { onCountryChange('all'); onFlightScopeChange('all'); }}
              className="flex items-center gap-1.5 text-[11px] font-medium text-dark-400 hover:text-danger px-2.5 py-1 rounded-lg hover:bg-danger/5 border border-dark-700/30 hover:border-danger/20 transition-all">
              <X className="w-3 h-3" /> Clear All
            </button>
          )}
        </div>
      </div>
    </div>
  );
});
