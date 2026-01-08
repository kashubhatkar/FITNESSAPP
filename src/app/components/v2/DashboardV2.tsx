import { Calendar, Flame, Activity, TrendingUp, Target, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface DashboardV2Props {
  workouts: any[];
  meals: any[];
  goals: any[];
  profile: any;
}

export function DashboardV2({ workouts, meals, goals, profile }: DashboardV2Props) {
  const today = new Date().toISOString().split('T')[0];
  const todayWorkouts = workouts.filter(w => w.date === today && w.completed);
  const todayMeals = meals.filter(m => m.date === today);
  const todayCaloriesConsumed = todayMeals.reduce((sum, m) => sum + m.calories, 0);
  const todayCaloriesBurned = todayWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
  const activeGoals = goals.filter(g => !g.completed);

  // Calculate streak
  const calculateStreak = () => {
    let streak = 0;
    const sortedWorkouts = [...workouts].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    
    let currentDate = new Date();
    for (const workout of sortedWorkouts) {
      const workoutDate = new Date(workout.date);
      const diffDays = Math.floor((currentDate.getTime() - workoutDate.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === streak) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  const streak = calculateStreak();

  // Last 7 days data
  const getLast7DaysData = () => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayWorkouts = workouts.filter(w => w.date === dateStr && w.completed);
      data.push({
        calories: dayWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0)
      });
    }
    return data;
  };

  const chartData = getLast7DaysData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold dark:text-white mb-2">Welcome back, {profile.name}! 👋</h1>
        <p className="text-gray-600 dark:text-gray-400">Here's your fitness overview for today</p>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <Flame className="w-6 h-6" />
            </div>
            <ResponsiveContainer width={80} height={40}>
              <LineChart data={chartData}>
                <Line type="monotone" dataKey="calories" stroke="#fff" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-amber-100 mb-1">Calories Burned</p>
          <p className="text-3xl font-bold">{todayCaloriesBurned}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-xl">
              <Activity className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <span className="text-2xl">🔥</span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Workout Streak</p>
          <p className="text-3xl font-bold dark:text-white">{streak} days</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
              <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-2xl">🎯</span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Goals</p>
          <p className="text-3xl font-bold dark:text-white">{activeGoals.length}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
              <Zap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <span className="text-2xl">⚡</span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Today's Workouts</p>
          <p className="text-3xl font-bold dark:text-white">{todayWorkouts.length}</p>
        </motion.div>
      </div>

      {/* Today's Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Workouts */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold dark:text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-amber-600" />
            Recent Workouts
          </h3>
          <div className="space-y-3">
            {workouts.slice(0, 4).map((workout, index) => (
              <div
                key={workout.id}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${workout.completed ? 'bg-amber-500' : 'bg-gray-400'}`} />
                  <div>
                    <p className="font-medium dark:text-white">{workout.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {workout.duration}min • {workout.caloriesBurned} cal
                    </p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(workout.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            ))}
            {workouts.length === 0 && (
              <p className="text-center text-gray-400 py-8">No workouts yet. Let's get started!</p>
            )}
          </div>
        </div>

        {/* Nutrition Summary */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold dark:text-white mb-4 flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-600" />
            Today's Nutrition
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Calories</span>
              <span className="font-bold dark:text-white">{todayCaloriesConsumed} / 2000</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all"
                style={{ width: `${Math.min((todayCaloriesConsumed / 2000) * 100, 100)}%` }}
              />
            </div>
            
            {todayMeals.length > 0 && (
              <div className="space-y-2 mt-4">
                {todayMeals.slice(0, 3).map((meal, index) => (
                  <div key={meal.id} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium dark:text-white">{meal.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{meal.type}</p>
                    </div>
                    <span className="text-sm font-medium dark:text-white">{meal.calories} cal</span>
                  </div>
                ))}
              </div>
            )}
            {todayMeals.length === 0 && (
              <p className="text-center text-gray-400 py-4">No meals logged today</p>
            )}
          </div>
        </div>
      </div>

      {/* Active Goals */}
      {activeGoals.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold dark:text-white mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-600" />
            Active Goals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeGoals.slice(0, 3).map((goal) => (
              <div key={goal.id} className="p-4 bg-gradient-to-br from-gray-50 to-white dark:from-gray-700/50 dark:to-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-600">
                <p className="font-medium dark:text-white mb-2">{goal.title}</p>
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <span>{goal.current} / {goal.target} {goal.unit}</span>
                  <span>{Math.round((goal.current / goal.target) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                    style={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
