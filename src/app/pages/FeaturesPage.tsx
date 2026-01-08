import React from 'react';
import { BarChart3, Dumbbell, Lock, Target, Utensils } from 'lucide-react';

const features = [
  {
    icon: Lock,
    title: 'Login + Protected Dashboard',
    desc: 'Users must login to access their personal dashboard, workouts, nutrition and analytics.',
  },
  {
    icon: Dumbbell,
    title: 'Workout Tracking',
    desc: 'Create workouts, log exercises, mark completed and track calories burned over time.',
  },
  {
    icon: Utensils,
    title: 'Nutrition Tracking',
    desc: 'Log meals with calories and macros. See daily totals and trends in analytics.',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    desc: 'Charts and summaries for workouts, nutrition, and consistency across weeks.',
  },
  {
    icon: Target,
    title: 'Goals',
    desc: 'Set measurable goals with deadlines and mark progress. Keep yourself accountable.',
  },
];

export default function FeaturesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-black text-white">Features</h1>
      <p className="mt-3 max-w-2xl text-white/60">
        A proper fitness tracker website structure: marketing pages + authentication + personal app dashboard.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="inline-flex rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-3 text-black shadow-lg shadow-amber-500/20">
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-4 text-lg font-black text-white">{f.title}</div>
              <div className="mt-2 text-sm text-white/60">{f.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
