import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Dumbbell,
  Utensils,
  BarChart3,
  Target,
  User,
  Users,
  CreditCard,
  LogOut,
  Flame,
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { useAppData } from '../context/AppDataContext';

const nav = [
  { to: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/workouts', label: 'Workouts', icon: Dumbbell },
  { to: '/app/nutrition', label: 'Nutrition', icon: Utensils },
  { to: '/app/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/app/goals', label: 'Goals', icon: Target },
  { to: '/app/profile', label: 'Profile', icon: User },
  { to: '/app/trainers', label: 'Trainers', icon: Users },
  { to: '/app/payment', label: 'Payment', icon: CreditCard },
  { to: '/app/users', label: 'Users', icon: Users },
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const { isDarkMode, setIsDarkMode, exportData } = useAppData();
  const navigate = useNavigate();

  const itemClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition border ` +
    (isActive
      ? 'bg-gradient-to-br from-amber-400/20 to-orange-500/10 border-amber-400/20 text-white'
      : 'bg-white/0 border-white/0 text-white/70 hover:text-white hover:bg-white/5 hover:border-white/10');

  return (
    <div className="min-h-screen bg-black">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 border-r border-white/10 bg-black/40 p-4 backdrop-blur-xl lg:block">
          <div className="flex items-center gap-3 px-2 py-3">
            <div className="rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-2 shadow-lg shadow-amber-500/20">
              <Flame className="h-5 w-5 text-black" />
            </div>
            <div>
              <div className="font-black tracking-tight text-white">FitForge</div>
              <div className="text-xs text-white/60">Personal Dashboard</div>
            </div>
          </div>

          <div className="mt-4 grid gap-2">
            {nav.map((n) => {
              const Icon = n.icon;
              return (
                <NavLink key={n.to} to={n.to} className={itemClass}>
                  <Icon className="h-4 w-4" />
                  <span>{n.label}</span>
                </NavLink>
              );
            })}
          </div>

          <div className="mt-6 h-px bg-white/10" />

          <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs text-white/60">Logged in as</div>
            <div className="mt-1 font-black text-white truncate">{user?.name ?? 'User'}</div>
            <div className="text-xs text-white/50 truncate">{user?.email ?? ''}</div>

            <div className="mt-4 grid gap-2">
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="rounded-xl border border-white/10 bg-black/20 px-4 py-2 text-left text-sm font-bold text-white/80 hover:bg-white/5"
              >
                Theme: {isDarkMode ? 'Dark' : 'Light'}
              </button>
              <button
                onClick={exportData}
                className="rounded-xl border border-white/10 bg-black/20 px-4 py-2 text-left text-sm font-bold text-white/80 hover:bg-white/5"
              >
                Export Data
              </button>
              <button
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 px-4 py-2 text-sm font-black text-black hover:brightness-110"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <div className="sticky top-0 z-40 border-b border-white/10 bg-black/40 backdrop-blur-xl lg:hidden">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
              <button onClick={() => navigate('/')} className="flex items-center gap-2">
                <div className="rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 p-2">
                  <Flame className="h-4 w-4 text-black" />
                </div>
                <div className="font-black text-white">FitForge</div>
              </button>
              <button
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="rounded-xl bg-white/5 px-3 py-2 text-sm font-bold text-white/80"
              >
                Logout
              </button>
            </div>
            <div className="overflow-x-auto border-t border-white/10">
              <div className="flex gap-2 p-2 min-w-max">
                {nav.map((n) => (
                  <NavLink key={n.to} to={n.to} className={({ isActive }) =>
                    `rounded-xl px-3 py-2 text-xs font-black border transition ` +
                    (isActive ? 'bg-white/10 border-white/15 text-white' : 'bg-white/0 border-white/0 text-white/60 hover:bg-white/5 hover:text-white')
                  }>
                    {n.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-6xl px-4 py-8">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
