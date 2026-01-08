import { useState } from 'react';
import { Plus, Target, Check, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

interface GoalsManagerProps {
  goals: any[];
  onAddGoal: (goal: any) => void;
  onUpdateGoal: (id: number, updates: any) => void;
  onDeleteGoal: (id: number) => void;
}

export function GoalsManager({ goals, onAddGoal, onUpdateGoal, onDeleteGoal }: GoalsManagerProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    target: '',
    current: '0',
    unit: 'workouts',
    deadline: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.target) {
      const target = parseInt(formData.target);
      const current = parseInt(formData.current);
      onAddGoal({
        ...formData,
        target,
        current,
        progress: Math.round((current / target) * 100),
        completed: current >= target,
        id: Date.now()
      });
      setFormData({
        title: '',
        target: '',
        current: '0',
        unit: 'workouts',
        deadline: ''
      });
      setIsFormOpen(false);
    }
  };

  const handleProgressUpdate = (goalId: number, newCurrent: number) => {
    const goal = goals.find(g => g.id === goalId);
    if (goal) {
      const progress = Math.round((newCurrent / goal.target) * 100);
      onUpdateGoal(goalId, {
        current: newCurrent,
        progress,
        completed: newCurrent >= goal.target
      });
    }
  };

  const activeGoals = goals.filter(g => !g.completed);
  const completedGoals = goals.filter(g => g.completed);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl mb-2">Goals</h2>
          <p className="text-gray-500">Set and track your fitness targets</p>
        </div>
        <button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          New Goal
        </button>
      </div>

      {isFormOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <h3 className="mb-4">Create New Goal</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Goal Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Complete 20 workouts"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Deadline</label>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Target Value</label>
                <input
                  type="number"
                  value={formData.target}
                  onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                  placeholder="20"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Unit</label>
                <select
                  value={formData.unit}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="workouts">Workouts</option>
                  <option value="kg">Kilograms</option>
                  <option value="lbs">Pounds</option>
                  <option value="km">Kilometers</option>
                  <option value="miles">Miles</option>
                  <option value="hours">Hours</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Current Progress</label>
                <input
                  type="number"
                  value={formData.current}
                  onChange={(e) => setFormData({ ...formData, current: e.target.value })}
                  placeholder="0"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all"
              >
                Create Goal
              </button>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-6 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="mb-4">Active Goals</h3>
        <div className="space-y-4">
          {activeGoals.map((goal) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-medium mb-1">{goal.title}</p>
                  <p className="text-sm text-gray-500">
                    {goal.current} / {goal.target} {goal.unit}
                    {goal.deadline && ` • Due ${new Date(goal.deadline).toLocaleDateString()}`}
                  </p>
                </div>
                <button
                  onClick={() => onDeleteGoal(goal.id)}
                  className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(goal.progress, 100)}%` }}
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={goal.current}
                  onChange={(e) => handleProgressUpdate(goal.id, parseInt(e.target.value) || 0)}
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <span className="text-sm text-gray-500">{goal.progress}% complete</span>
              </div>
            </motion.div>
          ))}
          {activeGoals.length === 0 && (
            <div className="text-center py-12">
              <Target className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400">No active goals</p>
              <p className="text-sm text-gray-300">Create a goal to start tracking</p>
            </div>
          )}
        </div>
      </div>

      {completedGoals.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="mb-4">Completed Goals</h3>
          <div className="space-y-3">
            {completedGoals.map((goal) => (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-4 bg-gradient-to-r from-green-50 to-amber-50 rounded-xl border border-green-100"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-500 rounded-full">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-green-900">{goal.title}</p>
                      <p className="text-sm text-green-600">
                        {goal.target} {goal.unit} completed
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onDeleteGoal(goal.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
