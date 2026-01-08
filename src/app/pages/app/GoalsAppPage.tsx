import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { api } from '../../api/client';
import { Target, Plus, CheckCircle2, Trash2, Loader2, X, TrendingUp, Calendar, AlertTriangle, Award, Edit2 } from 'lucide-react';

type Goal = {
  id: number;
  title: string;
  type: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline: string;
  completed: boolean;
  progress: number;
  daysRemaining?: number;
  isOverdue?: boolean;
};

type Stats = {
  totalGoals: number;
  completedGoals: number;
  activeGoals: number;
  overdueGoals: number;
  overallProgress: number;
};

const GOAL_TYPES = [
  { value: 'WORKOUTS', label: 'Workouts', unit: 'sessions', defaultTarget: 20 },
  { value: 'WEIGHT_LOSS', label: 'Weight Loss', unit: 'kg', defaultTarget: 5 },
  { value: 'RUNNING', label: 'Running', unit: 'km', defaultTarget: 50 },
  { value: 'CALORIES', label: 'Calories', unit: 'kcal', defaultTarget: 5000 },
  { value: 'CUSTOM', label: 'Custom', unit: '', defaultTarget: 10 },
];

export default function GoalsAppPage() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [filter, setFilter] = useState('all');
  const [submitting, setSubmitting] = useState(false);
  const [progressModal, setProgressModal] = useState<Goal | null>(null);
  const [progressValue, setProgressValue] = useState('');

  const getDefaultDeadline = () => {
    const d = new Date();
    d.setMonth(d.getMonth() + 1);
    return d.toISOString().split('T')[0];
  };

  const [form, setForm] = useState({
    title: '',
    type: 'WORKOUTS',
    targetValue: 20,
    currentValue: 0,
    unit: 'sessions',
    deadline: getDefaultDeadline()
  });

  useEffect(() => { fetchData(); }, []);

  useEffect(() => {
    const t = GOAL_TYPES.find(x => x.value === form.type);
    if (t) setForm(f => ({ ...f, unit: t.unit || f.unit, targetValue: t.defaultTarget }));
  }, [form.type]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [goalsRes, statsRes] = await Promise.all([
        api<{ success: boolean; data: Goal[] }>('/goals'),
        api<{ success: boolean; data: Stats }>('/goals/stats')
      ]);
      if (goalsRes.success) setGoals(goalsRes.data || []);
      if (statsRes.success) setStats(statsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) { toast.error('Title required'); return; }
    setSubmitting(true);
    try {
      if (editingGoal) {
        await api(`/goals/${editingGoal.id}`, { method: 'PUT', body: JSON.stringify(form) });
        toast.success('Goal updated!');
      } else {
        await api('/goals', { method: 'POST', body: JSON.stringify(form) });
        toast.success('Goal created!');
      }
      closeModal();
      fetchData();
    } catch (err: any) {
      toast.error(err.message || 'Failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleProgress = async () => {
    if (!progressModal) return;
    setSubmitting(true);
    try {
      await api(`/goals/${progressModal.id}/progress`, {
        method: 'PATCH',
        body: JSON.stringify({ currentValue: parseFloat(progressValue) })
      });
      toast.success('Progress updated!');
      setProgressModal(null);
      fetchData();
    } catch (err) {
      toast.error('Failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete?')) return;
    try {
      await api(`/goals/${id}`, { method: 'DELETE' });
      toast.success('Deleted');
      fetchData();
    } catch (err) {
      toast.error('Failed');
    }
  };

  const handleToggle = async (id: number) => {
    try {
      await api(`/goals/${id}/toggle`, { method: 'PATCH' });
      fetchData();
    } catch (err) {
      toast.error('Failed');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingGoal(null);
    setForm({ title: '', type: 'WORKOUTS', targetValue: 20, currentValue: 0, unit: 'sessions', deadline: getDefaultDeadline() });
  };

  const filtered = goals.filter(g => {
    if (filter === 'active') return !g.completed;
    if (filter === 'completed') return g.completed;
    if (filter === 'overdue') return g.isOverdue;
    return true;
  });

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black text-white">Goals</h1>
          <p className="mt-2 text-white/60">Track your fitness goals</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 px-6 py-3 font-bold text-black">
          <Plus className="h-5 w-5" /> New Goal
        </button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/20 p-3"><Target className="h-5 w-5 text-blue-400" /></div>
            <div><div className="text-2xl font-black text-white">{stats?.activeGoals || 0}</div><div className="text-xs text-white/50">Active</div></div>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-500/20 p-3"><Award className="h-5 w-5 text-green-400" /></div>
            <div><div className="text-2xl font-black text-white">{stats?.completedGoals || 0}</div><div className="text-xs text-white/50">Completed</div></div>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-amber-500/20 p-3"><TrendingUp className="h-5 w-5 text-amber-400" /></div>
            <div><div className="text-2xl font-black text-white">{stats?.overallProgress || 0}%</div><div className="text-xs text-white/50">Progress</div></div>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-red-500/20 p-3"><AlertTriangle className="h-5 w-5 text-red-400" /></div>
            <div><div className="text-2xl font-black text-white">{stats?.overdueGoals || 0}</div><div className="text-xs text-white/50">Overdue</div></div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
        {['all', 'active', 'completed', 'overdue'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-2 text-sm font-bold ${filter === f ? 'bg-amber-400 text-black' : 'bg-white/10 text-white/70'}`}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4">
        {loading ? (
          <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-amber-400" /></div>
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/20 p-12 text-center">
            <Target className="mx-auto h-12 w-12 text-white/30" />
            <p className="mt-4 text-white/50">No goals found</p>
          </div>
        ) : filtered.map(goal => (
          <div key={goal.id} className={`rounded-2xl border p-5 ${goal.completed ? 'border-green-500/30 bg-green-500/5' : goal.isOverdue ? 'border-red-500/30 bg-red-500/5' : 'border-white/10 bg-white/5'}`}>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <Target className={`h-5 w-5 ${goal.completed ? 'text-green-400' : goal.isOverdue ? 'text-red-400' : 'text-amber-400'}`} />
                  <h3 className="font-bold text-white">{goal.title}</h3>
                </div>
                <div className="mt-2 flex flex-wrap gap-3 text-sm text-white/50">
                  <span className="rounded-full bg-white/10 px-2 py-0.5">{GOAL_TYPES.find(t => t.value === goal.type)?.label || goal.type}</span>
                  <span><Calendar className="inline h-3 w-3" /> {goal.deadline}</span>
                  {goal.daysRemaining !== undefined && !goal.completed && (
                    <span className={goal.isOverdue ? 'text-red-400' : 'text-amber-400'}>
                      {goal.isOverdue ? `${Math.abs(goal.daysRemaining)} days overdue` : `${goal.daysRemaining} days left`}
                    </span>
                  )}
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white/50">{goal.currentValue} / {goal.targetValue} {goal.unit}</span>
                    <span className="text-white font-bold">{goal.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className={`h-full rounded-full ${goal.completed ? 'bg-green-500' : goal.isOverdue ? 'bg-red-500' : 'bg-amber-400'}`} style={{ width: `${Math.min(goal.progress, 100)}%` }} />
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                {!goal.completed && (
                  <button onClick={() => { setProgressModal(goal); setProgressValue(String(goal.currentValue)); }} className="rounded-xl bg-amber-500/20 px-3 py-2 text-sm font-bold text-amber-400">Update</button>
                )}
                <button onClick={() => handleToggle(goal.id)} className={`rounded-xl p-2 ${goal.completed ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white/50'}`}>
                  <CheckCircle2 className="h-4 w-4" />
                </button>
                <button onClick={() => { setEditingGoal(goal); setForm({ title: goal.title, type: goal.type, targetValue: goal.targetValue, currentValue: goal.currentValue, unit: goal.unit, deadline: goal.deadline }); setShowModal(true); }} className="rounded-xl bg-white/10 p-2 text-white/70">
                  <Edit2 className="h-4 w-4" />
                </button>
                <button onClick={() => handleDelete(goal.id)} className="rounded-xl bg-red-500/10 p-2 text-red-400">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-zinc-900 p-6">
            <div className="flex justify-between"><h2 className="text-xl font-black text-white">{editingGoal ? 'Edit Goal' : 'New Goal'}</h2><button onClick={closeModal}><X className="h-6 w-6 text-white/50" /></button></div>
            <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
              <div><label className="text-sm font-bold text-white/70">Title</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white" required /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-bold text-white/70">Type</label><select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-zinc-800 px-4 py-3 text-white">{GOAL_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}</select></div>
                <div><label className="text-sm font-bold text-white/70">Target</label><input type="number" value={form.targetValue} onChange={e => setForm({ ...form, targetValue: +e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-bold text-white/70">Unit</label><input value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white" /></div>
                <div><label className="text-sm font-bold text-white/70">Deadline</label><input type="date" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-zinc-800 px-4 py-3 text-white" /></div>
              </div>
              <button type="submit" disabled={submitting} className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 py-3 font-bold text-black disabled:opacity-60">
                {submitting && <Loader2 className="h-5 w-5 animate-spin" />}{editingGoal ? 'Update' : 'Create'}
              </button>
            </form>
          </div>
        </div>
      )}

      {progressModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-zinc-900 p-6">
            <div className="flex justify-between"><h2 className="text-xl font-black text-white">Update Progress</h2><button onClick={() => setProgressModal(null)}><X className="h-6 w-6 text-white/50" /></button></div>
            <p className="mt-4 text-white/70">{progressModal.title}</p>
            <p className="text-sm text-white/50">Target: {progressModal.targetValue} {progressModal.unit}</p>
            <input type="number" value={progressValue} onChange={e => setProgressValue(e.target.value)} className="mt-4 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white" />
            <button onClick={handleProgress} disabled={submitting} className="mt-4 w-full rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 py-3 font-bold text-black disabled:opacity-60">
              {submitting && <Loader2 className="h-5 w-5 animate-spin" />} Update
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
