// ═══════════════════════════════════
// Role-Based User System
// Passwords are plain-text for demo — in production use bcrypt + JWT
// ═══════════════════════════════════

export type UserRole = 'admin' | 'airline_manager' | 'airport_manager' | 'ops_staff' | 'viewer';

export interface User {
  id: string;
  username: string;
  password: string;
  fullName: string;
  email: string;
  role: UserRole;
  avatar: string;       // emoji avatar
  organization: string; // airline name, airport code, or "SkyPulse"
  assignedAirport?: string;  // IATA code for airport managers
  assignedAirline?: string;  // IATA prefix for airline managers
  isActive: boolean;
  lastLogin: string | null;
  createdAt: string;
}

export const ROLE_CONFIG: Record<UserRole, { label: string; color: string; bg: string; icon: string; description: string; permissions: string[] }> = {
  admin: {
    label: 'System Admin',
    color: 'text-danger',
    bg: 'bg-danger/10',
    icon: '🛡️',
    description: 'Full system access — manage users, all data, all settings',
    permissions: ['view_all', 'edit_flights', 'edit_airports', 'manage_users', 'manage_alerts', 'system_settings', 'view_logs', 'export_data'],
  },
  airline_manager: {
    label: 'Airline Manager',
    color: 'text-brand-400',
    bg: 'bg-brand-500/10',
    icon: '✈️',
    description: 'Manage flights, view assigned airline operations',
    permissions: ['view_all', 'edit_flights', 'manage_alerts', 'export_data'],
  },
  airport_manager: {
    label: 'Airport Manager',
    color: 'text-info',
    bg: 'bg-info/10',
    icon: '🏢',
    description: 'Manage airport operations, gates, weather status',
    permissions: ['view_all', 'edit_airports', 'manage_alerts', 'export_data'],
  },
  ops_staff: {
    label: 'Operations Staff',
    color: 'text-warning',
    bg: 'bg-warning/10',
    icon: '👷',
    description: 'Monitor flights and airports, acknowledge alerts',
    permissions: ['view_all', 'manage_alerts'],
  },
  viewer: {
    label: 'Viewer',
    color: 'text-dark-300',
    bg: 'bg-dark-700/30',
    icon: '👁️',
    description: 'Read-only access to dashboard and reports',
    permissions: ['view_all'],
  },
};

// Default users — stored in localStorage after first load
export const DEFAULT_USERS: User[] = [
  {
    id: 'U001', username: 'admin', password: 'admin123',
    fullName: 'System Administrator', email: 'admin@skypulse.aero',
    role: 'admin', avatar: '🛡️', organization: 'SkyPulse',
    isActive: true, lastLogin: null, createdAt: '2024-01-01',
  },
  {
    id: 'U002', username: 'ba_manager', password: 'airline123',
    fullName: 'James Wilson', email: 'j.wilson@britishairways.com',
    role: 'airline_manager', avatar: '✈️', organization: 'British Airways',
    assignedAirline: 'BA', isActive: true, lastLogin: null, createdAt: '2024-02-15',
  },
  {
    id: 'U003', username: 'emirates_mgr', password: 'airline123',
    fullName: 'Ahmed Al-Rashid', email: 'a.alrashid@emirates.com',
    role: 'airline_manager', avatar: '✈️', organization: 'Emirates',
    assignedAirline: 'EK', isActive: true, lastLogin: null, createdAt: '2024-02-20',
  },
  {
    id: 'U004', username: 'lhr_manager', password: 'airport123',
    fullName: 'Sarah Mitchell', email: 's.mitchell@heathrow.com',
    role: 'airport_manager', avatar: '🏢', organization: 'Heathrow Airport',
    assignedAirport: 'LHR', isActive: true, lastLogin: null, createdAt: '2024-03-01',
  },
  {
    id: 'U005', username: 'jfk_manager', password: 'airport123',
    fullName: 'Michael Chen', email: 'm.chen@jfkairport.com',
    role: 'airport_manager', avatar: '🏢', organization: 'JFK Airport',
    assignedAirport: 'JFK', isActive: true, lastLogin: null, createdAt: '2024-03-05',
  },
  {
    id: 'U006', username: 'dxb_manager', password: 'airport123',
    fullName: 'Fatima Al-Maktoum', email: 'f.almaktoum@dubaiairports.ae',
    role: 'airport_manager', avatar: '🏢', organization: 'Dubai International',
    assignedAirport: 'DXB', isActive: true, lastLogin: null, createdAt: '2024-03-10',
  },
  {
    id: 'U007', username: 'ops1', password: 'staff123',
    fullName: 'David Park', email: 'd.park@skypulse.aero',
    role: 'ops_staff', avatar: '👷', organization: 'SkyPulse Ops',
    isActive: true, lastLogin: null, createdAt: '2024-04-01',
  },
  {
    id: 'U008', username: 'ops2', password: 'staff123',
    fullName: 'Maria Santos', email: 'm.santos@skypulse.aero',
    role: 'ops_staff', avatar: '👷', organization: 'SkyPulse Ops',
    isActive: true, lastLogin: null, createdAt: '2024-04-05',
  },
  {
    id: 'U009', username: 'viewer', password: 'view123',
    fullName: 'Guest Viewer', email: 'guest@skypulse.aero',
    role: 'viewer', avatar: '👁️', organization: 'External',
    isActive: true, lastLogin: null, createdAt: '2024-05-01',
  },
];

// ── Auth helpers ──

const STORAGE_KEY = 'skypulse_users';
const SESSION_KEY = 'skypulse_session';

export function getUsers(): User[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  // First run — seed defaults
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
  return [...DEFAULT_USERS];
}

