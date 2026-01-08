import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Flame, Menu, X } from 'lucide-react';

export default function PublicLayout() {
  const [open, setOpen] = React.useState(false);

  const nav = [
    { to: '/features', label: 'Features' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/about', label: 'About' },
    { to: '/trainers', label: 'Trainers' },
  ];

  const itemClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-xl text-sm font-semibold transition ${
      isActive
        ? 'bg-white/10 text-white'
        : 'text-white/70 hover:text-white hover:bg-white/5'
    }`;

  return (
    <div className="min-h-screen bg-black">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-2 shadow-lg shadow-amber-500/20">
                <Flame className="h-5 w-5 text-black" />
              </div>
              <div>
                <div className="font-black tracking-tight text-white">FitForge</div>
                <div className="text-xs text-white/60">Train • Track • Transform</div>
              </div>
            </Link>

            <nav className="hidden items-center gap-2 md:flex">
              {nav.map((n) => (
                <NavLink key={n.to} to={n.to} className={itemClass} end={false}>
                  {n.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden items-center gap-2 md:flex">
              <Link
                to="/login"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-white hover:bg-white/10"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 px-4 py-2 text-sm font-black text-black shadow-lg shadow-amber-500/20 hover:brightness-110"
              >
                Register
              </Link>
            </div>

            <button
              onClick={() => setOpen((s) => !s)}
              className="md:hidden rounded-xl border border-white/10 bg-white/5 p-2 text-white"
              aria-label="menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-white/10 bg-black/60 md:hidden">
            <div className="mx-auto max-w-6xl px-4 py-3 grid gap-2">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-white/80 hover:bg-white/5 hover:text-white"
                >
                  {n.label}
                </Link>
              ))}
              <div className="h-px bg-white/10 my-2" />
              <Link to="/login" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm font-bold text-white/80 hover:bg-white/5 hover:text-white">
                Login
              </Link>
              <Link to="/register" onClick={() => setOpen(false)} className="rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 px-3 py-2 text-sm font-black text-black">
                Register
              </Link>
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-black/40">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-white/60">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>© {new Date().getFullYear()} FitForge. All rights reserved.</div>
            <div className="text-white/40">Built with React + Vite. Backend-ready (SQL + REST APIs).</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
