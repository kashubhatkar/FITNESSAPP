import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { api } from '../../api/client';
import { CreditCard, Check, Crown, Zap, Loader2, History } from 'lucide-react';

declare global { interface Window { Razorpay: any; } }

type Payment = { id: number; razorpayOrderId: string; razorpayPaymentId: string; amount: number; status: string; planType: string; createdAt: string; };

const PLANS = [
  { id: 'BASIC', name: 'Basic', price: 0, features: ['Track workouts', 'Set goals', 'View trainers'], icon: Zap, color: 'blue' },
  { id: 'PRO', name: 'Pro', price: 299, features: ['All Basic features', 'Unlimited workouts', 'Priority support', 'Advanced analytics'], icon: Crown, color: 'amber', popular: true },
  { id: 'ELITE', name: 'Elite', price: 599, features: ['All Pro features', 'Personal trainer', '1-on-1 coaching', 'Custom meal plans'], icon: Crown, color: 'purple' },
];

export default function PaymentAppPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  useEffect(() => { fetchHistory(); }, []);

  const fetchHistory = async () => {
    try {
      const res = await api<{ success: boolean; data: Payment[] }>('/payment/history');
      if (res.success) setPayments(res.data || []);
    } catch (err) { console.log('No history'); }
  };

  const loadRazorpay = (): Promise<boolean> => new Promise(resolve => {
    if (window.Razorpay) { resolve(true); return; }
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });

  const handlePay = async (planId: string, amount: number) => {
    if (amount === 0) { toast.success('Basic plan activated!'); return; }
    setLoading(true);
    setSelectedPlan(planId);
    
    try {
      const res = await api<{ success: boolean; data: any }>('/payment/create-order', {
        method: 'POST',
        body: JSON.stringify({ amount, planType: planId })
      });
      
      if (!res.success) throw new Error('Failed');
      const data = res.data;

      if (data.demoMode) {
        const verify = await api<{ success: boolean }>('/payment/verify', {
          method: 'POST',
          body: JSON.stringify({ razorpayOrderId: data.orderId, razorpayPaymentId: 'demo_pay', razorpaySignature: 'demo_sig' })
        });
        if (verify.success) { toast.success(`${planId} plan activated!`); fetchHistory(); }
        setLoading(false);
        setSelectedPlan(null);
        return;
      }

      const loaded = await loadRazorpay();
      if (!loaded) { toast.error('Payment failed'); setLoading(false); return; }

      const options = {
        key: data.keyId,
        amount: amount * 100,
        currency: 'INR',
        name: 'FitForge',
        description: `${planId} Plan`,
        order_id: data.orderId,
        handler: async (response: any) => {
          const verify = await api<{ success: boolean }>('/payment/verify', {
            method: 'POST',
            body: JSON.stringify({ razorpayOrderId: response.razorpay_order_id, razorpayPaymentId: response.razorpay_payment_id, razorpaySignature: response.razorpay_signature })
          });
          if (verify.success) { toast.success('Payment successful!'); fetchHistory(); }
        },
        theme: { color: '#F59E0B' },
        modal: { ondismiss: () => { setLoading(false); setSelectedPlan(null); } }
      };
      new window.Razorpay(options).open();
    } catch (err: any) {
      toast.error(err.message || 'Failed');
    }
    setLoading(false);
    setSelectedPlan(null);
  };

  return (
    <div>
      <div><h1 className="text-3xl font-black text-white">Payment & Plans</h1><p className="mt-2 text-white/60">Choose a plan that fits you</p></div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {PLANS.map(plan => (
          <div key={plan.id} className={`relative rounded-3xl border p-6 ${plan.popular ? 'border-amber-400 bg-amber-400/5' : 'border-white/10 bg-white/5'}`}>
            {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-4 py-1 text-xs font-bold text-black">POPULAR</div>}
            <div className={`rounded-xl p-3 w-fit ${plan.color === 'amber' ? 'bg-amber-500/20' : plan.color === 'purple' ? 'bg-purple-500/20' : 'bg-blue-500/20'}`}>
              <plan.icon className={`h-6 w-6 ${plan.color === 'amber' ? 'text-amber-400' : plan.color === 'purple' ? 'text-purple-400' : 'text-blue-400'}`} />
            </div>
            <h3 className="mt-4 text-xl font-black text-white">{plan.name}</h3>
            <div className="mt-2"><span className="text-3xl font-black text-white">₹{plan.price}</span><span className="text-white/50">/mo</span></div>
            <ul className="mt-6 space-y-3">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-white/70"><Check className="h-4 w-4 text-green-400" />{f}</li>
              ))}
            </ul>
            <button onClick={() => handlePay(plan.id, plan.price)} disabled={loading && selectedPlan === plan.id} className={`mt-6 w-full rounded-xl py-3 font-bold ${plan.popular ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-black' : 'bg-white/10 text-white hover:bg-white/20'} disabled:opacity-60`}>
              {loading && selectedPlan === plan.id ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : plan.price === 0 ? 'Get Started' : 'Subscribe'}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-4 text-sm text-white/60">
        <strong className="text-blue-400">Demo Mode:</strong> Payments auto-complete. For real payments, add Razorpay keys in backend.
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-black text-white flex items-center gap-2"><History className="h-5 w-5 text-amber-400" /> Payment History</h2>
        {payments.length === 0 ? (
          <p className="mt-4 text-white/50">No payments yet</p>
        ) : (
          <div className="mt-4 rounded-2xl border border-white/10 overflow-hidden">
            <table className="w-full">
              <thead><tr className="border-b border-white/10 bg-white/5"><th className="px-4 py-3 text-left text-xs font-bold text-white/50">Date</th><th className="px-4 py-3 text-left text-xs font-bold text-white/50">Plan</th><th className="px-4 py-3 text-left text-xs font-bold text-white/50">Amount</th><th className="px-4 py-3 text-left text-xs font-bold text-white/50">Status</th></tr></thead>
              <tbody>
                {payments.map(p => (
                  <tr key={p.id} className="border-b border-white/5">
                    <td className="px-4 py-3 text-white/70">{new Date(p.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-white">{p.planType}</td>
                    <td className="px-4 py-3 text-white">₹{p.amount}</td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2 py-1 text-xs font-bold ${p.status === 'SUCCESS' ? 'bg-green-500/20 text-green-400' : p.status === 'DEMO' ? 'bg-blue-500/20 text-blue-400' : 'bg-yellow-500/20 text-yellow-400'}`}>{p.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
