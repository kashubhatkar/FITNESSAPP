import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../auth/AuthContext';
import { Eye, EyeOff, Mail, Lock, User, Loader2, CheckCircle2 } from 'lucide-react';

export default function RegisterPage() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    try {
      await register({ name, email, password });
      toast.success('Account created successfully! Welcome to FitForge.');
      navigate('/app/dashboard', { replace: true });
    } catch (err: any) {
      toast.error(err?.message ?? 'Registration failed. Please try again.');
    }
  };

  const benefits = [
    'Track unlimited workouts',
    'Log meals & nutrition',
    'Set personalized goals',
    'Access expert trainers',
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        {/* Benefits Section */}
        <div className="hidden lg:block">
          <h2 className="text-3xl font-black text-white">Start Your Transformation</h2>
          <p className="mt-4 text-lg text-white/60">
            Join thousands of fitness enthusiasts who trust FitForge for their fitness journey.
          </p>
          
          <div className="mt-8 grid gap-4">
            {benefits.map((benefit, i) => (
              <div key={i} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="rounded-xl bg-gradient-to-br from-amber-400/20 to-orange-500/10 p-2">
                  <CheckCircle2 className="h-5 w-5 text-amber-400" />
                </div>
                <span className="font-bold text-white">{benefit}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-8 rounded-2xl border border-amber-400/20 bg-gradient-to-br from-amber-400/10 to-orange-500/5 p-6">
            <div className="text-sm font-bold text-amber-400">FREE FOREVER</div>
            <div className="mt-2 text-2xl font-black text-white">Basic Plan Included</div>
            <p className="mt-2 text-white/60">
              No credit card required. Upgrade anytime for premium features.
            </p>
          </div>
        </div>

        {/* Registration Form */}
        <div>
          <div className="text-center lg:text-left mb-8">
            <h1 className="text-4xl font-black text-white">Create Account</h1>
            <p className="mt-3 text-white/60">Join FitForge and start tracking your fitness</p>
          </div>
          
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
            <form onSubmit={onSubmit} className="grid gap-5">
              <div className="grid gap-2">
                <label className="text-sm font-bold text-white/70">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-black/30 pl-12 pr-4 py-4 text-white placeholder-white/40 outline-none focus:border-amber-400/50 transition"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    type="text"
                    required
                    autoComplete="name"
                  />
                </div>
              </div>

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
                    placeholder="At least 6 characters"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="new-password"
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

              <div className="grid gap-2">
                <label className="text-sm font-bold text-white/70">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-black/30 pl-12 pr-4 py-4 text-white placeholder-white/40 outline-none focus:border-amber-400/50 transition"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="new-password"
                  />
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
                    Creating Account...
                  </>
                ) : (
                  'Create Account'
                )}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-white/60">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-amber-400 hover:text-amber-300 transition">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
