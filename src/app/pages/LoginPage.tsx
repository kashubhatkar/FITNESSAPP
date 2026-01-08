import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../auth/AuthContext';
import { Eye, EyeOff, Mail, Lock, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation() as any;

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);

  const from = location?.state?.from ?? '/app/dashboard';

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      await login({ email, password });
      toast.success('Login successful! Welcome back.');
      navigate(from, { replace: true });
    } catch (err: any) {
      toast.error(err?.message ?? 'Login failed. Please try again.');
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mx-auto max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-white">Welcome Back</h1>
          <p className="mt-3 text-white/60">Sign in to continue your fitness journey</p>
        </div>
        
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
          <form onSubmit={onSubmit} className="grid gap-5">
            <div className="grid gap-2">
              <label className="text-sm font-bold text-white/70">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                <input
                  className="w-full rounded-2xl border border-white/10 bg-black/30 pl-12 pr-4 py-4 text-white placeholder-white/40 outline-none focus:border-amber-400/50 transition"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  type="email"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-bold text-white/70">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                <input
                  className="w-full rounded-2xl border border-white/10 bg-black/30 pl-12 pr-12 py-4 text-white placeholder-white/40 outline-none focus:border-amber-400/50 transition"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 px-6 py-4 font-black text-black shadow-lg shadow-amber-500/20 disabled:opacity-60 transition hover:shadow-amber-500/40"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-white/60">
            Don't have an account?{' '}
            <Link to="/register" className="font-bold text-amber-400 hover:text-amber-300 transition">
              Create Account
            </Link>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-xs text-white/50">
          <p>Demo mode: Enter any email/password to test the app.</p>
          <p className="mt-1">Connect backend for real authentication.</p>
        </div>
      </div>
    </div>
  );
}
