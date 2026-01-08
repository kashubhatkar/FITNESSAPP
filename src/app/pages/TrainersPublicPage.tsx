import React from 'react';
import { TRAINERS } from './_data/trainers';

export default function TrainersPublicPage() {
  const [q, setQ] = React.useState('');
  const filtered = TRAINERS.filter(t =>
    (t.name + ' ' + t.specialty).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-black text-white">Trainers</h1>
      <p className="mt-3 max-w-2xl text-white/60">
        Explore trainer profiles...Photos are loaded from the web. For offline images, move them to src/assets.
      </p>

      <div className="mt-8">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search trainers"
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-white/30 focus:border-amber-400/30"
        />
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => (
          <div key={t.id} className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <img src={t.photoUrl} alt={t.name} className="h-52 w-full object-cover" loading="lazy" />
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-lg font-black text-white">{t.name}</div>
                  <div className="text-sm text-white/60">{t.specialty}</div>
                </div>
                <div className="rounded-2xl bg-amber-400/15 px-3 py-2 text-xs font-black text-amber-200">⭐ {t.rating}</div>
              </div>
              <div className="mt-4 text-sm text-white/60">{t.bio}</div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-white/50">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
                  <div className="font-black text-white/80">Experience</div>
                  <div>{t.experience}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
                  <div className="font-black text-white/80">Clients</div>
                  <div>{t.clients}+</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
