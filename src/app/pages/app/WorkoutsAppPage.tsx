import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { api } from '../../api/client';
import { 
  Dumbbell, Plus, Flame, Clock, Calendar, CheckCircle2, Trash2, 
  Loader2, X, Edit2, AlertCircle
} from 'lucide-react';

type Workout = {
  id: number;
  name: string;
  category: string;
  duration: number;
  caloriesBurned: number;
  date: string;
  completed: boolean;
  exercises?: string;
};

type Stats = {
  totalWorkouts: number;
  completedWorkouts: number;
  totalCalories: number;
  totalMinutes: number;
  todayCalories: number;
  weeklyWorkouts: number;
  averageCaloriesPerWorkout: number;
};

const CATEGORIES = ['Strength', 'Cardio', 'HIIT', 'Yoga', 'Flexibility', 'CrossFit', 'Sports'];

const PRESET_WORKOUTS = [
  { name: 'Morning Cardio', category: 'Cardio', duration: 30, caloriesBurned: 250 },
  { name: 'Upper Body', category: 'Strength', duration: 45, caloriesBurned: 300 },
  { name: 'HIIT Session', category: 'HIIT', duration: 20, caloriesBurned: 350 },
  { name: 'Leg Day', category: 'Strength', duration: 50, caloriesBurned: 400 },
  { name: 'Yoga Flow', category: 'Yoga', duration: 40, caloriesBurned: 150 },
];