export function saveUsers(users: User[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

export function authenticate(username: string, password: string): User | null {
  const users = getUsers();
  const user = users.find(u => u.username === username && u.password === password && u.isActive);
  if (user) {
    // Update last login
    user.lastLogin = new Date().toISOString();
    saveUsers(users);
    // Save session
    localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id, loginTime: Date.now() }));
  }
  return user || null;
}

export function getSession(): User | null {
  try {
    const session = localStorage.getItem(SESSION_KEY);
    if (!session) return null;
    const { userId } = JSON.parse(session);
    const users = getUsers();
    return users.find(u => u.id === userId && u.isActive) || null;
  } catch { return null; }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function hasPermission(user: User, permission: string): boolean {
  return ROLE_CONFIG[user.role].permissions.includes(permission);
}

export function addUser(user: Omit<User, 'id' | 'createdAt' | 'lastLogin'>): User {
  const users = getUsers();
  const newUser: User = { ...user, id: `U${Date.now()}`, createdAt: new Date().toISOString().split('T')[0], lastLogin: null };
  users.push(newUser);
  saveUsers(users);
  return newUser;
}

export function updateUser(id: string, updates: Partial<User>) {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx >= 0) { users[idx] = { ...users[idx], ...updates }; saveUsers(users); }
}

export function deleteUser(id: string) {
  const users = getUsers().filter(u => u.id !== id);
  saveUsers(users);
}

// ── Registration ──
export interface RegisterData {
  fullName: string;
  username: string;
  password: string;
  email: string;
  organization: string;
  role: UserRole;
  assignedAirport?: string;
  assignedAirline?: string;
}

export function register(data: RegisterData): { success: boolean; error?: string; user?: User } {
  const users = getUsers();
  // Validate
  if (!data.fullName.trim()) return { success: false, error: 'Full name is required' };
  if (!data.username.trim()) return { success: false, error: 'Username is required' };
  if (data.username.length < 3) return { success: false, error: 'Username must be at least 3 characters' };
  if (!data.password) return { success: false, error: 'Password is required' };
  if (data.password.length < 6) return { success: false, error: 'Password must be at least 6 characters' };
  if (!data.email.trim() || !data.email.includes('@')) return { success: false, error: 'Valid email is required' };
  // Check duplicate username
  if (users.some(u => u.username.toLowerCase() === data.username.toLowerCase())) {
    return { success: false, error: 'Username already taken' };
  }
  // Check duplicate email
  if (users.some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
    return { success: false, error: 'Email already registered' };
  }
  // Admin cannot self-register — must be assigned by existing admin
  const role = data.role === 'admin' ? 'viewer' : data.role;
  const user = addUser({
    fullName: data.fullName.trim(),
    username: data.username.trim().toLowerCase(),
    password: data.password,
    email: data.email.trim().toLowerCase(),
    organization: data.organization.trim() || 'Independent',
    role,
    avatar: ROLE_CONFIG[role].icon,
    assignedAirport: role === 'airport_manager' ? data.assignedAirport?.toUpperCase() : undefined,
    assignedAirline: role === 'airline_manager' ? data.assignedAirline?.toUpperCase() : undefined,
    isActive: true,
  });
  // Auto-login after registration
  localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id, loginTime: Date.now() }));
  return { success: true, user };
}

// ── Social / Google Login ──
export type SocialProvider = 'google' | 'facebook' | 'x';

// Emails that automatically get Admin role
const ADMIN_EMAILS = ['frossemma95@gmail.com'];

export function loginWithGoogleProfile(profile: { name: string; email: string; photoURL?: string | null }): User {
  const email = profile.email.toLowerCase();
  const isAdmin = ADMIN_EMAILS.includes(email);
  const users = getUsers();
  const existing = users.find(u => u.email.toLowerCase() === email && u.isActive);
  if (existing) {
    existing.lastLogin = new Date().toISOString();
    // Always enforce admin role for admin emails
    if (isAdmin && existing.role !== 'admin') {
      existing.role = 'admin';
      existing.avatar = '🛡️';
      existing.organization = 'SkyPulse';
    }
    saveUsers(users);
    localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: existing.id, loginTime: Date.now() }));
    return existing;
  }
  const username = email.split('@')[0].replace(/[^a-z0-9]/g, '') + '_google';
  const user = addUser({
    fullName: profile.name,
    username,
    password: `google_${Date.now()}`,
    email,
    organization: isAdmin ? 'SkyPulse' : 'via Google',
    role: isAdmin ? 'admin' : 'viewer',
    avatar: isAdmin ? '🛡️' : '🟢',
    isActive: true,
  });
  localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id, loginTime: Date.now() }));
  return user;
}

// Legacy social login for X/Facebook (simulated)
export function socialLogin(provider: SocialProvider, profile: { name: string; email: string }): User {
  const users = getUsers();
  const existing = users.find(u => u.email.toLowerCase() === profile.email.toLowerCase() && u.isActive);
  if (existing) {
    existing.lastLogin = new Date().toISOString();
    saveUsers(users);
    localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: existing.id, loginTime: Date.now() }));
    return existing;
  }
  const providerLabel = provider === 'facebook' ? 'Facebook' : 'X';
  const username = profile.email.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '') + '_' + provider;
  const user = addUser({
    fullName: profile.name,
    username,
    password: `social_${provider}_${Date.now()}`,
    email: profile.email.toLowerCase(),
    organization: `via ${providerLabel}`,
    role: 'viewer',
    avatar: ROLE_CONFIG['viewer'].icon,
    isActive: true,
  });
  localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id, loginTime: Date.now() }));
  return user;
}
