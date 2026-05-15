export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  region: string;
  lat: number;
  lng: number;
  timezone: string;
  utcOffset: number;
  terminal_count: number;
  daily_flights: number;
  status: 'operational' | 'delays' | 'severe-delays' | 'closed';
  weather: {
    temp: number;
    condition: string;
    icon: string;
    wind: number;
    visibility: number;
  };
  congestion: number;
}

export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  airlineLogo: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  status: 'on-time' | 'delayed' | 'boarding' | 'in-flight' | 'landed' | 'cancelled' | 'diverted';
  gate: string;
  terminal: string;
  aircraft: string;
  altitude?: number;
  speed?: number;
  progress?: number;
  delay?: number;
  passengers: number;
}

export interface Alert {
  id: string;
  type: 'delay' | 'cancellation' | 'weather' | 'security' | 'diversion' | 'info';
  title: string;
  message: string;
  time: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  airport?: string;
  flight?: string;
}

import { extraAirports } from './extraAirports';

// ═══════════════════════════════════════════════
//  AIRPORTS — worldwide coverage (190+ countries)
// ═══════════════════════════════════════════════
export const airports: Airport[] = [
  // ── NORTH AMERICA ──
  { code:'JFK', name:'John F. Kennedy International', city:'New York', country:'United States', region:'North America', lat:40.6413, lng:-73.7781, timezone:'America/New_York', utcOffset:-5, terminal_count:6, daily_flights:1234, status:'operational', weather:{temp:18,condition:'Partly Cloudy',icon:'⛅',wind:15,visibility:10}, congestion:72 },
  { code:'LAX', name:'Los Angeles International', city:'Los Angeles', country:'United States', region:'North America', lat:33.9425, lng:-118.4081, timezone:'America/Los_Angeles', utcOffset:-8, terminal_count:9, daily_flights:1150, status:'operational', weather:{temp:24,condition:'Sunny',icon:'☀️',wind:10,visibility:15}, congestion:65 },
  { code:'ORD', name:"O'Hare International", city:'Chicago', country:'United States', region:'North America', lat:41.9742, lng:-87.9073, timezone:'America/Chicago', utcOffset:-6, terminal_count:4, daily_flights:1890, status:'severe-delays', weather:{temp:8,condition:'Snow',icon:'🌨️',wind:32,visibility:2}, congestion:92 },
  { code:'ATL', name:'Hartsfield-Jackson Atlanta', city:'Atlanta', country:'United States', region:'North America', lat:33.6407, lng:-84.4277, timezone:'America/New_York', utcOffset:-5, terminal_count:2, daily_flights:2700, status:'operational', weather:{temp:22,condition:'Clear',icon:'☀️',wind:8,visibility:14}, congestion:78 },
  { code:'DFW', name:'Dallas/Fort Worth International', city:'Dallas', country:'United States', region:'North America', lat:32.8998, lng:-97.0403, timezone:'America/Chicago', utcOffset:-6, terminal_count:5, daily_flights:1800, status:'operational', weather:{temp:28,condition:'Sunny',icon:'☀️',wind:12,visibility:15}, congestion:68 },
  { code:'SFO', name:'San Francisco International', city:'San Francisco', country:'United States', region:'North America', lat:37.6213, lng:-122.3790, timezone:'America/Los_Angeles', utcOffset:-8, terminal_count:4, daily_flights:980, status:'operational', weather:{temp:17,condition:'Fog',icon:'🌫️',wind:12,visibility:4}, congestion:60 },
  { code:'MIA', name:'Miami International', city:'Miami', country:'United States', region:'North America', lat:25.7959, lng:-80.2870, timezone:'America/New_York', utcOffset:-5, terminal_count:3, daily_flights:1050, status:'operational', weather:{temp:30,condition:'Humid',icon:'🌤️',wind:14,visibility:12}, congestion:70 },
  { code:'YYZ', name:'Toronto Pearson International', city:'Toronto', country:'Canada', region:'North America', lat:43.6777, lng:-79.6248, timezone:'America/Toronto', utcOffset:-5, terminal_count:2, daily_flights:1200, status:'operational', weather:{temp:12,condition:'Cloudy',icon:'☁️',wind:18,visibility:9}, congestion:62 },
  { code:'YVR', name:'Vancouver International', city:'Vancouver', country:'Canada', region:'North America', lat:49.1947, lng:-123.1792, timezone:'America/Vancouver', utcOffset:-8, terminal_count:2, daily_flights:780, status:'operational', weather:{temp:14,condition:'Rain',icon:'🌧️',wind:16,visibility:7}, congestion:50 },
  { code:'YUL', name:'Montréal-Trudeau International', city:'Montréal', country:'Canada', region:'North America', lat:45.4706, lng:-73.7408, timezone:'America/Toronto', utcOffset:-5, terminal_count:1, daily_flights:620, status:'operational', weather:{temp:8,condition:'Partly Cloudy',icon:'⛅',wind:14,visibility:11}, congestion:45 },
  { code:'MEX', name:'Mexico City International', city:'Mexico City', country:'Mexico', region:'North America', lat:19.4363, lng:-99.0721, timezone:'America/Mexico_City', utcOffset:-6, terminal_count:2, daily_flights:950, status:'delays', weather:{temp:20,condition:'Hazy',icon:'🌤️',wind:8,visibility:6}, congestion:82 },
  { code:'CUN', name:'Cancún International', city:'Cancún', country:'Mexico', region:'North America', lat:21.0365, lng:-86.8771, timezone:'America/Cancun', utcOffset:-5, terminal_count:4, daily_flights:540, status:'operational', weather:{temp:31,condition:'Sunny',icon:'☀️',wind:10,visibility:15}, congestion:55 },

  // ── CENTRAL AMERICA & CARIBBEAN ──
  { code:'PTY', name:'Tocumen International', city:'Panama City', country:'Panama', region:'Central America & Caribbean', lat:9.0714, lng:-79.3835, timezone:'America/Panama', utcOffset:-5, terminal_count:2, daily_flights:350, status:'operational', weather:{temp:29,condition:'Thunderstorm',icon:'⛈️',wind:12,visibility:6}, congestion:48 },
  { code:'SJO', name:'Juan Santamaría International', city:'San José', country:'Costa Rica', region:'Central America & Caribbean', lat:9.9939, lng:-84.2088, timezone:'America/Costa_Rica', utcOffset:-6, terminal_count:1, daily_flights:200, status:'operational', weather:{temp:24,condition:'Partly Cloudy',icon:'⛅',wind:8,visibility:10}, congestion:40 },
  { code:'MBJ', name:'Sangster International', city:'Montego Bay', country:'Jamaica', region:'Central America & Caribbean', lat:18.5037, lng:-77.9134, timezone:'America/Jamaica', utcOffset:-5, terminal_count:1, daily_flights:120, status:'operational', weather:{temp:30,condition:'Sunny',icon:'☀️',wind:14,visibility:15}, congestion:35 },
  { code:'SDQ', name:'Las Américas International', city:'Santo Domingo', country:'Dominican Republic', region:'Central America & Caribbean', lat:18.4297, lng:-69.6689, timezone:'America/Santo_Domingo', utcOffset:-4, terminal_count:2, daily_flights:180, status:'operational', weather:{temp:29,condition:'Clear',icon:'☀️',wind:10,visibility:14}, congestion:42 },

  // ── SOUTH AMERICA ──
  { code:'GRU', name:'São Paulo–Guarulhos', city:'São Paulo', country:'Brazil', region:'South America', lat:-23.4356, lng:-46.4731, timezone:'America/Sao_Paulo', utcOffset:-3, terminal_count:3, daily_flights:850, status:'operational', weather:{temp:22,condition:'Overcast',icon:'☁️',wind:10,visibility:8}, congestion:72 },
  { code:'GIG', name:'Rio de Janeiro–Galeão', city:'Rio de Janeiro', country:'Brazil', region:'South America', lat:-22.8100, lng:-43.2505, timezone:'America/Sao_Paulo', utcOffset:-3, terminal_count:2, daily_flights:450, status:'operational', weather:{temp:27,condition:'Sunny',icon:'☀️',wind:12,visibility:14}, congestion:55 },
  { code:'EZE', name:'Ministro Pistarini (Ezeiza)', city:'Buenos Aires', country:'Argentina', region:'South America', lat:-34.8222, lng:-58.5358, timezone:'America/Argentina/Buenos_Aires', utcOffset:-3, terminal_count:3, daily_flights:520, status:'operational', weather:{temp:18,condition:'Clear',icon:'☀️',wind:14,visibility:13}, congestion:58 },
  { code:'BOG', name:'El Dorado International', city:'Bogotá', country:'Colombia', region:'South America', lat:4.7016, lng:-74.1469, timezone:'America/Bogota', utcOffset:-5, terminal_count:2, daily_flights:680, status:'operational', weather:{temp:16,condition:'Cloudy',icon:'☁️',wind:8,visibility:9}, congestion:65 },
  { code:'SCL', name:'Arturo Merino Benítez', city:'Santiago', country:'Chile', region:'South America', lat:-33.3930, lng:-70.7858, timezone:'America/Santiago', utcOffset:-4, terminal_count:2, daily_flights:480, status:'operational', weather:{temp:20,condition:'Clear',icon:'☀️',wind:10,visibility:14}, congestion:52 },
  { code:'LIM', name:'Jorge Chávez International', city:'Lima', country:'Peru', region:'South America', lat:-12.0219, lng:-77.1143, timezone:'America/Lima', utcOffset:-5, terminal_count:1, daily_flights:420, status:'operational', weather:{temp:19,condition:'Overcast',icon:'☁️',wind:8,visibility:7}, congestion:60 },

  // ── EUROPE ──
  { code:'LHR', name:'Heathrow Airport', city:'London', country:'United Kingdom', region:'Europe', lat:51.4700, lng:-0.4543, timezone:'Europe/London', utcOffset:0, terminal_count:4, daily_flights:1350, status:'delays', weather:{temp:12,condition:'Overcast',icon:'☁️',wind:22,visibility:7}, congestion:85 },
  { code:'LGW', name:'Gatwick Airport', city:'London', country:'United Kingdom', region:'Europe', lat:51.1537, lng:-0.1821, timezone:'Europe/London', utcOffset:0, terminal_count:2, daily_flights:820, status:'operational', weather:{temp:12,condition:'Cloudy',icon:'☁️',wind:18,visibility:8}, congestion:62 },
  { code:'MAN', name:'Manchester Airport', city:'Manchester', country:'United Kingdom', region:'Europe', lat:53.3537, lng:-2.2750, timezone:'Europe/London', utcOffset:0, terminal_count:3, daily_flights:640, status:'operational', weather:{temp:10,condition:'Rain',icon:'🌧️',wind:20,visibility:6}, congestion:52 },
  { code:'EDI', name:'Edinburgh Airport', city:'Edinburgh', country:'United Kingdom', region:'Europe', lat:55.9500, lng:-3.3725, timezone:'Europe/London', utcOffset:0, terminal_count:1, daily_flights:350, status:'operational', weather:{temp:9,condition:'Drizzle',icon:'🌧️',wind:22,visibility:5}, congestion:40 },
  { code:'CDG', name:'Charles de Gaulle', city:'Paris', country:'France', region:'Europe', lat:49.0097, lng:2.5479, timezone:'Europe/Paris', utcOffset:1, terminal_count:3, daily_flights:1280, status:'delays', weather:{temp:14,condition:'Fog',icon:'🌫️',wind:5,visibility:2}, congestion:78 },
  { code:'FRA', name:'Frankfurt Airport', city:'Frankfurt', country:'Germany', region:'Europe', lat:50.0379, lng:8.5622, timezone:'Europe/Berlin', utcOffset:1, terminal_count:2, daily_flights:1320, status:'operational', weather:{temp:16,condition:'Cloudy',icon:'☁️',wind:18,visibility:9}, congestion:70 },
  { code:'MUC', name:'Munich Airport', city:'Munich', country:'Germany', region:'Europe', lat:48.3538, lng:11.7861, timezone:'Europe/Berlin', utcOffset:1, terminal_count:2, daily_flights:1050, status:'operational', weather:{temp:14,condition:'Partly Cloudy',icon:'⛅',wind:12,visibility:12}, congestion:58 },
  { code:'MAD', name:'Adolfo Suárez Madrid–Barajas', city:'Madrid', country:'Spain', region:'Europe', lat:40.4983, lng:-3.5676, timezone:'Europe/Madrid', utcOffset:1, terminal_count:4, daily_flights:1150, status:'operational', weather:{temp:26,condition:'Sunny',icon:'☀️',wind:8,visibility:15}, congestion:64 },
  { code:'BCN', name:'Barcelona–El Prat', city:'Barcelona', country:'Spain', region:'Europe', lat:41.2974, lng:2.0833, timezone:'Europe/Madrid', utcOffset:1, terminal_count:2, daily_flights:880, status:'operational', weather:{temp:22,condition:'Clear',icon:'☀️',wind:10,visibility:14}, congestion:60 },
  { code:'FCO', name:'Leonardo da Vinci–Fiumicino', city:'Rome', country:'Italy', region:'Europe', lat:41.8003, lng:12.2389, timezone:'Europe/Rome', utcOffset:1, terminal_count:4, daily_flights:920, status:'operational', weather:{temp:24,condition:'Sunny',icon:'☀️',wind:8,visibility:15}, congestion:62 },
  { code:'MXP', name:'Milan Malpensa', city:'Milan', country:'Italy', region:'Europe', lat:45.6306, lng:8.7281, timezone:'Europe/Rome', utcOffset:1, terminal_count:2, daily_flights:680, status:'operational', weather:{temp:20,condition:'Partly Cloudy',icon:'⛅',wind:10,visibility:12}, congestion:50 },
  { code:'AMS', name:'Amsterdam Schiphol', city:'Amsterdam', country:'Netherlands', region:'Europe', lat:52.3105, lng:4.7683, timezone:'Europe/Amsterdam', utcOffset:1, terminal_count:1, daily_flights:1350, status:'operational', weather:{temp:13,condition:'Windy',icon:'💨',wind:28,visibility:10}, congestion:74 },
  { code:'ZRH', name:'Zurich Airport', city:'Zurich', country:'Switzerland', region:'Europe', lat:47.4647, lng:8.5492, timezone:'Europe/Zurich', utcOffset:1, terminal_count:3, daily_flights:750, status:'operational', weather:{temp:15,condition:'Clear',icon:'☀️',wind:8,visibility:14}, congestion:55 },
  { code:'VIE', name:'Vienna International', city:'Vienna', country:'Austria', region:'Europe', lat:48.1103, lng:16.5697, timezone:'Europe/Vienna', utcOffset:1, terminal_count:4, daily_flights:680, status:'operational', weather:{temp:17,condition:'Partly Cloudy',icon:'⛅',wind:10,visibility:12}, congestion:48 },
  { code:'LIS', name:'Humberto Delgado', city:'Lisbon', country:'Portugal', region:'Europe', lat:38.7756, lng:-9.1354, timezone:'Europe/Lisbon', utcOffset:0, terminal_count:2, daily_flights:620, status:'operational', weather:{temp:22,condition:'Sunny',icon:'☀️',wind:14,visibility:15}, congestion:58 },
  { code:'ARN', name:'Stockholm Arlanda', city:'Stockholm', country:'Sweden', region:'Europe', lat:59.6498, lng:17.9238, timezone:'Europe/Stockholm', utcOffset:1, terminal_count:4, daily_flights:520, status:'operational', weather:{temp:8,condition:'Overcast',icon:'☁️',wind:12,visibility:9}, congestion:42 },
  { code:'OSL', name:'Oslo Gardermoen', city:'Oslo', country:'Norway', region:'Europe', lat:60.1976, lng:11.1004, timezone:'Europe/Oslo', utcOffset:1, terminal_count:1, daily_flights:480, status:'operational', weather:{temp:6,condition:'Light Rain',icon:'🌧️',wind:14,visibility:7}, congestion:40 },
  { code:'CPH', name:'Copenhagen Airport', city:'Copenhagen', country:'Denmark', region:'Europe', lat:55.6181, lng:12.6560, timezone:'Europe/Copenhagen', utcOffset:1, terminal_count:3, daily_flights:740, status:'operational', weather:{temp:10,condition:'Windy',icon:'💨',wind:24,visibility:10}, congestion:52 },
  { code:'HEL', name:'Helsinki-Vantaa', city:'Helsinki', country:'Finland', region:'Europe', lat:60.3172, lng:24.9633, timezone:'Europe/Helsinki', utcOffset:2, terminal_count:2, daily_flights:450, status:'operational', weather:{temp:4,condition:'Snow',icon:'🌨️',wind:10,visibility:5}, congestion:35 },
  { code:'DUB', name:'Dublin Airport', city:'Dublin', country:'Ireland', region:'Europe', lat:53.4264, lng:-6.2499, timezone:'Europe/Dublin', utcOffset:0, terminal_count:2, daily_flights:650, status:'operational', weather:{temp:11,condition:'Rain',icon:'🌧️',wind:20,visibility:6}, congestion:55 },
  { code:'ATH', name:'Athens International', city:'Athens', country:'Greece', region:'Europe', lat:37.9364, lng:23.9445, timezone:'Europe/Athens', utcOffset:2, terminal_count:2, daily_flights:560, status:'operational', weather:{temp:28,condition:'Sunny',icon:'☀️',wind:12,visibility:15}, congestion:58 },
  { code:'WAW', name:'Warsaw Chopin', city:'Warsaw', country:'Poland', region:'Europe', lat:52.1672, lng:20.9679, timezone:'Europe/Warsaw', utcOffset:1, terminal_count:2, daily_flights:480, status:'operational', weather:{temp:12,condition:'Cloudy',icon:'☁️',wind:14,visibility:10}, congestion:45 },
  { code:'PRG', name:'Václav Havel Airport', city:'Prague', country:'Czech Republic', region:'Europe', lat:50.1008, lng:14.2600, timezone:'Europe/Prague', utcOffset:1, terminal_count:2, daily_flights:420, status:'operational', weather:{temp:14,condition:'Partly Cloudy',icon:'⛅',wind:10,visibility:11}, congestion:48 },
  { code:'BUD', name:'Budapest Ferenc Liszt', city:'Budapest', country:'Hungary', region:'Europe', lat:47.4369, lng:19.2556, timezone:'Europe/Budapest', utcOffset:1, terminal_count:2, daily_flights:350, status:'operational', weather:{temp:18,condition:'Clear',icon:'☀️',wind:8,visibility:14}, congestion:42 },
  { code:'IST', name:'Istanbul Airport', city:'Istanbul', country:'Turkey', region:'Europe', lat:41.2753, lng:28.7519, timezone:'Europe/Istanbul', utcOffset:3, terminal_count:1, daily_flights:1400, status:'operational', weather:{temp:20,condition:'Clear',icon:'☀️',wind:9,visibility:14}, congestion:66 },
  { code:'KEF', name:'Keflavík International', city:'Reykjavik', country:'Iceland', region:'Europe', lat:63.9850, lng:-22.6056, timezone:'Atlantic/Reykjavik', utcOffset:0, terminal_count:1, daily_flights:180, status:'operational', weather:{temp:4,condition:'Windy',icon:'💨',wind:35,visibility:8}, congestion:30 },
  { code:'OTP', name:'Henri Coandă International', city:'Bucharest', country:'Romania', region:'Europe', lat:44.5711, lng:26.0850, timezone:'Europe/Bucharest', utcOffset:2, terminal_count:1, daily_flights:280, status:'operational', weather:{temp:20,condition:'Partly Cloudy',icon:'⛅',wind:8,visibility:12}, congestion:38 },
  { code:'ZAG', name:'Zagreb Airport', city:'Zagreb', country:'Croatia', region:'Europe', lat:45.7429, lng:16.0688, timezone:'Europe/Zagreb', utcOffset:1, terminal_count:1, daily_flights:150, status:'operational', weather:{temp:18,condition:'Clear',icon:'☀️',wind:6,visibility:14}, congestion:28 },
  { code:'BRU', name:'Brussels Airport', city:'Brussels', country:'Belgium', region:'Europe', lat:50.9010, lng:4.4844, timezone:'Europe/Brussels', utcOffset:1, terminal_count:1, daily_flights:600, status:'operational', weather:{temp:13,condition:'Overcast',icon:'☁️',wind:16,visibility:8}, congestion:55 },
  { code:'DME', name:'Domodedovo Airport', city:'Moscow', country:'Russia', region:'Europe', lat:55.4088, lng:37.9063, timezone:'Europe/Moscow', utcOffset:3, terminal_count:2, daily_flights:850, status:'operational', weather:{temp:6,condition:'Snow',icon:'🌨️',wind:14,visibility:4}, congestion:68 },

  // ── MIDDLE EAST ──
  { code:'DXB', name:'Dubai International', city:'Dubai', country:'UAE', region:'Middle East', lat:25.2532, lng:55.3657, timezone:'Asia/Dubai', utcOffset:4, terminal_count:3, daily_flights:1100, status:'operational', weather:{temp:38,condition:'Clear Sky',icon:'☀️',wind:8,visibility:15}, congestion:61 },
  { code:'AUH', name:'Abu Dhabi International', city:'Abu Dhabi', country:'UAE', region:'Middle East', lat:24.4330, lng:54.6511, timezone:'Asia/Dubai', utcOffset:4, terminal_count:3, daily_flights:580, status:'operational', weather:{temp:36,condition:'Sunny',icon:'☀️',wind:10,visibility:14}, congestion:48 },
  { code:'DOH', name:'Hamad International', city:'Doha', country:'Qatar', region:'Middle East', lat:25.2731, lng:51.6081, timezone:'Asia/Qatar', utcOffset:3, terminal_count:1, daily_flights:900, status:'operational', weather:{temp:37,condition:'Clear',icon:'☀️',wind:12,visibility:15}, congestion:55 },
  { code:'RUH', name:'King Khalid International', city:'Riyadh', country:'Saudi Arabia', region:'Middle East', lat:24.9578, lng:46.6989, timezone:'Asia/Riyadh', utcOffset:3, terminal_count:5, daily_flights:720, status:'operational', weather:{temp:40,condition:'Hot',icon:'☀️',wind:14,visibility:12}, congestion:60 },
  { code:'JED', name:'King Abdulaziz International', city:'Jeddah', country:'Saudi Arabia', region:'Middle East', lat:21.6796, lng:39.1565, timezone:'Asia/Riyadh', utcOffset:3, terminal_count:4, daily_flights:650, status:'operational', weather:{temp:38,condition:'Clear',icon:'☀️',wind:10,visibility:14}, congestion:62 },
  { code:'MCT', name:'Muscat International', city:'Muscat', country:'Oman', region:'Middle East', lat:23.5933, lng:58.2844, timezone:'Asia/Muscat', utcOffset:4, terminal_count:1, daily_flights:280, status:'operational', weather:{temp:34,condition:'Sunny',icon:'☀️',wind:8,visibility:14}, congestion:35 },
  { code:'BAH', name:'Bahrain International', city:'Manama', country:'Bahrain', region:'Middle East', lat:26.2708, lng:50.6336, timezone:'Asia/Bahrain', utcOffset:3, terminal_count:1, daily_flights:240, status:'operational', weather:{temp:35,condition:'Humid',icon:'🌤️',wind:10,visibility:10}, congestion:40 },
  { code:'KWI', name:'Kuwait International', city:'Kuwait City', country:'Kuwait', region:'Middle East', lat:29.2267, lng:47.9689, timezone:'Asia/Kuwait', utcOffset:3, terminal_count:2, daily_flights:320, status:'operational', weather:{temp:42,condition:'Hot',icon:'☀️',wind:15,visibility:12}, congestion:48 },
  { code:'AMM', name:'Queen Alia International', city:'Amman', country:'Jordan', region:'Middle East', lat:31.7226, lng:35.9932, timezone:'Asia/Amman', utcOffset:3, terminal_count:2, daily_flights:250, status:'operational', weather:{temp:28,condition:'Clear',icon:'☀️',wind:8,visibility:14}, congestion:38 },
  { code:'TLV', name:'Ben Gurion International', city:'Tel Aviv', country:'Israel', region:'Middle East', lat:32.0055, lng:34.8854, timezone:'Asia/Jerusalem', utcOffset:2, terminal_count:3, daily_flights:460, status:'operational', weather:{temp:26,condition:'Sunny',icon:'☀️',wind:12,visibility:15}, congestion:55 },
  { code:'BEY', name:'Rafic Hariri International', city:'Beirut', country:'Lebanon', region:'Middle East', lat:33.8209, lng:35.4884, timezone:'Asia/Beirut', utcOffset:2, terminal_count:1, daily_flights:180, status:'operational', weather:{temp:24,condition:'Partly Cloudy',icon:'⛅',wind:10,visibility:12}, congestion:42 },

  // ── AFRICA ──
  { code:'JNB', name:'O.R. Tambo International', city:'Johannesburg', country:'South Africa', region:'Africa', lat:-26.1392, lng:28.2460, timezone:'Africa/Johannesburg', utcOffset:2, terminal_count:2, daily_flights:580, status:'operational', weather:{temp:18,condition:'Clear',icon:'☀️',wind:10,visibility:14}, congestion:55 },
  { code:'CPT', name:'Cape Town International', city:'Cape Town', country:'South Africa', region:'Africa', lat:-33.9715, lng:18.6021, timezone:'Africa/Johannesburg', utcOffset:2, terminal_count:2, daily_flights:380, status:'operational', weather:{temp:16,condition:'Windy',icon:'💨',wind:28,visibility:12}, congestion:45 },
  { code:'CAI', name:'Cairo International', city:'Cairo', country:'Egypt', region:'Africa', lat:30.1219, lng:31.4056, timezone:'Africa/Cairo', utcOffset:2, terminal_count:3, daily_flights:650, status:'operational', weather:{temp:32,condition:'Sunny',icon:'☀️',wind:10,visibility:14}, congestion:62 },
  { code:'CMN', name:'Mohammed V International', city:'Casablanca', country:'Morocco', region:'Africa', lat:33.3675, lng:-7.5900, timezone:'Africa/Casablanca', utcOffset:1, terminal_count:2, daily_flights:350, status:'operational', weather:{temp:22,condition:'Partly Cloudy',icon:'⛅',wind:12,visibility:11}, congestion:48 },
  { code:'NBO', name:'Jomo Kenyatta International', city:'Nairobi', country:'Kenya', region:'Africa', lat:-1.3192, lng:36.9278, timezone:'Africa/Nairobi', utcOffset:3, terminal_count:2, daily_flights:380, status:'operational', weather:{temp:20,condition:'Partly Cloudy',icon:'⛅',wind:8,visibility:10}, congestion:50 },
  { code:'ADD', name:'Bole International', city:'Addis Ababa', country:'Ethiopia', region:'Africa', lat:8.9779, lng:38.7993, timezone:'Africa/Addis_Ababa', utcOffset:3, terminal_count:2, daily_flights:520, status:'operational', weather:{temp:18,condition:'Cloudy',icon:'☁️',wind:10,visibility:8}, congestion:58 },
  { code:'LOS', name:'Murtala Muhammed International', city:'Lagos', country:'Nigeria', region:'Africa', lat:6.5774, lng:3.3212, timezone:'Africa/Lagos', utcOffset:1, terminal_count:2, daily_flights:350, status:'delays', weather:{temp:28,condition:'Humid',icon:'🌤️',wind:8,visibility:7}, congestion:72 },
  { code:'ACC', name:'Kotoka International', city:'Accra', country:'Ghana', region:'Africa', lat:5.6052, lng:-0.1668, timezone:'Africa/Accra', utcOffset:0, terminal_count:3, daily_flights:220, status:'operational', weather:{temp:30,condition:'Sunny',icon:'☀️',wind:10,visibility:12}, congestion:42 },
  { code:'DAR', name:'Julius Nyerere International', city:'Dar es Salaam', country:'Tanzania', region:'Africa', lat:-6.8781, lng:39.2026, timezone:'Africa/Dar_es_Salaam', utcOffset:3, terminal_count:3, daily_flights:180, status:'operational', weather:{temp:28,condition:'Partly Cloudy',icon:'⛅',wind:10,visibility:12}, congestion:38 },
  { code:'ALG', name:'Houari Boumediene', city:'Algiers', country:'Algeria', region:'Africa', lat:36.6910, lng:3.2154, timezone:'Africa/Algiers', utcOffset:1, terminal_count:3, daily_flights:250, status:'operational', weather:{temp:24,condition:'Clear',icon:'☀️',wind:8,visibility:14}, congestion:42 },

  // ── SOUTH ASIA ──
  { code:'DEL', name:'Indira Gandhi International', city:'Delhi', country:'India', region:'South Asia', lat:28.5562, lng:77.1000, timezone:'Asia/Kolkata', utcOffset:5.5, terminal_count:3, daily_flights:1350, status:'operational', weather:{temp:34,condition:'Hazy',icon:'🌤️',wind:8,visibility:5}, congestion:82 },
  { code:'BOM', name:'Chhatrapati Shivaji Maharaj', city:'Mumbai', country:'India', region:'South Asia', lat:19.0896, lng:72.8656, timezone:'Asia/Kolkata', utcOffset:5.5, terminal_count:2, daily_flights:980, status:'operational', weather:{temp:30,condition:'Humid',icon:'🌤️',wind:12,visibility:6}, congestion:78 },
  { code:'BLR', name:'Kempegowda International', city:'Bangalore', country:'India', region:'South Asia', lat:13.1989, lng:77.7068, timezone:'Asia/Kolkata', utcOffset:5.5, terminal_count:2, daily_flights:720, status:'operational', weather:{temp:26,condition:'Partly Cloudy',icon:'⛅',wind:10,visibility:10}, congestion:62 },
  { code:'ISB', name:'Islamabad International', city:'Islamabad', country:'Pakistan', region:'South Asia', lat:33.5605, lng:72.8526, timezone:'Asia/Karachi', utcOffset:5, terminal_count:1, daily_flights:280, status:'operational', weather:{temp:30,condition:'Clear',icon:'☀️',wind:8,visibility:12}, congestion:50 },
  { code:'CMB', name:'Bandaranaike International', city:'Colombo', country:'Sri Lanka', region:'South Asia', lat:7.1811, lng:79.8842, timezone:'Asia/Colombo', utcOffset:5.5, terminal_count:1, daily_flights:200, status:'operational', weather:{temp:28,condition:'Thunderstorm',icon:'⛈️',wind:14,visibility:5}, congestion:45 },
  { code:'DAC', name:'Hazrat Shahjalal International', city:'Dhaka', country:'Bangladesh', region:'South Asia', lat:23.8432, lng:90.3984, timezone:'Asia/Dhaka', utcOffset:6, terminal_count:2, daily_flights:280, status:'operational', weather:{temp:32,condition:'Humid',icon:'🌤️',wind:10,visibility:6}, congestion:70 },
  { code:'KTM', name:'Tribhuvan International', city:'Kathmandu', country:'Nepal', region:'South Asia', lat:27.6966, lng:85.3591, timezone:'Asia/Kathmandu', utcOffset:5.75, terminal_count:2, daily_flights:160, status:'operational', weather:{temp:22,condition:'Partly Cloudy',icon:'⛅',wind:6,visibility:8}, congestion:55 },
  { code:'MLE', name:'Velana International', city:'Malé', country:'Maldives', region:'South Asia', lat:4.1918, lng:73.5290, timezone:'Indian/Maldives', utcOffset:5, terminal_count:1, daily_flights:120, status:'operational', weather:{temp:30,condition:'Sunny',icon:'☀️',wind:12,visibility:15}, congestion:35 },

  // ── EAST ASIA ──
  { code:'HND', name:'Tokyo Haneda', city:'Tokyo', country:'Japan', region:'East Asia', lat:35.5494, lng:139.7798, timezone:'Asia/Tokyo', utcOffset:9, terminal_count:3, daily_flights:980, status:'operational', weather:{temp:22,condition:'Light Rain',icon:'🌧️',wind:12,visibility:8}, congestion:55 },
  { code:'NRT', name:'Narita International', city:'Tokyo', country:'Japan', region:'East Asia', lat:35.7720, lng:140.3929, timezone:'Asia/Tokyo', utcOffset:9, terminal_count:3, daily_flights:750, status:'operational', weather:{temp:21,condition:'Partly Cloudy',icon:'⛅',wind:10,visibility:12}, congestion:48 },
  { code:'KIX', name:'Kansai International', city:'Osaka', country:'Japan', region:'East Asia', lat:34.4320, lng:135.2304, timezone:'Asia/Tokyo', utcOffset:9, terminal_count:2, daily_flights:480, status:'operational', weather:{temp:24,condition:'Clear',icon:'☀️',wind:8,visibility:14}, congestion:42 },
  { code:'PEK', name:'Beijing Capital International', city:'Beijing', country:'China', region:'East Asia', lat:40.0799, lng:116.6031, timezone:'Asia/Shanghai', utcOffset:8, terminal_count:3, daily_flights:1450, status:'operational', weather:{temp:20,condition:'Hazy',icon:'🌤️',wind:10,visibility:5}, congestion:80 },
  { code:'PVG', name:'Shanghai Pudong', city:'Shanghai', country:'China', region:'East Asia', lat:31.1443, lng:121.8083, timezone:'Asia/Shanghai', utcOffset:8, terminal_count:2, daily_flights:1250, status:'operational', weather:{temp:24,condition:'Overcast',icon:'☁️',wind:14,visibility:8}, congestion:75 },
  { code:'CAN', name:'Guangzhou Baiyun', city:'Guangzhou', country:'China', region:'East Asia', lat:23.3924, lng:113.2988, timezone:'Asia/Shanghai', utcOffset:8, terminal_count:2, daily_flights:1100, status:'operational', weather:{temp:28,condition:'Humid',icon:'🌤️',wind:10,visibility:7}, congestion:72 },
  { code:'HKG', name:'Hong Kong International', city:'Hong Kong', country:'Hong Kong SAR', region:'East Asia', lat:22.3080, lng:113.9185, timezone:'Asia/Hong_Kong', utcOffset:8, terminal_count:2, daily_flights:1100, status:'operational', weather:{temp:28,condition:'Humid',icon:'🌤️',wind:11,visibility:10}, congestion:58 },
  { code:'ICN', name:'Incheon International', city:'Seoul', country:'South Korea', region:'East Asia', lat:37.4602, lng:126.4407, timezone:'Asia/Seoul', utcOffset:9, terminal_count:2, daily_flights:1050, status:'operational', weather:{temp:18,condition:'Clear',icon:'☀️',wind:12,visibility:14}, congestion:62 },
  { code:'TPE', name:'Taiwan Taoyuan International', city:'Taipei', country:'Taiwan', region:'East Asia', lat:25.0797, lng:121.2342, timezone:'Asia/Taipei', utcOffset:8, terminal_count:2, daily_flights:650, status:'operational', weather:{temp:26,condition:'Partly Cloudy',icon:'⛅',wind:10,visibility:10}, congestion:55 },

  // ── SOUTHEAST ASIA ──
  { code:'SIN', name:'Singapore Changi', city:'Singapore', country:'Singapore', region:'Southeast Asia', lat:1.3644, lng:103.9915, timezone:'Asia/Singapore', utcOffset:8, terminal_count:4, daily_flights:1050, status:'operational', weather:{temp:30,condition:'Thunderstorm',icon:'⛈️',wind:18,visibility:5}, congestion:48 },
  { code:'BKK', name:'Suvarnabhumi', city:'Bangkok', country:'Thailand', region:'Southeast Asia', lat:13.6900, lng:100.7501, timezone:'Asia/Bangkok', utcOffset:7, terminal_count:2, daily_flights:950, status:'operational', weather:{temp:33,condition:'Humid',icon:'🌤️',wind:8,visibility:8}, congestion:65 },
  { code:'KUL', name:'Kuala Lumpur International', city:'Kuala Lumpur', country:'Malaysia', region:'Southeast Asia', lat:2.7456, lng:101.7099, timezone:'Asia/Kuala_Lumpur', utcOffset:8, terminal_count:2, daily_flights:850, status:'operational', weather:{temp:31,condition:'Thunderstorm',icon:'⛈️',wind:12,visibility:6}, congestion:58 },
  { code:'CGK', name:'Soekarno-Hatta International', city:'Jakarta', country:'Indonesia', region:'Southeast Asia', lat:-6.1256, lng:106.6558, timezone:'Asia/Jakarta', utcOffset:7, terminal_count:3, daily_flights:1100, status:'operational', weather:{temp:32,condition:'Humid',icon:'🌤️',wind:8,visibility:7}, congestion:72 },
  { code:'DPS', name:'Ngurah Rai International', city:'Bali', country:'Indonesia', region:'Southeast Asia', lat:-8.7482, lng:115.1672, timezone:'Asia/Makassar', utcOffset:8, terminal_count:2, daily_flights:450, status:'operational', weather:{temp:28,condition:'Sunny',icon:'☀️',wind:10,visibility:14}, congestion:55 },
  { code:'MNL', name:'Ninoy Aquino International', city:'Manila', country:'Philippines', region:'Southeast Asia', lat:14.5086, lng:121.0198, timezone:'Asia/Manila', utcOffset:8, terminal_count:4, daily_flights:780, status:'delays', weather:{temp:30,condition:'Humid',icon:'🌤️',wind:8,visibility:7}, congestion:78 },
  { code:'SGN', name:'Tan Son Nhat International', city:'Ho Chi Minh City', country:'Vietnam', region:'Southeast Asia', lat:10.8188, lng:106.6519, timezone:'Asia/Ho_Chi_Minh', utcOffset:7, terminal_count:2, daily_flights:680, status:'operational', weather:{temp:32,condition:'Thunderstorm',icon:'⛈️',wind:10,visibility:5}, congestion:70 },
  { code:'HAN', name:'Noi Bai International', city:'Hanoi', country:'Vietnam', region:'Southeast Asia', lat:21.2212, lng:105.8072, timezone:'Asia/Ho_Chi_Minh', utcOffset:7, terminal_count:2, daily_flights:520, status:'operational', weather:{temp:28,condition:'Overcast',icon:'☁️',wind:8,visibility:8}, congestion:58 },
  { code:'RGN', name:'Yangon International', city:'Yangon', country:'Myanmar', region:'Southeast Asia', lat:16.9073, lng:96.1332, timezone:'Asia/Yangon', utcOffset:6.5, terminal_count:3, daily_flights:180, status:'operational', weather:{temp:30,condition:'Humid',icon:'🌤️',wind:6,visibility:7}, congestion:38 },
  { code:'PNH', name:'Phnom Penh International', city:'Phnom Penh', country:'Cambodia', region:'Southeast Asia', lat:11.5466, lng:104.8441, timezone:'Asia/Phnom_Penh', utcOffset:7, terminal_count:1, daily_flights:150, status:'operational', weather:{temp:32,condition:'Sunny',icon:'☀️',wind:6,visibility:12}, congestion:35 },

  // ── OCEANIA ──
  { code:'SYD', name:'Sydney Kingsford Smith', city:'Sydney', country:'Australia', region:'Oceania', lat:-33.9461, lng:151.1772, timezone:'Australia/Sydney', utcOffset:11, terminal_count:3, daily_flights:870, status:'operational', weather:{temp:19,condition:'Clear',icon:'☀️',wind:14,visibility:12}, congestion:42 },
  { code:'MEL', name:'Melbourne Airport', city:'Melbourne', country:'Australia', region:'Oceania', lat:-37.6690, lng:144.8410, timezone:'Australia/Melbourne', utcOffset:11, terminal_count:4, daily_flights:680, status:'operational', weather:{temp:15,condition:'Partly Cloudy',icon:'⛅',wind:16,visibility:11}, congestion:38 },
  { code:'BNE', name:'Brisbane Airport', city:'Brisbane', country:'Australia', region:'Oceania', lat:-27.3842, lng:153.1175, timezone:'Australia/Brisbane', utcOffset:10, terminal_count:2, daily_flights:420, status:'operational', weather:{temp:24,condition:'Sunny',icon:'☀️',wind:10,visibility:14}, congestion:35 },
  { code:'PER', name:'Perth Airport', city:'Perth', country:'Australia', region:'Oceania', lat:-31.9403, lng:115.9672, timezone:'Australia/Perth', utcOffset:8, terminal_count:4, daily_flights:350, status:'operational', weather:{temp:20,condition:'Clear',icon:'☀️',wind:14,visibility:15}, congestion:30 },
  { code:'AKL', name:'Auckland Airport', city:'Auckland', country:'New Zealand', region:'Oceania', lat:-37.0082, lng:174.7850, timezone:'Pacific/Auckland', utcOffset:13, terminal_count:2, daily_flights:420, status:'operational', weather:{temp:14,condition:'Partly Cloudy',icon:'⛅',wind:18,visibility:10}, congestion:40 },
  { code:'NAN', name:'Nadi International', city:'Nadi', country:'Fiji', region:'Oceania', lat:-17.7554, lng:177.4431, timezone:'Pacific/Fiji', utcOffset:12, terminal_count:1, daily_flights:80, status:'operational', weather:{temp:26,condition:'Sunny',icon:'☀️',wind:12,visibility:15}, congestion:25 },
  // Merge all remaining world countries
  ...extraAirports,
];