export default function WorkoutsAppPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<Workout | null>(null);
  const [filter, setFilter] = useState('all');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  const today = new Date().toISOString().split('T')[0];
  
  const [form, setForm] = useState({
    name: '',
    category: 'Strength',
    duration: 30,
    caloriesBurned: 200,
    exercises: '',
    date: today
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    
    try {
      const [workoutsRes, statsRes] = await Promise.all([
        api<{ success: boolean; data: Workout[] }>('/workouts'),
        api<{ success: boolean; data: Stats }>('/workouts/stats')
      ]);
      
      if (workoutsRes.success) {
        setWorkouts(workoutsRes.data || []);
      }
      if (statsRes.success) {
        setStats(statsRes.data);
      }
    } catch (err: any) {
      console.error('Failed to fetch:', err);
      setError('Backend se connect nahi ho pa raha');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Workout name required hai');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: form.name,
        category: form.category,
        duration: form.duration,
        caloriesBurned: form.caloriesBurned,
        exercises: form.exercises,
        date: form.date || today
      };

      if (editingWorkout) {
        await api(`/workouts/${editingWorkout.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload)
        });
        toast.success('Workout updated!');
      } else {
        await api('/workouts', {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        toast.success('Workout added! 💪');
      }
      
      closeModal();
      fetchData();
    } catch (err: any) {
      console.error('Save error:', err);
      toast.error(err.message || 'Failed to save workout');
    } finally {
      setSubmitting(false);
    }
  };

  const handleComplete = async (id: number) => {
    try {
      await api(`/workouts/${id}/complete`, { method: 'PATCH' });
      toast.success('Workout completed! 💪');
      fetchData();
    } catch (err) {
      toast.error('Failed to complete workout');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this workout?')) return;
    
    try {
      await api(`/workouts/${id}`, { method: 'DELETE' });
      toast.success('Workout deleted');
      fetchData();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const handleEdit = (workout: Workout) => {
    setEditingWorkout(workout);
    setForm({
      name: workout.name || '',
      category: workout.category || 'Strength',
      duration: workout.duration || 30,
      caloriesBurned: workout.caloriesBurned || 200,
      exercises: workout.exercises || '',
      date: workout.date || today
    });
    setShowModal(true);
  };

  const handleQuickAdd = async (preset: typeof PRESET_WORKOUTS[0]) => {
    setSubmitting(true);
    try {
      await api('/workouts', {
        method: 'POST',
        body: JSON.stringify({
          ...preset,
          date: today
        })
      });
      toast.success(`${preset.name} added!`);
      fetchData();
    } catch (err) {
      toast.error('Failed to add workout');
    } finally {
      setSubmitting(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingWorkout(null);
    setForm({
      name: '',
      category: 'Strength',
      duration: 30,
      caloriesBurned: 200,
      exercises: '',
      date: today
    });
  };

  const filteredWorkouts = workouts.filter(w => {
    if (filter === 'all') return true;
    if (filter === 'completed') return w.completed;
    if (filter === 'pending') return !w.completed;
    return w.category?.toLowerCase() === filter.toLowerCase();
  });

  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'Today';
    try {
      return new Date(dateStr).toLocaleDateString('en-IN', {
        weekday: 'short', month: 'short', day: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black text-white">Workouts</h1>
          <p className="mt-2 text-white/60">Track and manage your workouts</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 px-6 py-3 font-bold text-black"
        >
          <Plus className="h-5 w-5" />
          Add Workout
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 flex items-center gap-3">
          <AlertCircle className="h-5 w-5 text-red-400" />
          <span className="text-red-400">{error}</span>
        </div>
      )}

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/20 p-3">
              <Dumbbell className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{stats?.totalWorkouts || 0}</div>
              <div className="text-xs text-white/50">Total Workouts</div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-500/20 p-3">
              <CheckCircle2 className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{stats?.completedWorkouts || 0}</div>
              <div className="text-xs text-white/50">Completed</div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-orange-500/20 p-3">
              <Flame className="h-5 w-5 text-orange-400" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{(stats?.totalCalories || 0).toLocaleString()}</div>
              <div className="text-xs text-white/50">Calories Burned</div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-500/20 p-3">
              <Clock className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{Math.round((stats?.totalMinutes || 0) / 60)}h</div>
              <div className="text-xs text-white/50">Total Time</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Add */}
      <div className="mt-8">
        <h3 className="text-sm font-bold text-white/50 mb-3">Quick Add</h3>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {PRESET_WORKOUTS.map((preset, i) => (
            <button
              key={i}
              onClick={() => handleQuickAdd(preset)}
              disabled={submitting}
              className="flex-shrink-0 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10 transition disabled:opacity-50"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Filter */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
        {['all', 'pending', 'completed', ...CATEGORIES].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${
              filter === f
                ? 'bg-amber-400 text-black'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Workouts List */}
      <div className="mt-6 grid gap-4">
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
          </div>
        ) : filteredWorkouts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/20 p-12 text-center">
            <Dumbbell className="mx-auto h-12 w-12 text-white/30" />
            <p className="mt-4 text-white/50">
              {workouts.length === 0 ? 'No workouts yet. Add your first workout!' : 'No workouts match this filter'}
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="mt-4 rounded-xl bg-amber-400 px-6 py-2 font-bold text-black"
            >
              Add Workout
            </button>
          </div>
        ) : (
          filteredWorkouts.map((workout) => (
            <div
              key={workout.id}
              className={`rounded-2xl border p-5 transition ${
                workout.completed
                  ? 'border-green-500/30 bg-green-500/5'
                  : 'border-white/10 bg-white/5'
              }`}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <div className={`rounded-xl p-3 ${workout.completed ? 'bg-green-500/20' : 'bg-amber-500/20'}`}>
                    <Dumbbell className={`h-6 w-6 ${workout.completed ? 'text-green-400' : 'text-amber-400'}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{workout.name}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-white/50">
                      <span className="rounded-full bg-white/10 px-2 py-0.5">{workout.category}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {workout.duration} min
                      </span>
                      <span className="flex items-center gap-1">
                        <Flame className="h-3 w-3" /> {workout.caloriesBurned} cal
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {formatDate(workout.date)}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {!workout.completed && (
                    <button
                      onClick={() => handleComplete(workout.id)}
                      className="flex items-center gap-2 rounded-xl bg-green-500/20 px-4 py-2 text-sm font-bold text-green-400 hover:bg-green-500/30"
                    >
                      <CheckCircle2 className="h-4 w-4" /> Complete
                    </button>
                  )}
                  <button
                    onClick={() => handleEdit(workout)}
                    className="rounded-xl bg-white/10 p-2 text-white/70 hover:bg-white/20"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(workout.id)}
                    className="rounded-xl bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              {workout.completed && (
                <div className="mt-3 flex items-center gap-2 text-sm text-green-400">
                  <CheckCircle2 className="h-4 w-4" /> Completed
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-zinc-900 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-white">
                {editingWorkout ? 'Edit Workout' : 'Add Workout'}
              </h2>
              <button onClick={closeModal} className="text-white/50 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
              <div>
                <label className="text-sm font-bold text-white/70">Workout Name *</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Morning Run"
                  className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-amber-400"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-white/70">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-zinc-800 px-4 py-3 text-white outline-none focus:border-amber-400"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-bold text-white/70">Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-zinc-800 px-4 py-3 text-white outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-white/70">Duration (min)</label>
                  <input
                    type="number"
                    min="1"
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: parseInt(e.target.value) || 30 })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-white/70">Calories Burned</label>
                  <input
                    type="number"
                    min="0"
                    value={form.caloriesBurned}
                    onChange={(e) => setForm({ ...form, caloriesBurned: parseInt(e.target.value) || 200 })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-white/70">Exercises (optional)</label>
                <textarea
                  value={form.exercises}
                  onChange={(e) => setForm({ ...form, exercises: e.target.value })}
                  placeholder="List your exercises..."
                  rows={2}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 px-6 py-3 font-bold text-black disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-5 w-5 animate-spin" />}
                {editingWorkout ? 'Update Workout' : 'Add Workout'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
