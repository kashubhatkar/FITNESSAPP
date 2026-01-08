import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '₹0',
    period: '/mo',
    tagline: 'For students and first-time trackers.',
    features: ['Login/Register', 'Workout logging', 'Nutrition logging', 'Goals']
  },
  {
    name: 'Pro',
    price: '₹299',
    period: '/mo',
    highlight: true,
    tagline: 'Best for serious progress.',
    features: ['Everything in Starter', 'Analytics charts', 'Trainer recommendations', 'Export data']
  },
  {
    name: 'Elite',
    price: '₹599',
    period: '/mo',
    tagline: 'For coaching & advanced tracking.',
    features: ['Everything in Pro', 'Custom plans (backend)', 'Priority support (backend)', 'Payment gateway integration']
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-black text-white">Pricing</h1>
      <p className="mt-3 max-w-2xl text-white/60">
        This page is UI-ready for backend payments. When you connect Razorpay/Stripe, you can activate real subscriptions.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={
              'rounded-3xl border p-6 ' +
              (p.highlight
                ? 'border-amber-400/25 bg-gradient-to-br from-amber-400/15 to-orange-500/10'
                : 'border-white/10 bg-white/5')
            }
          >
            <div className="flex items-baseline justify-between">
              <div className="text-lg font-black text-white">{p.name}</div>
              {p.highlight ? (
                <div className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-black text-amber-200">
                  Most Popular
                </div>
              ) : null}
            </div>
            <div className="mt-3 flex items-end gap-2">
              <div className="text-4xl font-black text-white">{p.price}</div>
              <div className="text-white/60">{p.period}</div>
            </div>
            <div className="mt-2 text-sm text-white/60">{p.tagline}</div>

            <div className="mt-6 grid gap-2">
              {p.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-white/70">
                  <CheckCircle2 className="h-4 w-4 text-amber-300" />
                  {f}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/login"
                className={
                  'inline-flex w-full items-center justify-center rounded-2xl px-4 py-3 font-black ' +
                  (p.highlight
                    ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-black shadow-lg shadow-amber-500/20 hover:brightness-110'
                    : 'border border-white/10 bg-white/5 text-white hover:bg-white/10')
                }
              >
                Choose {p.name}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
