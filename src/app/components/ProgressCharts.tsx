import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useState } from 'react';

interface ProgressChartsProps {
  workouts: any[];
  meals: any[];
}

export function ProgressCharts({ workouts, meals }: ProgressChartsProps) {
  const [chartView, setChartView] = useState<'workouts' | 'calories'>('workouts');

  // Prepare workout data for last 7 days
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const last7Days = getLast7Days();

  const workoutChartData = last7Days.map(date => {
    const dayWorkouts = workouts.filter(w => w.date === date);
    const totalDuration = dayWorkouts.reduce((sum, w) => sum + w.duration, 0);
    const totalCalories = dayWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
    return {
      date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
      duration: totalDuration,
      calories: totalCalories,
      workouts: dayWorkouts.length
    };
  });

  const calorieChartData = last7Days.map(date => {
    const dayMeals = meals.filter(m => m.date === date);
    const totalCalories = dayMeals.reduce((sum, m) => sum + m.calories, 0);
    const totalProtein = dayMeals.reduce((sum, m) => sum + m.protein, 0);
    const totalCarbs = dayMeals.reduce((sum, m) => sum + m.carbs, 0);
    const totalFats = dayMeals.reduce((sum, m) => sum + m.fats, 0);
    return {
      date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
      calories: totalCalories,
      protein: totalProtein,
      carbs: totalCarbs,
      fats: totalFats
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl mb-2">Progress Analytics</h2>
        <p className="text-gray-500">Visualize your fitness journey</p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setChartView('workouts')}
          className={`px-6 py-3 rounded-xl transition-all ${
            chartView === 'workouts'
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
              : 'bg-white border border-gray-200 hover:bg-gray-50'
          }`}
        >
          Workout Activity
        </button>
        <button
          onClick={() => setChartView('calories')}
          className={`px-6 py-3 rounded-xl transition-all ${
            chartView === 'calories'
              ? 'bg-gradient-to-r from-green-600 to-orange-500 text-white shadow-lg'
              : 'bg-white border border-gray-200 hover:bg-gray-50'
          }`}
        >
          Nutrition Intake
        </button>
      </div>

      {chartView === 'workouts' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="mb-6">Workout Duration (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={workoutChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="duration" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="mb-6">Calories Burned (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={workoutChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="calories" 
                  stroke="#f59e0b" 
                  strokeWidth={3}
                  dot={{ fill: '#f59e0b', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {chartView === 'calories' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="mb-6">Daily Calorie Intake (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={calorieChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="calories" fill="url(#greenGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="mb-6">Macronutrients (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={calorieChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="protein" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="carbs" stroke="#f59e0b" strokeWidth={2} />
                <Line type="monotone" dataKey="fats" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
