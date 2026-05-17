import { useState, memo } from 'react';
import { X, UserPlus, Trash2, Edit3, Shield, Check, Search } from 'lucide-react';
import { User, UserRole, ROLE_CONFIG, getUsers, addUser, updateUser, deleteUser } from '../data/users';

interface Props { onClose: () => void; currentUser: User; }

export default memo(function UserManagement({ onClose, currentUser }: Props) {
  const [users, setUsers] = useState(getUsers);
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  // New user form
  const [nf, setNf] = useState({ username:'', password:'', fullName:'', email:'', role:'viewer' as UserRole, organization:'', assignedAirport:'', assignedAirline:'' });

  const refresh = () => setUsers(getUsers());

  const filtered = users.filter(u => {
    if (!search) return true;
    const q = search.toLowerCase();
    return u.fullName.toLowerCase().includes(q) || u.username.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.organization.toLowerCase().includes(q);
  });

  const handleAdd = () => {
    if (!nf.username || !nf.password || !nf.fullName) return;
    addUser({ ...nf, avatar: ROLE_CONFIG[nf.role].icon, isActive: true });
    setNf({ username:'', password:'', fullName:'', email:'', role:'viewer', organization:'', assignedAirport:'', assignedAirline:'' });
    setShowAdd(false);
    refresh();
  };

  const handleToggleActive = (id: string, active: boolean) => {
    updateUser(id, { isActive: !active });
    refresh();
  };

  const handleDelete = (id: string) => {
    if (id === currentUser.id) return;
    deleteUser(id);
    refresh();
  };

  const handleRoleChange = (id: string, role: UserRole) => {
    updateUser(id, { role, avatar: ROLE_CONFIG[role].icon });
    setEditingId(null);
    refresh();
  };

  return (
    <div className="fixed inset-0 z-[200] flex justify-end">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-full max-w-2xl h-full bg-dark-900 border-l border-dark-700/50 shadow-2xl flex flex-col animate-slide-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-dark-700/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-danger/10 flex items-center justify-center"><Shield className="w-5 h-5 text-danger" /></div>
            <div>
              <h2 className="text-base font-bold text-white">User Management</h2>
              <p className="text-[11px] text-dark-400">{users.length} users • {users.filter(u => u.isActive).length} active</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowAdd(!showAdd)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-500/10 text-brand-400 border border-brand-500/20 text-xs font-semibold hover:bg-brand-500/20 transition-colors">
              <UserPlus className="w-3.5 h-3.5" /> Add User
            </button>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-dark-700/50"><X className="w-5 h-5 text-dark-400" /></button>
          </div>
        </div>

        {/* Search */}
        <div className="px-5 py-3 border-b border-dark-700/30">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..."
              className="w-full pl-10 pr-4 py-2 bg-dark-800/60 border border-dark-600/40 rounded-lg text-sm text-dark-200 placeholder:text-dark-500 focus:outline-none focus:border-brand-500/40" />
          </div>
        </div>

        {/* Add User Form */}
        {showAdd && (
          <div className="px-5 py-4 border-b border-dark-700/30 bg-dark-800/20 animate-slide-down">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2"><UserPlus className="w-4 h-4 text-brand-400" /> New User</h3>
            <div className="grid grid-cols-2 gap-3">
              <input value={nf.fullName} onChange={e => setNf({...nf, fullName:e.target.value})} placeholder="Full Name *" className="col-span-2 px-3 py-2 bg-dark-800/60 border border-dark-600/40 rounded-lg text-sm text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-500/40" />
              <input value={nf.username} onChange={e => setNf({...nf, username:e.target.value})} placeholder="Username *" className="px-3 py-2 bg-dark-800/60 border border-dark-600/40 rounded-lg text-sm text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-500/40" />
              <input type="password" value={nf.password} onChange={e => setNf({...nf, password:e.target.value})} placeholder="Password *" className="px-3 py-2 bg-dark-800/60 border border-dark-600/40 rounded-lg text-sm text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-500/40" />
              <input value={nf.email} onChange={e => setNf({...nf, email:e.target.value})} placeholder="Email" className="px-3 py-2 bg-dark-800/60 border border-dark-600/40 rounded-lg text-sm text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-500/40" />
              <input value={nf.organization} onChange={e => setNf({...nf, organization:e.target.value})} placeholder="Organization" className="px-3 py-2 bg-dark-800/60 border border-dark-600/40 rounded-lg text-sm text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-500/40" />
              <select value={nf.role} onChange={e => setNf({...nf, role:e.target.value as UserRole})} className="px-3 py-2 bg-dark-800/60 border border-dark-600/40 rounded-lg text-sm text-white focus:outline-none focus:border-brand-500/40">
                {Object.entries(ROLE_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.icon} {v.label}</option>)}
              </select>
              {nf.role === 'airport_manager' && <input value={nf.assignedAirport} onChange={e => setNf({...nf, assignedAirport:e.target.value.toUpperCase()})} placeholder="Airport IATA (e.g. LHR)" className="px-3 py-2 bg-dark-800/60 border border-dark-600/40 rounded-lg text-sm text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-500/40" />}
              {nf.role === 'airline_manager' && <input value={nf.assignedAirline} onChange={e => setNf({...nf, assignedAirline:e.target.value.toUpperCase()})} placeholder="Airline IATA (e.g. BA)" className="px-3 py-2 bg-dark-800/60 border border-dark-600/40 rounded-lg text-sm text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-500/40" />}
            </div>
            <div className="flex gap-2 mt-3">
              <button onClick={handleAdd} className="px-4 py-2 rounded-lg bg-brand-500 text-white text-xs font-semibold hover:bg-brand-600 transition-colors">Create User</button>
              <button onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg bg-dark-700/50 text-dark-300 text-xs font-semibold hover:bg-dark-700 transition-colors">Cancel</button>
            </div>
          </div>
        )}

        {/* User List */}
        <div className="flex-1 overflow-y-auto">
          {filtered.map(u => {
            const rc = ROLE_CONFIG[u.role];
            const isSelf = u.id === currentUser.id;
            return (
              <div key={u.id} className={`px-5 py-3 border-b border-dark-700/20 hover:bg-dark-800/20 transition-colors ${!u.isActive ? 'opacity-50' : ''}`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{rc.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-white">{u.fullName}</span>
                      {isSelf && <span className="text-[8px] font-bold bg-brand-500/15 text-brand-400 px-1.5 py-0.5 rounded-full">YOU</span>}
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${rc.bg} ${rc.color}`}>{rc.label}</span>
                      {!u.isActive && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-dark-700 text-dark-400">INACTIVE</span>}
                    </div>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-[11px] text-dark-400 font-mono">@{u.username}</span>
                      <span className="text-[11px] text-dark-500">{u.organization}</span>
                      {u.assignedAirport && <span className="text-[10px] font-mono bg-info/10 text-info px-1.5 py-0.5 rounded">✈ {u.assignedAirport}</span>}
                      {u.assignedAirline && <span className="text-[10px] font-mono bg-brand-500/10 text-brand-400 px-1.5 py-0.5 rounded">✈ {u.assignedAirline}</span>}
                    </div>
                    <span className="text-[10px] text-dark-500">{u.email} • Last login: {u.lastLogin ? new Date(u.lastLogin).toLocaleDateString() : 'Never'}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 shrink-0">
                    {editingId === u.id ? (
                      <div className="flex items-center gap-1 bg-dark-800 rounded-lg p-1 animate-fade-in-up">
                        {(Object.keys(ROLE_CONFIG) as UserRole[]).map(r => (
                          <button key={r} onClick={() => handleRoleChange(u.id, r)} title={ROLE_CONFIG[r].label}
                            className={`text-lg p-1 rounded hover:bg-dark-600/50 ${u.role === r ? 'bg-brand-500/20 ring-1 ring-brand-500/30' : ''}`}>
                            {ROLE_CONFIG[r].icon}
                          </button>
                        ))}
                        <button onClick={() => setEditingId(null)} className="p-1 text-dark-400 hover:text-white"><X className="w-3.5 h-3.5" /></button>
                      </div>
                    ) : (
                      <>
                        <button onClick={() => setEditingId(u.id)} className="p-1.5 rounded hover:bg-dark-700/50 text-dark-400 hover:text-white transition-colors" title="Change role">
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => handleToggleActive(u.id, u.isActive)} className={`p-1.5 rounded hover:bg-dark-700/50 transition-colors ${u.isActive ? 'text-success hover:text-warning' : 'text-dark-500 hover:text-success'}`} title={u.isActive ? 'Deactivate' : 'Activate'}>
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        {!isSelf && (
                          <button onClick={() => handleDelete(u.id)} className="p-1.5 rounded hover:bg-danger/10 text-dark-400 hover:text-danger transition-colors" title="Delete user">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-dark-700/40 bg-dark-800/30">
          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              {(Object.entries(ROLE_CONFIG) as [UserRole, typeof ROLE_CONFIG[UserRole]][]).map(([k, v]) => {
                const count = users.filter(u => u.role === k).length;
                if (count === 0) return null;
                return <span key={k} className="text-[10px] text-dark-500">{v.icon} {count}</span>;
              })}
            </div>
            <span className="text-[10px] text-dark-500">{users.filter(u => u.isActive).length} active / {users.length} total</span>
          </div>
        </div>
      </div>
    </div>
  );
});
