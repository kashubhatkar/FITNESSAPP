import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { api } from '../../api/client';
import { Search, Star, Users, Clock, Award, X, Loader2, CreditCard, Calendar } from 'lucide-react';

declare global { interface Window { Razorpay: any; } }

type Trainer = { id: number; name: string; specialty: string; experience: string; bio: string; rating: number; totalClients: number; pricePerMonth: number; image: string; certifications: string; availability: string; };
type Booking = { id: number; trainerId: number; trainerName: string; trainerImage: string; trainerSpecialty: string; status: string; startDate: string; endDate: string; amount: number; };

export default function TrainersAppPage() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [bookingTrainer, setBookingTrainer] = useState<Trainer | null>(null);
  const [duration, setDuration] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [showBookings, setShowBookings] = useState(false);

  const specialties = ['all', 'Strength', 'Fat Loss', 'Yoga', 'HIIT', 'CrossFit'];

  useEffect(() => { fetchTrainers(); fetchBookings(); }, []);

  const fetchTrainers = async () => {
    try {
      const res = await api<{ success: boolean; data: Trainer[] }>('/trainers');
      if (res.success) setTrainers(res.data || []);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  const fetchBookings = async () => {
    try {
      const res = await api<{ success: boolean; data: Booking[] }>('/bookings');
      if (res.success) setBookings(res.data || []);
    } catch (err) { console.log('No bookings'); }
  };

  const loadRazorpay = (): Promise<boolean> => new Promise(resolve => {
    if (window.Razorpay) { resolve(true); return; }
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });

  const handleBook = async () => {
    if (!bookingTrainer) return;
    setBookingLoading(true);
    try {
      const res = await api<{ success: boolean; data: any }>('/bookings/initiate', {
        method: 'POST',
        body: JSON.stringify({ trainerId: bookingTrainer.id, durationMonths: duration })
      });
      if (!res.success) throw new Error('Failed');
      const data = res.data;

      if (data.demoMode) {
        const confirm = await api<{ success: boolean }>('/bookings/confirm', {
          method: 'POST',
          body: JSON.stringify({ razorpayOrderId: data.orderId, razorpayPaymentId: 'demo', razorpaySignature: 'demo' })
        });
        if (confirm.success) {
          toast.success(`Booked ${bookingTrainer.name}!`);
          setBookingTrainer(null);
          fetchBookings();
        }
        setBookingLoading(false);
        return;
      }

      const loaded = await loadRazorpay();
      if (!loaded) { toast.error('Payment failed'); setBookingLoading(false); return; }

      const options = {
        key: data.keyId,
        amount: data.amount * 100,
        currency: 'INR',
        name: 'FitForge',
        description: `Book ${bookingTrainer.name}`,
        order_id: data.orderId,
        handler: async (response: any) => {
          const confirm = await api<{ success: boolean }>('/bookings/confirm', {
            method: 'POST',
            body: JSON.stringify({ razorpayOrderId: response.razorpay_order_id, razorpayPaymentId: response.razorpay_payment_id, razorpaySignature: response.razorpay_signature })
          });
          if (confirm.success) { toast.success('Booked!'); setBookingTrainer(null); fetchBookings(); }
        },
        theme: { color: '#F59E0B' }
      };
      new window.Razorpay(options).open();
    } catch (err: any) { toast.error(err.message || 'Failed'); }
    setBookingLoading(false);
  };

  const cancelBooking = async (id: number) => {
    if (!confirm('Cancel?')) return;
    try { await api(`/bookings/${id}/cancel`, { method: 'POST' }); toast.success('Cancelled'); fetchBookings(); } catch { toast.error('Failed'); }
  };

  const filtered = trainers.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.specialty.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || t.specialty.toLowerCase().includes(filter.toLowerCase());
    return matchSearch && matchFilter;
  });

  const activeBookings = bookings.filter(b => b.status === 'ACTIVE');

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div><h1 className="text-3xl font-black text-white">Trainers</h1><p className="mt-2 text-white/60">Book expert trainers</p></div>
        <button onClick={() => setShowBookings(!showBookings)} className={`flex items-center gap-2 rounded-2xl border px-4 py-2 font-bold ${showBookings ? 'border-amber-400 bg-amber-400/10 text-amber-400' : 'border-white/10 bg-white/5 text-white/70'}`}>
          <Calendar className="h-4 w-4" /> My Bookings {activeBookings.length > 0 && `(${activeBookings.length})`}
        </button>
      </div>

      {showBookings && (
        <div className="mt-6 rounded-3xl border border-amber-400/20 bg-amber-400/5 p-6">
          <h3 className="font-black text-white flex items-center gap-2"><Calendar className="h-5 w-5 text-amber-400" /> My Bookings</h3>
          {bookings.length === 0 ? <p className="mt-4 text-white/50">No bookings yet</p> : (
            <div className="mt-4 grid gap-3">
              {bookings.map(b => (
                <div key={b.id} className="rounded-2xl border border-white/10 bg-black/30 p-4 flex items-center gap-4">
                  <img src={b.trainerImage} alt="" className="h-12 w-12 rounded-xl object-cover" onError={e => (e.target as HTMLImageElement).src = 'https://via.placeholder.com/48'} />
                  <div className="flex-1">
                    <h4 className="font-bold text-white">{b.trainerName}</h4>
                    <p className="text-sm text-white/50">{b.trainerSpecialty}</p>
                  </div>
                  <div className="text-right">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${b.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white/50'}`}>{b.status}</span>
                    {b.status === 'ACTIVE' && <button onClick={() => cancelBooking(b.id)} className="block mt-1 text-xs text-red-400">Cancel</button>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="w-full rounded-2xl border border-white/10 bg-white/5 pl-12 pr-4 py-3 text-white" />
        </div>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {specialties.map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-4 py-2 text-sm font-bold ${filter === s ? 'bg-amber-400 text-black' : 'bg-white/10 text-white/70'}`}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-12 flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-amber-400" /></div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map(trainer => (
            <div key={trainer.id} className="group rounded-3xl border border-white/10 bg-white/5 overflow-hidden hover:border-amber-400/30 cursor-pointer" onClick={() => setSelectedTrainer(trainer)}>
              <div className="aspect-square overflow-hidden">
                <img src={trainer.image} alt={trainer.name} className="h-full w-full object-cover group-hover:scale-105 transition" onError={e => (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400'} />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div><h3 className="font-black text-white">{trainer.name}</h3><p className="text-sm text-amber-400">{trainer.specialty}</p></div>
                  <div className="flex items-center gap-1 rounded-full bg-amber-400/20 px-2 py-1"><Star className="h-3 w-3 fill-amber-400 text-amber-400" /><span className="text-xs font-bold text-amber-400">{trainer.rating}</span></div>
                </div>
                <div className="mt-3 flex items-center gap-3 text-xs text-white/50">
                  <span><Users className="inline h-3 w-3" /> {trainer.totalClients}</span>
                  <span>{trainer.experience}</span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div><span className="text-2xl font-black text-white">₹{trainer.pricePerMonth}</span><span className="text-white/50">/mo</span></div>
                  <button onClick={e => { e.stopPropagation(); setBookingTrainer(trainer); }} className="rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 px-4 py-2 text-sm font-bold text-black">Book</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedTrainer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 bg-zinc-900">
            <div className="relative">
              <img src={selectedTrainer.image} alt="" className="h-64 w-full object-cover" />
              <button onClick={() => setSelectedTrainer(null)} className="absolute top-4 right-4 rounded-full bg-black/50 p-2"><X className="h-5 w-5 text-white" /></button>
            </div>
            <div className="p-6">
              <div className="flex justify-between"><div><h2 className="text-2xl font-black text-white">{selectedTrainer.name}</h2><p className="text-amber-400">{selectedTrainer.specialty}</p></div><div className="flex items-center gap-1 bg-amber-400/20 px-3 py-1 rounded-full"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /><span className="font-bold text-amber-400">{selectedTrainer.rating}</span></div></div>
              <p className="mt-4 text-white/70">{selectedTrainer.bio}</p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4"><div className="flex items-center gap-2 text-white/50 text-sm"><Users className="h-4 w-4" /> Clients</div><div className="mt-1 text-xl font-black text-white">{selectedTrainer.totalClients}</div></div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-4"><div className="flex items-center gap-2 text-white/50 text-sm"><Clock className="h-4 w-4" /> Experience</div><div className="mt-1 text-xl font-black text-white">{selectedTrainer.experience}</div></div>
              </div>
              <div className="mt-6"><h3 className="font-bold text-white flex items-center gap-2"><Award className="h-4 w-4 text-amber-400" /> Certifications</h3><p className="mt-2 text-white/70">{selectedTrainer.certifications}</p></div>
              <div className="mt-8 flex items-center justify-between rounded-2xl border border-amber-400/30 bg-amber-400/5 p-4">
                <div><div className="text-white/50 text-sm">Monthly Fee</div><div className="text-3xl font-black text-white">₹{selectedTrainer.pricePerMonth}</div></div>
                <button onClick={() => { setSelectedTrainer(null); setBookingTrainer(selectedTrainer); }} className="rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 px-8 py-4 font-black text-black">Book Now</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {bookingTrainer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-zinc-900 p-6">
            <div className="flex justify-between"><h2 className="text-xl font-black text-white">Book Trainer</h2><button onClick={() => setBookingTrainer(null)}><X className="h-6 w-6 text-white/50" /></button></div>
            <div className="mt-6 flex items-center gap-4">
              <img src={bookingTrainer.image} alt="" className="h-16 w-16 rounded-xl object-cover" />
              <div><h3 className="font-bold text-white">{bookingTrainer.name}</h3><p className="text-sm text-amber-400">{bookingTrainer.specialty}</p></div>
            </div>
            <div className="mt-6">
              <label className="text-sm font-bold text-white/70">Duration</label>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {[1, 3, 6].map(m => (
                  <button key={m} onClick={() => setDuration(m)} className={`rounded-xl border py-3 font-bold ${duration === m ? 'border-amber-400 bg-amber-400/10 text-amber-400' : 'border-white/10 bg-white/5 text-white/70'}`}>
                    {m} {m === 1 ? 'Month' : 'Months'}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
              <div className="flex justify-between"><span className="text-white/70">Price/month</span><span className="text-white">₹{bookingTrainer.pricePerMonth}</span></div>
              <div className="flex justify-between mt-2"><span className="text-white/70">Duration</span><span className="text-white">{duration} month(s)</span></div>
              <div className="h-px bg-white/10 my-3" />
              <div className="flex justify-between"><span className="font-bold text-white">Total</span><span className="text-2xl font-black text-amber-400">₹{bookingTrainer.pricePerMonth * duration}</span></div>
            </div>
            <button onClick={handleBook} disabled={bookingLoading} className="mt-6 w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 py-4 font-black text-black disabled:opacity-60">
              {bookingLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <CreditCard className="h-5 w-5" />}
              Pay ₹{bookingTrainer.pricePerMonth * duration}
            </button>
            <p className="mt-4 text-center text-xs text-white/40">Demo mode: Payment auto-completes</p>
          </div>
        </div>
      )}
    </div>
  );
}
