import { useState, memo } from 'react';
import { Plane, Lock, User as UserIcon, Eye, EyeOff, AlertCircle, ChevronDown, Mail, Building2, MapPin, CheckCircle2 } from 'lucide-react';
import { authenticate, register, loginWithGoogleProfile, User, UserRole, DEFAULT_USERS, ROLE_CONFIG } from '../data/users';
import { signInWithGoogle } from '../lib/firebase';

interface Props { onLogin: (user: User) => void; }
type Mode = 'login' | 'register';

const ROLE_OPTIONS: { value: UserRole; label: string; icon: string; desc: string }[] = [
  { value: 'viewer', label: 'Viewer', icon: '👁️', desc: 'Read-only dashboard access' },
  { value: 'ops_staff', label: 'Operations Staff', icon: '👷', desc: 'Monitor flights & alerts' },
  { value: 'airline_manager', label: 'Airline Manager', icon: '✈️', desc: 'Manage airline flights' },
  { value: 'airport_manager', label: 'Airport Manager', icon: '🏢', desc: 'Manage airport ops' },
];

function GoogleIcon() {
  return (<svg viewBox="0 0 24 24" className="w-5 h-5"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>);
}

export default memo(function LoginPage({ onLogin }: Props) {
  const [mode, setMode] = useState<Mode>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [regName, setRegName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regOrg, setRegOrg] = useState('');
  const [regRole, setRegRole] = useState<UserRole>('viewer');
  const [regAirport, setRegAirport] = useState('');
  const [regAirline, setRegAirline] = useState('');
  const [showRegPw, setShowRegPw] = useState(false);
  const [regSuccess, setRegSuccess] = useState(false);

  const resetForms = () => {
    setError(''); setLoading(false); setUsername(''); setPassword('');
    setRegName(''); setRegUsername(''); setRegEmail(''); setRegPassword(''); setRegConfirm('');
    setRegOrg(''); setRegRole('viewer'); setRegAirport(''); setRegAirline(''); setRegSuccess(false);
    setGoogleLoading(false);
  };
  const switchMode = (m: Mode) => { resetForms(); setMode(m); };

  // ── Real Google Sign-In ──
  const handleGoogleSignIn = async () => {
    setError(''); setGoogleLoading(true);
    try {
      const firebaseUser = await signInWithGoogle();
      const localUser = loginWithGoogleProfile({
        name: firebaseUser.displayName || 'Google User',
        email: firebaseUser.email || '',
        photoURL: firebaseUser.photoURL,
      });
      onLogin(localUser);
    } catch (err: any) {
      if (err?.code === 'auth/popup-closed-by-user') {
        setError('Sign-in cancelled');
      } else if (err?.code === 'auth/unauthorized-domain') {
        setError('This domain is not authorized in Firebase. Add it in Firebase Console → Authentication → Settings → Authorized domains.');
      } else {
        setError(err?.message || 'Google sign-in failed');
      }
      setGoogleLoading(false);
    }
  };

  // ── Email Login ──
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    const user = authenticate(username, password);
    if (user) onLogin(user);
    else { setError('Invalid username or password'); setLoading(false); }
  };

  // ── Email Register ──
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setLoading(true);
    if (regPassword !== regConfirm) { setError('Passwords do not match'); setLoading(false); return; }
    await new Promise(r => setTimeout(r, 400));
    const result = register({
      fullName: regName, username: regUsername, email: regEmail, password: regPassword,
      organization: regOrg, role: regRole,
      assignedAirport: regRole === 'airport_manager' ? regAirport : undefined,
      assignedAirline: regRole === 'airline_manager' ? regAirline : undefined,
    });
    if (result.success && result.user) { setRegSuccess(true); setLoading(false); setTimeout(() => onLogin(result.user!), 1200); }
    else { setError(result.error || 'Registration failed'); setLoading(false); }
  };

  const inputCls = "w-full pl-10 pr-4 py-2.5 bg-dark-800/60 border border-dark-600/50 rounded-xl text-sm text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20";
  const inputClsPlain = "w-full px-3 py-2.5 bg-dark-800/60 border border-dark-600/50 rounded-xl text-sm text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20";

  // ── Google button (reused) ──
  const GoogleButton = ({ label }: { label: string }) => (
    <button type="button" onClick={handleGoogleSignIn} disabled={googleLoading}
      className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-dark-600/50 bg-dark-800/40 hover:bg-dark-700/50 transition-colors disabled:opacity-50">
      {googleLoading ? <span className="w-5 h-5 border-2 border-dark-400/30 border-t-white rounded-full animate-spin" /> : <GoogleIcon />}
      <span className="text-sm font-semibold text-dark-200">{googleLoading ? 'Connecting to Google...' : label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center p-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-info/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md animate-fade-in-up">
        {/* Logo */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-xl shadow-brand-500/20 mb-3">
            <Plane className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">SkyPulse</h1>
          <p className="text-dark-400 text-sm mt-0.5">Global Flight Operations Center</p>
        </div>

        {/* Tabs */}
        <div className="flex rounded-xl bg-dark-800/50 p-1 mb-4 border border-dark-700/30">
          <button onClick={() => switchMode('login')} className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${mode === 'login' ? 'bg-brand-500 text-white shadow' : 'text-dark-400 hover:text-dark-200'}`}>Sign In</button>
          <button onClick={() => switchMode('register')} className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${mode === 'register' ? 'bg-brand-500 text-white shadow' : 'text-dark-400 hover:text-dark-200'}`}>Register</button>
        </div>

        {/* ═══ LOGIN ═══ */}
        {mode === 'login' && (
          <div className="glass-card rounded-2xl p-6 animate-fade-in-up">
            <h2 className="text-base font-bold text-white mb-0.5">Welcome back</h2>
            <p className="text-xs text-dark-400 mb-5">Sign in to your account</p>

            {/* Google Sign-In — REAL */}
            <GoogleButton label="Sign in with Google" />

            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-dark-700/50" /><span className="text-[10px] text-dark-500 uppercase tracking-wider font-semibold">or with email</span><div className="flex-1 h-px bg-dark-700/50" />
            </div>

            <form onSubmit={handleLogin} className="space-y-3.5">
              <div><label className="text-[11px] font-semibold text-dark-300 mb-1 block">Username</label>
                <div className="relative"><UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter your username" required autoComplete="username" className={inputCls} /></div></div>
              <div><label className="text-[11px] font-semibold text-dark-300 mb-1 block">Password</label>
                <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required autoComplete="current-password"
                  className="w-full pl-10 pr-10 py-2.5 bg-dark-800/60 border border-dark-600/50 rounded-xl text-sm text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-500 hover:text-dark-300">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button></div></div>

              {error && <div className="flex items-center gap-2 px-3 py-2 bg-danger/10 border border-danger/20 rounded-lg text-danger text-xs font-medium animate-fade-in-up"><AlertCircle className="w-4 h-4 shrink-0" />{error}</div>}

              <button type="submit" disabled={loading}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold text-sm hover:from-brand-600 hover:to-brand-700 transition-all disabled:opacity-60 shadow-lg shadow-brand-500/20">
                {loading ? <span className="flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Signing in...</span> : 'Sign In'}
              </button>
            </form>

            <p className="text-center text-xs text-dark-500 mt-4">No account? <button onClick={() => switchMode('register')} className="text-brand-400 hover:text-brand-300 font-semibold">Register</button></p>

            {/* Demo accounts — for presentation only */}
            <div className="mt-3 border-t border-dark-700/30 pt-3">
              <button onClick={() => setShowDemo(!showDemo)} className="w-full flex items-center justify-center gap-2 text-[10px] font-medium text-dark-500 hover:text-dark-400 py-1">
                {showDemo ? 'Hide' : 'Show'} Demo Accounts (presentation) <ChevronDown className={`w-3 h-3 transition-transform ${showDemo ? 'rotate-180' : ''}`} />
              </button>
              {showDemo && (
                <div className="mt-2 space-y-1 animate-fade-in-up rounded-lg bg-dark-800/20 border border-dark-700/20 p-2">
                  <p className="text-[9px] text-dark-500 uppercase tracking-wider font-bold px-2 py-1">⚠️ Demo only — click fills form, press Sign In</p>
                  {DEFAULT_USERS.slice(0, 7).map(u => {
                    const rc = ROLE_CONFIG[u.role];
                    return (
                      <button key={u.id} onClick={() => { setUsername(u.username); setPassword(u.password); setError(''); }}
                        className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg hover:bg-dark-700/30 transition-colors text-left">
                        <span className="text-sm">{rc.icon}</span>
                        <div className="flex-1 min-w-0"><span className="text-[11px] font-semibold text-dark-300">{u.fullName}</span><span className={`ml-2 text-[8px] font-bold px-1 py-0.5 rounded ${rc.bg} ${rc.color}`}>{rc.label}</span></div>
                        <span className="text-[9px] text-dark-500 font-mono">{u.username}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ═══ REGISTER ═══ */}
        {mode === 'register' && (
          <div className="glass-card rounded-2xl p-6 animate-fade-in-up">
            {regSuccess ? (
              <div className="text-center py-6 animate-fade-in-up">
                <CheckCircle2 className="w-14 h-14 text-success mx-auto mb-3" />
                <h2 className="text-lg font-bold text-white mb-1">Account Created!</h2>
                <p className="text-sm text-dark-400">Redirecting to dashboard...</p>
                <div className="mt-3 w-6 h-6 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin mx-auto" />
              </div>
            ) : (
              <>
                <h2 className="text-base font-bold text-white mb-0.5">Create Account</h2>
                <p className="text-xs text-dark-400 mb-4">Register for SkyPulse access</p>

                {/* Google Sign-Up — REAL */}
                <GoogleButton label="Sign up with Google" />

                <div className="flex items-center gap-3 my-4"><div className="flex-1 h-px bg-dark-700/50" /><span className="text-[10px] text-dark-500 uppercase tracking-wider font-semibold">or register with email</span><div className="flex-1 h-px bg-dark-700/50" /></div>

                <form onSubmit={handleRegister} className="space-y-3">
                  <div><label className="text-[11px] font-semibold text-dark-300 mb-1 block">Full Name *</label>
                    <div className="relative"><UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                    <input type="text" value={regName} onChange={e => setRegName(e.target.value)} placeholder="Your full name" required className={inputCls} /></div></div>

                  <div className="grid grid-cols-2 gap-3">
                    <div><label className="text-[11px] font-semibold text-dark-300 mb-1 block">Username *</label>
                      <input value={regUsername} onChange={e => setRegUsername(e.target.value.replace(/\s/g, ''))} placeholder="Choose username" required minLength={3} className={inputClsPlain} /></div>
                    <div><label className="text-[11px] font-semibold text-dark-300 mb-1 block">Email *</label>
                      <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                      <input type="email" value={regEmail} onChange={e => setRegEmail(e.target.value)} placeholder="your@email.com" required className={inputCls} /></div></div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div><label className="text-[11px] font-semibold text-dark-300 mb-1 block">Password *</label>
                      <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                      <input type={showRegPw ? 'text' : 'password'} value={regPassword} onChange={e => setRegPassword(e.target.value)} placeholder="Min 6 chars" required minLength={6} className={inputCls} /></div></div>
                    <div><label className="text-[11px] font-semibold text-dark-300 mb-1 block">Confirm *</label>
                      <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                      <input type={showRegPw ? 'text' : 'password'} value={regConfirm} onChange={e => setRegConfirm(e.target.value)} placeholder="Re-enter" required minLength={6}
                        className={`w-full pl-10 pr-3 py-2.5 bg-dark-800/60 border rounded-xl text-sm text-white placeholder:text-dark-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 ${regConfirm && regConfirm !== regPassword ? 'border-danger/50' : 'border-dark-600/50 focus:border-brand-500/50'}`} /></div></div>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={showRegPw} onChange={() => setShowRegPw(!showRegPw)} className="rounded border-dark-600 bg-dark-800" /><span className="text-[11px] text-dark-400">Show passwords</span></label>

                  <div><label className="text-[11px] font-semibold text-dark-300 mb-1 block">Organization</label>
                    <div className="relative"><Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                    <input type="text" value={regOrg} onChange={e => setRegOrg(e.target.value)} placeholder="Company or airline" className={inputCls} /></div></div>

                  <div>
                    <label className="text-[11px] font-semibold text-dark-300 mb-2 block">Role *</label>
                    <div className="grid grid-cols-2 gap-2">
                      {ROLE_OPTIONS.map(r => (
                        <button key={r.value} type="button" onClick={() => setRegRole(r.value)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-left transition-all ${regRole === r.value ? 'bg-brand-500/10 border-brand-500/30 ring-1 ring-brand-500/20' : 'bg-dark-800/40 border-dark-700/30 hover:border-dark-500/50'}`}>
                          <span className="text-base">{r.icon}</span>
                          <div><span className={`text-[11px] font-semibold block ${regRole === r.value ? 'text-white' : 'text-dark-300'}`}>{r.label}</span><span className="text-[9px] text-dark-500">{r.desc}</span></div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {regRole === 'airport_manager' && (
                    <div className="animate-fade-in-up"><label className="text-[11px] font-semibold text-dark-300 mb-1 block">Airport IATA Code *</label>
                      <div className="relative"><MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                      <input type="text" value={regAirport} onChange={e => setRegAirport(e.target.value.toUpperCase().slice(0, 3))} placeholder="e.g. LHR" required maxLength={3} minLength={3} className={`${inputCls} uppercase font-mono`} /></div></div>
                  )}
                  {regRole === 'airline_manager' && (
                    <div className="animate-fade-in-up"><label className="text-[11px] font-semibold text-dark-300 mb-1 block">Airline IATA Code *</label>
                      <div className="relative"><Plane className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                      <input type="text" value={regAirline} onChange={e => setRegAirline(e.target.value.toUpperCase().slice(0, 2))} placeholder="e.g. BA" required maxLength={2} minLength={2} className={`${inputCls} uppercase font-mono`} /></div></div>
                  )}

                  {error && <div className="flex items-center gap-2 px-3 py-2 bg-danger/10 border border-danger/20 rounded-lg text-danger text-xs font-medium animate-fade-in-up"><AlertCircle className="w-4 h-4 shrink-0" />{error}</div>}

                  <button type="submit" disabled={loading}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold text-sm hover:from-brand-600 hover:to-brand-700 transition-all disabled:opacity-60 shadow-lg shadow-brand-500/20">
                    {loading ? <span className="flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating...</span> : 'Create Account'}
                  </button>
                </form>

                <p className="text-center text-xs text-dark-500 mt-4">Have an account? <button onClick={() => switchMode('login')} className="text-brand-400 hover:text-brand-300 font-semibold">Sign in</button></p>
              </>
            )}
          </div>
        )}

        <p className="text-center text-[10px] text-dark-600 mt-4">SkyPulse v1.0 • 190+ Countries • Secured by Google & Firebase</p>
      </div>
    </div>
  );
});
