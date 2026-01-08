import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles, Dumbbell, Apple, Target, BarChart3, Users, Shield, Star } from 'lucide-react';
import { api } from '../api/client';

type Trainer = {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  totalClients: number;
  image: string;
};

export default function HomePage() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);

  useEffect(() => {
    api<{ data: Trainer[] }>('/trainers')
      .then(res => setTrainers(res.data?.slice(0, 4) || []))
      .catch(() => {
        setTrainers([
          { id: 1, name: 'Aanya Verma', specialty: 'Strength & Conditioning', experience: '6+ yrs', rating: 4.9, totalClients: 180, image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop' },
          { id: 2, name: 'Rohit Kulkarni', specialty: 'Fat Loss & Nutrition', experience: '5+ yrs', rating: 4.8, totalClients: 240, image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=400&fit=crop' },
          { id: 3, name: 'Meera Iyer', specialty: 'Yoga & Mobility', experience: '7+ yrs', rating: 4.9, totalClients: 300, image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=400&fit=crop' },
          { id: 4, name: 'Kabir Shaikh', specialty: 'Hypertrophy', experience: '4+ yrs', rating: 4.7, totalClients: 150, image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop' },
        ]);
      });
  }, []);

  const features = [
    { icon: Dumbbell, title: 'Workout Tracking', desc: 'Log exercises, sets, reps with progress tracking' },
    { icon: Apple, title: 'Nutrition Logging', desc: 'Track calories, protein, carbs and fats' },
    { icon: Target, title: 'Goal Setting', desc: 'Set and monitor your fitness goals' },
    { icon: BarChart3, title: 'Analytics', desc: 'Visualize progress with detailed charts' },
    { icon: Users, title: 'Expert Trainers', desc: 'Connect with certified professionals' },
    { icon: Shield, title: 'Secure', desc: 'Enterprise-grade data protection' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-orange-500/10" />
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-32">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-bold text-amber-300">
                <Sparkles className="h-4 w-4" />
                Transform Your Fitness Journey
              </div>
              <h1 className="mt-6 text-5xl font-black tracking-tight text-white md:text-7xl">
                Build Your
                <span className="block bg-gradient-to-r from-amber-300 via-orange-400 to-amber-300 bg-clip-text text-transparent">
                  Dream Body
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-white/70 leading-relaxed">
                FitForge is your all-in-one fitness companion. Track workouts, log nutrition, 
                set goals, and connect with expert trainers — all in one platform.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link to="/register" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 px-8 py-4 font-black text-black shadow-lg shadow-amber-500/30 transition hover:shadow-amber-500/50 hover:scale-105">
                  Get Started Free <ArrowRight className="h-5 w-5" />
                </Link>
                <Link to="/features" className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-8 py-4 font-black text-white transition hover:bg-white/10">
                  Explore Features
                </Link>
              </div>

              <div className="mt-10 grid gap-4 text-sm">
                {['Track unlimited workouts & meals', 'Connect with 8+ certified trainers', 'Detailed analytics & progress charts'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-white/70">
                    <CheckCircle2 className="h-5 w-5 text-amber-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-amber-400/20 to-orange-500/10 blur-3xl" />
              <div className="relative rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-sm">
                <div className="grid gap-5">
                  <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold text-white/50">Today's Progress</div>
                      <div className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-bold text-green-400">On Track</div>
                    </div>
                    <div className="mt-3 text-3xl font-black text-white">1,850 kcal</div>
                    <div className="mt-3 h-3 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
                    </div>
                    <div className="mt-3 flex justify-between text-xs text-white/50">
                      <span>Calories consumed</span>
                      <span>2,400 goal</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                      <div className="text-xs font-bold text-white/50">Workouts</div>
                      <div className="mt-2 text-4xl font-black text-white">4</div>
                      <div className="mt-1 text-xs text-amber-400">This week</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                      <div className="text-xs font-bold text-white/50">Streak</div>
                      <div className="mt-2 text-4xl font-black text-white">12</div>
                      <div className="mt-1 text-xs text-green-400">Days</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-white/10 bg-black/40">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="text-center">
            <h2 className="text-3xl font-black text-white md:text-4xl">Everything You Need</h2>
            <p className="mt-4 text-white/60 max-w-2xl mx-auto">Powerful features to achieve your fitness goals faster.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div key={i} className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-amber-400/30 hover:bg-white/10">
                <div className="inline-flex rounded-2xl bg-gradient-to-br from-amber-400/20 to-orange-500/10 p-4">
                  <f.icon className="h-6 w-6 text-amber-400" />
                </div>
                <h3 className="mt-4 text-lg font-black text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-white/60">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-black text-white">Expert Trainers</h2>
              <p className="mt-3 text-white/60">Connect with certified professionals.</p>
            </div>
            <Link to="/trainers" className="hidden sm:inline-flex items-center gap-2 text-sm font-black text-amber-300 hover:text-amber-200">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trainers.map((t) => (
              <div key={t.id} className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition hover:border-amber-400/20">
                <div className="relative h-48 overflow-hidden">
                  <img src={t.image} alt={t.name} className="h-full w-full object-cover transition group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-xs font-bold text-amber-300">
                    <Star className="h-3 w-3 fill-amber-300" /> {t.rating}
                  </div>
                </div>
                <div className="p-5">
                  <div className="font-black text-white">{t.name}</div>
                  <div className="text-sm text-amber-400">{t.specialty}</div>
                  <div className="mt-3 text-xs text-white/50">{t.experience} • {t.totalClients} clients</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10 bg-gradient-to-br from-amber-500/10 to-orange-500/5">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center">
          <h2 className="text-3xl font-black text-white md:text-5xl">Ready to Transform?</h2>
          <p className="mt-4 text-lg text-white/60">Join thousands on their fitness journey with FitForge.</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link to="/register" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 px-8 py-4 font-black text-black shadow-lg">
              Start Free Today <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
