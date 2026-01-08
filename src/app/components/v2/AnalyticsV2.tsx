import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Activity, Flame } from 'lucide-react';

interface AnalyticsV2Props {
  workouts: any[];
  meals: any[];
  profile: any;
}

export function AnalyticsV2({ workouts, meals, profile }: AnalyticsV2Props) {
  // Last 7 days workout data
  const getLast7DaysWorkouts = () => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayWorkouts = workouts.filter(w => w.date === dateStr && w.completed);
      data.push({
        date: date.toLocaleDateString('en-US', { weekday: 'short' }),
        workouts: dayWorkouts.length,
        calories: dayWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0),
        duration: dayWorkouts.reduce((sum, w) => sum + w.duration, 0)
      });
    }
    return data;
  };

  // Last 7 days nutrition data
  const getLast7DaysNutrition = () => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayMeals = meals.filter(m => m.date === dateStr);
      data.push({
        date: date.toLocaleDateString('en-US', { weekday: 'short' }),
        calories: dayMeals.reduce((sum, m) => sum + m.calories, 0),
        protein: dayMeals.reduce((sum, m) => sum + m.protein, 0),
        carbs: dayMeals.reduce((sum, m) => sum + m.carbs, 0),
        fats: dayMeals.reduce((sum, m) => sum + m.fats, 0)
      });
    }
    return data;
  };

  // Workout category distribution
  const getWorkoutCategories = () => {
    const categories: { [key: string]: number } = {};
    workouts.filter(w => w.completed).forEach(w => {
      categories[w.category] = (categories[w.category] || 0) + 1;
    });
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  };

  const workoutData = getLast7DaysWorkouts();
  const nutritionData = getLast7DaysNutrition();
  const categoryData = getWorkoutCategories();

  const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'];

  // Calculate trends
  const thisWeekWorkouts = workoutData.slice(-7).reduce((sum, d) => sum + d.workouts, 0);
  const lastWeekWorkouts = workouts.filter(w => {
    const date = new Date(w.date);
    const twoWeeksAgo = new Date();
    twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    return date >= twoWeeksAgo && date < oneWeekAgo && w.completed;
  }).length;

  const workoutTrend = lastWeekWorkouts > 0 
    ? ((thisWeekWorkouts - lastWeekWorkouts) / lastWeekWorkouts * 100).toFixed(0)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold dark:text-white mb-2">Analytics</h1>
        <p className="text-gray-600 dark:text-gray-400">Track your progress over time</p>
      </div>

      {/* Trend Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-600 dark:text-gray-400">Weekly Workouts</h3>
            {Number(workoutTrend) >= 0 ? (
              <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-medium">+{workoutTrend}%</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-red-600 dark:text-red-400">
                <TrendingDown className="w-4 h-4" />
                <span className="text-sm font-medium">{workoutTrend}%</span>
              </div>
            )}
          </div>
          <p className="text-3xl font-bold dark:text-white mb-1">{thisWeekWorkouts}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">vs {lastWeekWorkouts} last week</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-600 dark:text-gray-400">Total Calories Burned</h3>
            <Flame className="w-5 h-5 text-orange-500" />
          </div>
          <p className="text-3xl font-bold dark:text-white mb-1">
            {workoutData.reduce((sum, d) => sum + d.calories, 0).toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Last 7 days</p>
        </div>
      </div>

      {/* Workout Activity Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="font-semibold dark:text-white mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-600" />
          Workout Activity (Last 7 Days)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={workoutData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
            <XAxis dataKey="date" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
            />
            <Bar dataKey="workouts" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#14b8a6" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Two Column Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calories Burned */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold dark:text-white mb-6">Calories Burned</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={workoutData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="date" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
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

        {/* Workout Categories */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold dark:text-white mb-6">Workout Distribution</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[250px] text-gray-400 dark:text-gray-500">
              No workout data yet
            </div>
          )}
        </div>
      </div>

      {/* Nutrition Analytics */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="font-semibold dark:text-white mb-6">Nutrition Overview (Last 7 Days)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={nutritionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
            <XAxis dataKey="date" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="calories" stroke="#ef4444" strokeWidth={2} name="Calories" />
            <Line type="monotone" dataKey="protein" stroke="#3b82f6" strokeWidth={2} name="Protein (g)" />
            <Line type="monotone" dataKey="carbs" stroke="#f59e0b" strokeWidth={2} name="Carbs (g)" />
            <Line type="monotone" dataKey="fats" stroke="#8b5cf6" strokeWidth={2} name="Fats (g)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