// ═══════════════════════════════════
//  HELPER FUNCTIONS — O(1) lookups via pre-built Maps
// ═══════════════════════════════════
const _airportMap = new Map<string, Airport>();
const _countryMap = new Map<string, string>();
airports.forEach(a => { _airportMap.set(a.code, a); _countryMap.set(a.code, a.country); });

export function getAirportByCode(code: string): Airport | undefined {
  return _airportMap.get(code);
}
export function getAirportCountry(code: string): string {
  return _countryMap.get(code) || 'Unknown';
}
export function isFlightDomestic(flight: Flight): boolean {
  const oc = _countryMap.get(flight.origin);
  const dc = _countryMap.get(flight.destination);
  return !!oc && oc === dc;
}

// Pre-computed — called once at module load, not per render
const _uniqueCountries = Array.from(new Set(airports.map(a => a.country))).sort();
const _uniqueRegions = Array.from(new Set(airports.map(a => a.region))).sort();
export function getUniqueCountries(): string[] { return _uniqueCountries; }
export function getUniqueRegions(): string[] { return _uniqueRegions; }

// ═══════════════════════════════════
//  FLIGHTS — International + Domestic
// ═══════════════════════════════════
export const flights: Flight[] = [
  // ── NORTH AMERICA — International ──
  { id:'F001', flightNumber:'BA 117', airline:'British Airways', airlineLogo:'🇬🇧', origin:'JFK', destination:'LHR', departureTime:'18:30', arrivalTime:'06:45+1', status:'in-flight', gate:'B22', terminal:'T7', aircraft:'Boeing 777-300ER', altitude:38000, speed:567, progress:62, passengers:299 },
  { id:'F002', flightNumber:'EK 202', airline:'Emirates', airlineLogo:'🇦🇪', origin:'DXB', destination:'JFK', departureTime:'02:30', arrivalTime:'08:15', status:'in-flight', gate:'A1', terminal:'T3', aircraft:'Airbus A380-800', altitude:41000, speed:612, progress:78, passengers:489 },
  { id:'F003', flightNumber:'AA 100', airline:'American Airlines', airlineLogo:'🇺🇸', origin:'JFK', destination:'LHR', departureTime:'19:00', arrivalTime:'07:00+1', status:'on-time', gate:'B44', terminal:'T8', aircraft:'Boeing 777-200ER', passengers:273 },
  { id:'F004', flightNumber:'AC 856', airline:'Air Canada', airlineLogo:'🇨🇦', origin:'YYZ', destination:'LHR', departureTime:'21:00', arrivalTime:'09:15+1', status:'in-flight', gate:'D12', terminal:'T1', aircraft:'Boeing 787-9', altitude:39000, speed:580, progress:45, passengers:260 },
  { id:'F005', flightNumber:'AM 001', airline:'Aeroméxico', airlineLogo:'🇲🇽', origin:'MEX', destination:'MAD', departureTime:'23:30', arrivalTime:'16:45+1', status:'boarding', gate:'A8', terminal:'T2', aircraft:'Boeing 787-8', passengers:240 },
  { id:'F006', flightNumber:'UA 858', airline:'United Airlines', airlineLogo:'🇺🇸', origin:'ORD', destination:'HND', departureTime:'11:25', arrivalTime:'14:30+1', status:'cancelled', gate:'-', terminal:'T1', aircraft:'Boeing 787-9', passengers:0 },
  { id:'F007', flightNumber:'DL 40', airline:'Delta Air Lines', airlineLogo:'🇺🇸', origin:'LAX', destination:'SYD', departureTime:'22:15', arrivalTime:'08:30+2', status:'boarding', gate:'T5', terminal:'TBIT', aircraft:'Airbus A350-900', passengers:306 },
  { id:'F008', flightNumber:'CM 440', airline:'Copa Airlines', airlineLogo:'🇵🇦', origin:'PTY', destination:'JFK', departureTime:'06:30', arrivalTime:'12:15', status:'in-flight', gate:'C3', terminal:'T2', aircraft:'Boeing 737-800', altitude:36000, speed:520, progress:55, passengers:160 },

  // ── NORTH AMERICA — Domestic ──
  { id:'F009', flightNumber:'AA 1207', airline:'American Airlines', airlineLogo:'🇺🇸', origin:'JFK', destination:'LAX', departureTime:'08:00', arrivalTime:'11:30', status:'in-flight', gate:'C12', terminal:'T8', aircraft:'Boeing 737-800', altitude:35000, speed:510, progress:48, passengers:162 },
  { id:'F010', flightNumber:'UA 512', airline:'United Airlines', airlineLogo:'🇺🇸', origin:'SFO', destination:'ORD', departureTime:'06:45', arrivalTime:'12:50', status:'on-time', gate:'F9', terminal:'T3', aircraft:'Boeing 757-200', passengers:178 },
  { id:'F011', flightNumber:'DL 1885', airline:'Delta Air Lines', airlineLogo:'🇺🇸', origin:'LAX', destination:'ATL', departureTime:'14:20', arrivalTime:'21:45', status:'delayed', gate:'B3', terminal:'T5', aircraft:'Airbus A321neo', delay:35, passengers:196 },
  { id:'F012', flightNumber:'WS 130', airline:'WestJet', airlineLogo:'🇨🇦', origin:'YYZ', destination:'YVR', departureTime:'09:30', arrivalTime:'11:45', status:'on-time', gate:'B6', terminal:'T3', aircraft:'Boeing 737 MAX 8', passengers:174 },
  { id:'F013', flightNumber:'AM 520', airline:'Aeroméxico', airlineLogo:'🇲🇽', origin:'MEX', destination:'CUN', departureTime:'07:00', arrivalTime:'09:15', status:'landed', gate:'D4', terminal:'T2', aircraft:'Boeing 737-800', passengers:168 },

  // ── SOUTH AMERICA ──
  { id:'F014', flightNumber:'LA 8084', airline:'LATAM Airlines', airlineLogo:'🇧🇷', origin:'GRU', destination:'MIA', departureTime:'22:00', arrivalTime:'06:15+1', status:'in-flight', gate:'E3', terminal:'T3', aircraft:'Boeing 777-300ER', altitude:38000, speed:560, progress:38, passengers:340 },
  { id:'F015', flightNumber:'AR 1132', airline:'Aerolíneas Argentinas', airlineLogo:'🇦🇷', origin:'EZE', destination:'GRU', departureTime:'10:00', arrivalTime:'13:15', status:'on-time', gate:'A5', terminal:'T1', aircraft:'Airbus A330-200', passengers:245 },
  { id:'F016', flightNumber:'AV 011', airline:'Avianca', airlineLogo:'🇨🇴', origin:'BOG', destination:'MAD', departureTime:'20:40', arrivalTime:'13:20+1', status:'in-flight', gate:'B2', terminal:'T1', aircraft:'Boeing 787-8', altitude:40000, speed:575, progress:52, passengers:250 },
  { id:'F017', flightNumber:'LA 601', airline:'LATAM Airlines', airlineLogo:'🇨🇱', origin:'SCL', destination:'LIM', departureTime:'08:30', arrivalTime:'11:00', status:'on-time', gate:'C1', terminal:'T1', aircraft:'Airbus A320neo', passengers:172 },
  { id:'F018', flightNumber:'G3 1000', airline:'GOL Airlines', airlineLogo:'🇧🇷', origin:'GRU', destination:'GIG', departureTime:'06:00', arrivalTime:'07:05', status:'landed', gate:'B14', terminal:'T2', aircraft:'Boeing 737-800', passengers:176 },

  // ── EUROPE — International ──
  { id:'F019', flightNumber:'LH 400', airline:'Lufthansa', airlineLogo:'🇩🇪', origin:'FRA', destination:'JFK', departureTime:'10:20', arrivalTime:'13:05', status:'delayed', gate:'Z12', terminal:'T1', aircraft:'Boeing 747-8', delay:45, passengers:364 },
  { id:'F020', flightNumber:'AF 66', airline:'Air France', airlineLogo:'🇫🇷', origin:'CDG', destination:'LAX', departureTime:'10:25', arrivalTime:'12:55', status:'delayed', gate:'K7', terminal:'T2E', aircraft:'Boeing 777-200ER', delay:90, passengers:280 },
  { id:'F021', flightNumber:'KL 605', airline:'KLM', airlineLogo:'🇳🇱', origin:'AMS', destination:'JFK', departureTime:'11:00', arrivalTime:'13:30', status:'in-flight', gate:'D35', terminal:'T1', aircraft:'Boeing 787-10', altitude:37000, speed:555, progress:40, passengers:290 },
  { id:'F022', flightNumber:'IB 6123', airline:'Iberia', airlineLogo:'🇪🇸', origin:'MAD', destination:'BOG', departureTime:'12:15', arrivalTime:'17:30', status:'on-time', gate:'H22', terminal:'T4', aircraft:'Airbus A340-600', passengers:300 },
  { id:'F023', flightNumber:'AZ 610', airline:'ITA Airways', airlineLogo:'🇮🇹', origin:'FCO', destination:'JFK', departureTime:'10:30', arrivalTime:'14:00', status:'on-time', gate:'E14', terminal:'T3', aircraft:'Airbus A330-200', passengers:250 },
  { id:'F024', flightNumber:'LX 40', airline:'Swiss', airlineLogo:'🇨🇭', origin:'ZRH', destination:'JFK', departureTime:'13:00', arrivalTime:'16:30', status:'on-time', gate:'A20', terminal:'T1', aircraft:'Airbus A340-300', passengers:220 },
  { id:'F025', flightNumber:'VS 3', airline:'Virgin Atlantic', airlineLogo:'🇬🇧', origin:'LHR', destination:'JFK', departureTime:'09:15', arrivalTime:'12:10', status:'diverted', gate:'-', terminal:'T3', aircraft:'Airbus A350-1000', passengers:326 },
  { id:'F026', flightNumber:'TK 1', airline:'Turkish Airlines', airlineLogo:'🇹🇷', origin:'IST', destination:'JFK', departureTime:'12:20', arrivalTime:'16:45', status:'in-flight', gate:'F3', terminal:'T1', aircraft:'Boeing 777-300ER', altitude:40000, speed:578, progress:55, passengers:349 },
  { id:'F027', flightNumber:'SK 927', airline:'SAS', airlineLogo:'🇸🇪', origin:'ARN', destination:'JFK', departureTime:'09:45', arrivalTime:'12:15', status:'on-time', gate:'C12', terminal:'T5', aircraft:'Airbus A330-300', passengers:240 },
  { id:'F028', flightNumber:'AY 005', airline:'Finnair', airlineLogo:'🇫🇮', origin:'HEL', destination:'HND', departureTime:'17:30', arrivalTime:'09:15+1', status:'in-flight', gate:'B8', terminal:'T2', aircraft:'Airbus A350-900', altitude:39000, speed:570, progress:35, passengers:280 },
  { id:'F029', flightNumber:'TP 261', airline:'TAP Air Portugal', airlineLogo:'🇵🇹', origin:'LIS', destination:'GRU', departureTime:'11:00', arrivalTime:'17:30', status:'on-time', gate:'A15', terminal:'T1', aircraft:'Airbus A330neo', passengers:260 },
  { id:'F030', flightNumber:'EI 105', airline:'Aer Lingus', airlineLogo:'🇮🇪', origin:'DUB', destination:'JFK', departureTime:'10:30', arrivalTime:'13:00', status:'on-time', gate:'B5', terminal:'T2', aircraft:'Airbus A330-300', passengers:250 },
  { id:'F031', flightNumber:'SU 100', airline:'Aeroflot', airlineLogo:'🇷🇺', origin:'DME', destination:'IST', departureTime:'09:00', arrivalTime:'12:30', status:'in-flight', gate:'D4', terminal:'T2', aircraft:'Airbus A321neo', altitude:35000, speed:510, progress:60, passengers:195 },
  { id:'F032', flightNumber:'FI 614', airline:'Icelandair', airlineLogo:'🇮🇸', origin:'KEF', destination:'JFK', departureTime:'16:45', arrivalTime:'18:30', status:'on-time', gate:'A2', terminal:'T1', aircraft:'Boeing 737 MAX 9', passengers:178 },

  // ── EUROPE — Domestic / Intra-country ──
  { id:'F033', flightNumber:'BA 1452', airline:'British Airways', airlineLogo:'🇬🇧', origin:'LHR', destination:'MAN', departureTime:'07:30', arrivalTime:'08:40', status:'landed', gate:'A5', terminal:'T5', aircraft:'Airbus A320neo', passengers:156 },
  { id:'F034', flightNumber:'BA 1385', airline:'British Airways', airlineLogo:'🇬🇧', origin:'MAN', destination:'LHR', departureTime:'17:10', arrivalTime:'18:20', status:'on-time', gate:'B2', terminal:'T3', aircraft:'Airbus A319', passengers:132 },
  { id:'F035', flightNumber:'LH 110', airline:'Lufthansa', airlineLogo:'🇩🇪', origin:'FRA', destination:'MUC', departureTime:'11:15', arrivalTime:'12:15', status:'on-time', gate:'A18', terminal:'T1', aircraft:'Airbus A320neo', passengers:168 },
  { id:'F036', flightNumber:'IB 3174', airline:'Iberia', airlineLogo:'🇪🇸', origin:'MAD', destination:'BCN', departureTime:'09:00', arrivalTime:'10:15', status:'on-time', gate:'D10', terminal:'T4', aircraft:'Airbus A321', passengers:190 },
  { id:'F037', flightNumber:'AZ 1018', airline:'ITA Airways', airlineLogo:'🇮🇹', origin:'FCO', destination:'MXP', departureTime:'08:00', arrivalTime:'09:10', status:'landed', gate:'C7', terminal:'T1', aircraft:'Airbus A220-300', passengers:130 },

  // ── MIDDLE EAST ──
  { id:'F038', flightNumber:'QR 001', airline:'Qatar Airways', airlineLogo:'🇶🇦', origin:'DOH', destination:'LHR', departureTime:'01:10', arrivalTime:'06:30', status:'in-flight', gate:'A24', terminal:'T1', aircraft:'Airbus A380-800', altitude:41000, speed:610, progress:70, passengers:500 },
  { id:'F039', flightNumber:'EK 1', airline:'Emirates', airlineLogo:'🇦🇪', origin:'DXB', destination:'LHR', departureTime:'07:45', arrivalTime:'12:15', status:'landed', gate:'C4', terminal:'T3', aircraft:'Airbus A380-800', passengers:517 },
  { id:'F040', flightNumber:'SV 041', airline:'Saudia', airlineLogo:'🇸🇦', origin:'RUH', destination:'LHR', departureTime:'09:00', arrivalTime:'13:30', status:'on-time', gate:'B11', terminal:'T4', aircraft:'Boeing 787-9', passengers:270 },
  { id:'F041', flightNumber:'EY 003', airline:'Etihad Airways', airlineLogo:'🇦🇪', origin:'AUH', destination:'LHR', departureTime:'02:20', arrivalTime:'07:00', status:'landed', gate:'D6', terminal:'T4', aircraft:'Boeing 787-10', passengers:280 },
  { id:'F042', flightNumber:'RJ 111', airline:'Royal Jordanian', airlineLogo:'🇯🇴', origin:'AMM', destination:'CDG', departureTime:'06:30', arrivalTime:'10:15', status:'on-time', gate:'A4', terminal:'T1', aircraft:'Airbus A321neo', passengers:180 },
  { id:'F043', flightNumber:'LY 001', airline:'El Al', airlineLogo:'🇮🇱', origin:'TLV', destination:'JFK', departureTime:'23:00', arrivalTime:'04:15+1', status:'in-flight', gate:'C12', terminal:'T3', aircraft:'Boeing 787-9', altitude:40000, speed:575, progress:42, passengers:260 },
  { id:'F044', flightNumber:'WY 101', airline:'Oman Air', airlineLogo:'🇴🇲', origin:'MCT', destination:'BKK', departureTime:'21:00', arrivalTime:'07:00+1', status:'on-time', gate:'B3', terminal:'T1', aircraft:'Boeing 787-8', passengers:220 },
  { id:'F045', flightNumber:'SV 065', airline:'Saudia', airlineLogo:'🇸🇦', origin:'JED', destination:'RUH', departureTime:'14:00', arrivalTime:'16:00', status:'on-time', gate:'C8', terminal:'T1', aircraft:'Airbus A320', passengers:155 },
  { id:'F046', flightNumber:'EK 600', airline:'Emirates', airlineLogo:'🇦🇪', origin:'DXB', destination:'AUH', departureTime:'15:00', arrivalTime:'16:00', status:'on-time', gate:'B5', terminal:'T3', aircraft:'Boeing 777-200LR', passengers:280 },

  // ── AFRICA ──
  { id:'F047', flightNumber:'SA 203', airline:'South African Airways', airlineLogo:'🇿🇦', origin:'JNB', destination:'LHR', departureTime:'20:00', arrivalTime:'06:30+1', status:'in-flight', gate:'B4', terminal:'T1', aircraft:'Airbus A340-600', altitude:39000, speed:560, progress:50, passengers:280 },
  { id:'F048', flightNumber:'ET 500', airline:'Ethiopian Airlines', airlineLogo:'🇪🇹', origin:'ADD', destination:'DXB', departureTime:'08:30', arrivalTime:'13:00', status:'on-time', gate:'A6', terminal:'T2', aircraft:'Boeing 787-8', passengers:240 },
  { id:'F049', flightNumber:'MS 777', airline:'EgyptAir', airlineLogo:'🇪🇬', origin:'CAI', destination:'LHR', departureTime:'01:00', arrivalTime:'05:30', status:'landed', gate:'C2', terminal:'T4', aircraft:'Boeing 787-9', passengers:260 },
  { id:'F050', flightNumber:'KQ 100', airline:'Kenya Airways', airlineLogo:'🇰🇪', origin:'NBO', destination:'LHR', departureTime:'23:45', arrivalTime:'05:30+1', status:'in-flight', gate:'B7', terminal:'T4', aircraft:'Boeing 787-8', altitude:38000, speed:555, progress:65, passengers:230 },
  { id:'F051', flightNumber:'AT 200', airline:'Royal Air Maroc', airlineLogo:'🇲🇦', origin:'CMN', destination:'CDG', departureTime:'07:00', arrivalTime:'10:15', status:'on-time', gate:'D5', terminal:'T3', aircraft:'Boeing 737-800', passengers:155 },
  { id:'F052', flightNumber:'W3 714', airline:'Arik Air', airlineLogo:'🇳🇬', origin:'LOS', destination:'JNB', departureTime:'10:30', arrivalTime:'17:00', status:'delayed', gate:'A3', terminal:'T2', aircraft:'Airbus A330-200', delay:60, passengers:220 },
  { id:'F053', flightNumber:'SA 330', airline:'South African Airways', airlineLogo:'🇿🇦', origin:'JNB', destination:'CPT', departureTime:'06:30', arrivalTime:'08:40', status:'landed', gate:'C1', terminal:'T1', aircraft:'Airbus A320', passengers:170 },

  // ── SOUTH ASIA ──
  { id:'F054', flightNumber:'AI 101', airline:'Air India', airlineLogo:'🇮🇳', origin:'DEL', destination:'JFK', departureTime:'02:00', arrivalTime:'07:30', status:'in-flight', gate:'T3-A5', terminal:'T3', aircraft:'Boeing 777-300ER', altitude:40000, speed:590, progress:60, passengers:342 },
  { id:'F055', flightNumber:'6E 2001', airline:'IndiGo', airlineLogo:'🇮🇳', origin:'DEL', destination:'BOM', departureTime:'06:00', arrivalTime:'08:10', status:'on-time', gate:'D12', terminal:'T1', aircraft:'Airbus A321neo', passengers:220 },
  { id:'F056', flightNumber:'6E 6314', airline:'IndiGo', airlineLogo:'🇮🇳', origin:'BOM', destination:'BLR', departureTime:'09:30', arrivalTime:'11:00', status:'on-time', gate:'B8', terminal:'T2', aircraft:'Airbus A320neo', passengers:186 },
  { id:'F057', flightNumber:'PK 711', airline:'PIA', airlineLogo:'🇵🇰', origin:'ISB', destination:'DXB', departureTime:'21:00', arrivalTime:'23:30', status:'on-time', gate:'A2', terminal:'T1', aircraft:'Boeing 777-200LR', passengers:300 },
  { id:'F058', flightNumber:'UL 504', airline:'SriLankan Airlines', airlineLogo:'🇱🇰', origin:'CMB', destination:'SIN', departureTime:'14:00', arrivalTime:'20:30', status:'on-time', gate:'B3', terminal:'T1', aircraft:'Airbus A330-300', passengers:240 },
  { id:'F059', flightNumber:'BG 001', airline:'Biman Bangladesh', airlineLogo:'🇧🇩', origin:'DAC', destination:'LHR', departureTime:'21:30', arrivalTime:'03:30+1', status:'on-time', gate:'A1', terminal:'T1', aircraft:'Boeing 787-8', passengers:260 },
  { id:'F060', flightNumber:'RA 215', airline:'Nepal Airlines', airlineLogo:'🇳🇵', origin:'KTM', destination:'DEL', departureTime:'10:00', arrivalTime:'11:15', status:'on-time', gate:'C2', terminal:'T1', aircraft:'Airbus A320', passengers:150 },
  { id:'F061', flightNumber:'Q2 301', airline:'Maldivian', airlineLogo:'🇲🇻', origin:'MLE', destination:'CMB', departureTime:'16:00', arrivalTime:'17:30', status:'on-time', gate:'A1', terminal:'T1', aircraft:'Airbus A320', passengers:140 },

  // ── EAST ASIA ──
  { id:'F062', flightNumber:'JL 5', airline:'Japan Airlines', airlineLogo:'🇯🇵', origin:'HND', destination:'SIN', departureTime:'10:10', arrivalTime:'16:25', status:'in-flight', gate:'B8', terminal:'T2', aircraft:'Boeing 787-8', altitude:36000, speed:534, progress:68, passengers:186 },
  { id:'F063', flightNumber:'NH 105', airline:'All Nippon Airways', airlineLogo:'🇯🇵', origin:'HND', destination:'LAX', departureTime:'21:55', arrivalTime:'15:30', status:'on-time', gate:'A12', terminal:'T3', aircraft:'Boeing 787-10', passengers:294 },
  { id:'F064', flightNumber:'NH 253', airline:'All Nippon Airways', airlineLogo:'🇯🇵', origin:'HND', destination:'NRT', departureTime:'13:00', arrivalTime:'14:10', status:'on-time', gate:'D14', terminal:'T2', aircraft:'Boeing 767-300ER', passengers:210 },
  { id:'F065', flightNumber:'CX 888', airline:'Cathay Pacific', airlineLogo:'🇭🇰', origin:'HKG', destination:'LAX', departureTime:'01:00', arrivalTime:'21:45', status:'in-flight', gate:'G25', terminal:'T1', aircraft:'Airbus A350-1000', altitude:37000, speed:545, progress:33, passengers:334 },
  { id:'F066', flightNumber:'CA 981', airline:'Air China', airlineLogo:'🇨🇳', origin:'PEK', destination:'JFK', departureTime:'13:00', arrivalTime:'14:30', status:'in-flight', gate:'E8', terminal:'T3', aircraft:'Boeing 777-300ER', altitude:39000, speed:570, progress:48, passengers:340 },
  { id:'F067', flightNumber:'MU 583', airline:'China Eastern', airlineLogo:'🇨🇳', origin:'PVG', destination:'LAX', departureTime:'15:00', arrivalTime:'11:30', status:'on-time', gate:'D22', terminal:'T1', aircraft:'Boeing 777-300ER', passengers:350 },
  { id:'F068', flightNumber:'OZ 201', airline:'Asiana Airlines', airlineLogo:'🇰🇷', origin:'ICN', destination:'LAX', departureTime:'12:00', arrivalTime:'07:30', status:'in-flight', gate:'A35', terminal:'T1', aircraft:'Airbus A380-800', altitude:38000, speed:580, progress:42, passengers:450 },
  { id:'F069', flightNumber:'CI 006', airline:'China Airlines', airlineLogo:'🇹🇼', origin:'TPE', destination:'LAX', departureTime:'23:50', arrivalTime:'20:15', status:'on-time', gate:'B8', terminal:'T2', aircraft:'Boeing 777-300ER', passengers:320 },
  { id:'F070', flightNumber:'CA 1201', airline:'Air China', airlineLogo:'🇨🇳', origin:'PEK', destination:'PVG', departureTime:'07:00', arrivalTime:'09:20', status:'on-time', gate:'C15', terminal:'T3', aircraft:'Airbus A321neo', passengers:195 },
  { id:'F071', flightNumber:'JL 123', airline:'Japan Airlines', airlineLogo:'🇯🇵', origin:'HND', destination:'KIX', departureTime:'08:00', arrivalTime:'09:15', status:'landed', gate:'E5', terminal:'T1', aircraft:'Boeing 737-800', passengers:165 },

  // ── SOUTHEAST ASIA ──
  { id:'F072', flightNumber:'SQ 321', airline:'Singapore Airlines', airlineLogo:'🇸🇬', origin:'SIN', destination:'LHR', departureTime:'23:35', arrivalTime:'05:20+1', status:'in-flight', gate:'C15', terminal:'T3', aircraft:'Airbus A350-900', altitude:39000, speed:589, progress:45, passengers:303 },
  { id:'F073', flightNumber:'TG 910', airline:'Thai Airways', airlineLogo:'🇹🇭', origin:'BKK', destination:'LHR', departureTime:'00:30', arrivalTime:'06:30', status:'in-flight', gate:'D18', terminal:'T1', aircraft:'Airbus A350-900', altitude:40000, speed:570, progress:55, passengers:295 },
  { id:'F074', flightNumber:'MH 001', airline:'Malaysia Airlines', airlineLogo:'🇲🇾', origin:'KUL', destination:'LHR', departureTime:'23:30', arrivalTime:'05:30+1', status:'on-time', gate:'A8', terminal:'KLIA', aircraft:'Airbus A350-900', passengers:300 },
  { id:'F075', flightNumber:'GA 826', airline:'Garuda Indonesia', airlineLogo:'🇮🇩', origin:'CGK', destination:'SIN', departureTime:'08:00', arrivalTime:'10:45', status:'on-time', gate:'F12', terminal:'T3', aircraft:'Boeing 737-800', passengers:162 },
  { id:'F076', flightNumber:'GA 401', airline:'Garuda Indonesia', airlineLogo:'🇮🇩', origin:'CGK', destination:'DPS', departureTime:'06:30', arrivalTime:'09:20', status:'on-time', gate:'E5', terminal:'T3', aircraft:'Airbus A330-300', passengers:280 },
  { id:'F077', flightNumber:'PR 103', airline:'Philippine Airlines', airlineLogo:'🇵🇭', origin:'MNL', destination:'LAX', departureTime:'22:00', arrivalTime:'20:30', status:'on-time', gate:'A14', terminal:'T2', aircraft:'Airbus A350-900', passengers:310 },
  { id:'F078', flightNumber:'VN 301', airline:'Vietnam Airlines', airlineLogo:'🇻🇳', origin:'SGN', destination:'ICN', departureTime:'00:05', arrivalTime:'07:45', status:'in-flight', gate:'B6', terminal:'T2', aircraft:'Airbus A350-900', altitude:38000, speed:560, progress:60, passengers:270 },
  { id:'F079', flightNumber:'VN 160', airline:'Vietnam Airlines', airlineLogo:'🇻🇳', origin:'SGN', destination:'HAN', departureTime:'06:00', arrivalTime:'08:10', status:'landed', gate:'A2', terminal:'T1', aircraft:'Airbus A321neo', passengers:200 },
  { id:'F080', flightNumber:'K6 668', airline:'Cambodia Angkor Air', airlineLogo:'🇰🇭', origin:'PNH', destination:'SGN', departureTime:'14:00', arrivalTime:'14:50', status:'on-time', gate:'A1', terminal:'T1', aircraft:'ATR 72-500', passengers:60 },

  // ── OCEANIA ──
  { id:'F081', flightNumber:'QF 1', airline:'Qantas', airlineLogo:'🇦🇺', origin:'SYD', destination:'LHR', departureTime:'16:10', arrivalTime:'05:00+1', status:'boarding', gate:'D8', terminal:'T1', aircraft:'Airbus A380-800', passengers:484 },
  { id:'F082', flightNumber:'QF 401', airline:'Qantas', airlineLogo:'🇦🇺', origin:'SYD', destination:'MEL', departureTime:'06:00', arrivalTime:'07:30', status:'landed', gate:'A2', terminal:'T3', aircraft:'Boeing 737-800', passengers:168 },
  { id:'F083', flightNumber:'QF 430', airline:'Qantas', airlineLogo:'🇦🇺', origin:'MEL', destination:'SYD', departureTime:'18:00', arrivalTime:'19:30', status:'on-time', gate:'C6', terminal:'T1', aircraft:'Airbus A330-200', passengers:245 },
  { id:'F084', flightNumber:'NZ 1', airline:'Air New Zealand', airlineLogo:'🇳🇿', origin:'AKL', destination:'LHR', departureTime:'19:50', arrivalTime:'06:00+2', status:'in-flight', gate:'B12', terminal:'T1', aircraft:'Boeing 787-9', altitude:40000, speed:580, progress:30, passengers:270 },
  { id:'F085', flightNumber:'NZ 100', airline:'Air New Zealand', airlineLogo:'🇳🇿', origin:'AKL', destination:'SYD', departureTime:'08:00', arrivalTime:'09:30', status:'on-time', gate:'A4', terminal:'T1', aircraft:'Airbus A321neo', passengers:195 },
  { id:'F086', flightNumber:'FJ 910', airline:'Fiji Airways', airlineLogo:'🇫🇯', origin:'NAN', destination:'SYD', departureTime:'10:30', arrivalTime:'15:00', status:'on-time', gate:'A1', terminal:'T1', aircraft:'Airbus A330-200', passengers:240 },
];

