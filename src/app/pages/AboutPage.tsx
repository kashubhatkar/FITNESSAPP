import React from 'react';
import { Github, Database, Server, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-black text-white">About</h1>
      <p className="mt-3 max-w-3xl text-white/60">
        FitForge is a front-end ready fitness tracker website. It includes a proper public site
        (Home/Features/Pricing/About) and a protected app area (Dashboard/Workouts/Nutrition/Analytics/Goals/Profile).
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-3 text-black">
              <Server className="h-5 w-5" />
            </div>
            <div>
              <div className="font-black text-white">Backend-ready</div>
              <div className="text-sm text-white/60">Connect Spring Boot/Node APIs and store data in SQL.</div>
            </div>
          </div>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-white/65">
            <li>REST endpoints for login/register, profile, workouts, meals, goals</li>
            <li>Use Postman to test your API responses</li>
            <li>Replace localStorage auth with JWT from backend</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-3 text-black">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="font-black text-white">Proper structure</div>
              <div className="text-sm text-white/60">Protected routes + clean layouts.</div>
            </div>
          </div>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-white/65">
            <li>Public navbar pages (Features/Pricing/About/Trainers)</li>
            <li>User login redirects to personal dashboard</li>
            <li>Separate App layout with sidebar navigation</li>
          </ul>
        </div>
      </div>

      <div className="mt-10 rounded-3xl border border-white/10 bg-black/30 p-6">
        <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
          <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2">
            <Database className="h-4 w-4 text-amber-300" /> SQL Storage
          </span>
          <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2">
            <Github className="h-4 w-4 text-amber-300" /> Git friendly
          </span>
        </div>
      </div>
    </div>
  );
}
