import React, { useEffect, useState } from 'react';
import { Users, UserCheck, UserX, Search, Loader2, RefreshCw, Calendar, Mail, Phone } from 'lucide-react';
import { api } from '../../api/client';

type User = {
  id: number;
  name: string;
  email: string;
  phone?: string;
  createdAt: string;
};

export default function UsersAppPage() {
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api<{ success: boolean; data: User[] }>('/users');
      if (response.success && response.data) {
        setUsers(response.data);
      } else {
        setUsers([]);
      }
    } catch (err: any) {
      console.error('Failed to load users:', err);
      setError('Backend se connect nahi ho pa raha. Make sure backend is running on port 8080.');
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filtered = users.filter(u => 
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'N/A';
    try {
      return new Date(dateStr).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'N/A';
    }
  };

  // Calculate stats
  const totalUsers = users.length;
  const activeUsers = users.length; // All registered users are active
  const recentUsers = users.filter(u => {
    if (!u.createdAt) return false;
    const created = new Date(u.createdAt);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return created > weekAgo;
  }).length;

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black text-white">Users</h1>
          <p className="mt-2 text-white/60">All registered users from database</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchUsers}
            disabled={loading}
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white/70 hover:bg-white/10 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full md:w-80 rounded-2xl border border-white/10 bg-white/5 pl-12 pr-4 py-3 text-white placeholder-white/40 outline-none focus:border-amber-400/40"
            />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/20 p-3">
              <Users className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{totalUsers}</div>
              <div className="text-xs text-white/50">Total Users</div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-500/20 p-3">
              <UserCheck className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{activeUsers}</div>
              <div className="text-xs text-white/50">Active Users</div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-amber-500/20 p-3">
              <Calendar className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{recentUsers}</div>
              <div className="text-xs text-white/50">New This Week</div>
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4">
          <p className="text-red-400 font-medium">{error}</p>
          <p className="mt-2 text-sm text-red-400/70">
            Backend start karo: STS → Run As → Spring Boot App
          </p>
        </div>
      )}

      {/* Users Table */}
      <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center p-12">
            <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
            <span className="ml-3 text-white/50">Loading users...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center">
            <Users className="mx-auto h-12 w-12 text-white/20" />
            <p className="mt-4 text-white/50">
              {users.length === 0 
                ? 'No users registered yet. Register a new user first!' 
                : 'No users found matching your search'}
            </p>
            {users.length === 0 && (
              <a 
                href="/register" 
                className="mt-4 inline-block rounded-xl bg-amber-400 px-6 py-2 font-bold text-black"
              >
                Register New User
              </a>
            )}
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="px-6 py-4 text-left text-xs font-bold uppercase text-white/50">ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase text-white/50">User</th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase text-white/50">Email</th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase text-white/50">Phone</th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase text-white/50">Joined</th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase text-white/50">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(user => (
                <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition">
                  <td className="px-6 py-4 text-white/50">#{user.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center font-black text-black text-sm">
                        {user.name?.charAt(0)?.toUpperCase() || '?'}
                      </div>
                      <span className="font-bold text-white">{user.name || 'Unknown'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-white/70">
                      <Mail className="h-4 w-4 text-white/40" />
                      {user.email}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-white/50">
                      <Phone className="h-4 w-4 text-white/40" />
                      {user.phone || 'N/A'}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-white/50">{formatDate(user.createdAt)}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-bold text-green-400">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Info Box */}
      {!error && users.length > 0 && (
        <div className="mt-6 rounded-2xl border border-green-500/20 bg-green-500/5 p-4 text-sm text-white/60">
          <span className="font-bold text-green-400">✓ Backend Connected</span> — Showing {users.length} users from database
        </div>
      )}
    </div>
  );
}