// ═══════════════════════════════════
//  FLIGHT ROUTES — deduplicated, pre-computed once
// ═══════════════════════════════════
const _routeSet = new Set<string>();
export const flightRoutes: { from: string; to: string }[] = [];
flights.forEach(f => {
  const key = [f.origin, f.destination].sort().join('-');
  if (!_routeSet.has(key)) { _routeSet.add(key); flightRoutes.push({ from: f.origin, to: f.destination }); }
});

// ═══════════════════════════════════
//  ALERTS
// ═══════════════════════════════════
export const alerts: Alert[] = [
  { id:'A001', type:'weather', title:'Severe Weather Warning — Chicago ORD', message:'Heavy snowfall expected at ORD. Ground delays averaging 90+ minutes. Consider rebooking.', time:'2 min ago', severity:'critical', airport:'ORD' },
  { id:'A002', type:'delay', title:'LH 400 Delayed — Frankfurt → New York', message:'Delayed 45 minutes due to late incoming aircraft. New departure: 11:05.', time:'8 min ago', severity:'medium', flight:'LH 400' },
  { id:'A003', type:'cancellation', title:'UA 858 Cancelled — Chicago → Tokyo', message:'Cancelled due to severe weather at ORD. Passengers rebooked to UA 862 tomorrow.', time:'15 min ago', severity:'high', flight:'UA 858' },
  { id:'A004', type:'diversion', title:'VS 3 Diverted — London → New York', message:'Diverted to Boston (BOS) due to medical emergency. Expected delay: 3 hours.', time:'22 min ago', severity:'high', flight:'VS 3' },
  { id:'A005', type:'weather', title:'Fog Advisory — Paris CDG', message:'Visibility under 2km at CDG. Low visibility procedures in effect. Expect moderate delays.', time:'35 min ago', severity:'medium', airport:'CDG' },
  { id:'A006', type:'delay', title:'AF 66 Significant Delay — Paris → Los Angeles', message:'90 minute delay due to fog at CDG and crew scheduling. New departure: 12:05.', time:'40 min ago', severity:'high', flight:'AF 66' },
  { id:'A007', type:'info', title:'Runway Maintenance — Dubai DXB', message:'Runway 12R/30L closed for scheduled maintenance 02:00-06:00 UTC. Single runway ops.', time:'1 hr ago', severity:'low', airport:'DXB' },
  { id:'A008', type:'security', title:'Security Screening Delays — London Heathrow', message:'Extended security wait times at T5. Allow extra time.', time:'1 hr ago', severity:'medium', airport:'LHR' },
  { id:'A009', type:'weather', title:'Typhoon Warning — Manila MNL', message:'Tropical storm approaching. Expect delays and possible cancellations from 18:00 onwards.', time:'45 min ago', severity:'high', airport:'MNL' },
  { id:'A010', type:'delay', title:'Haze Advisory — Delhi DEL', message:'Low visibility due to haze. CAT III approaches in effect. Minor delays expected.', time:'50 min ago', severity:'medium', airport:'DEL' },
  { id:'A011', type:'info', title:'New Terminal Opening — Istanbul IST', message:'Terminal expansion complete. Gates F50-F80 now operational. Increased capacity by 15%.', time:'2 hr ago', severity:'low', airport:'IST' },
  { id:'A012', type:'delay', title:'ATC Staffing — São Paulo GRU', message:'Reduced ATC capacity. Ground stops in effect. Average delay 30 minutes.', time:'1.5 hr ago', severity:'medium', airport:'GRU' },
];

export const globalStats = {
  totalFlightsActive: 12847,
  totalFlightsToday: 104520,
  avgOnTimeRate: 81.3,
  totalPassengers: 8742000,
  cancelledFlights: 342,
  delayedFlights: 4128,
  divertedFlights: 18,
  avgDelayMinutes: 22,
  busiestRoute: 'JFK → LHR',
  busiestAirport: 'ORD',
  fuelPriceIndex: 2.47,
  airspaceUtilization: 73,
};
