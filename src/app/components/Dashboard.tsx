import { Activity, Flame, TrendingUp, Target } from 'lucide-react';
import { StatsCard } from './StatsCard';
import { useEffect, useState } from 'react';

interface DashboardProps {
  workouts: any[];
  nutrition: any[];
  goals: any[];
}

export function Dashboard({ workouts, nutrition, goals }: DashboardProps) {
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalCalories: 0,
    weeklyProgress: 0,
    goalsCompleted: 0
  });

  useEffect(() => {
    // Calculate weekly workouts
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const weeklyWorkouts = workouts.filter(w => new Date(w.date) >= oneWeekAgo);
    
    // Calculate total calories burned this week
    const totalCalories = weeklyWorkouts.reduce((sum, w) => sum + (w.caloriesBurned || 0), 0);
    
    // Calculate weekly progress (workouts this week vs last week)
    const twoWeeksAgo = new Date();
    twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
    const lastWeekWorkouts = workouts.filter(w => {
      const date = new Date(w.date);
      return date >= twoWeeksAgo && date < oneWeekAgo;
    });
    
    const progressPercentage = lastWeekWorkouts.length > 0 
      ? ((weeklyWorkouts.length - lastWeekWorkouts.length) / lastWeekWorkouts.length) * 100
      : 0;
    
    // Calculate completed goals
    const completedGoals = goals.filter(g => g.completed).length;

    setStats({
      totalWorkouts: weeklyWorkouts.length,
      totalCalories,
      weeklyProgress: Math.round(progressPercentage),
      goalsCompleted: completedGoals
    });
  }, [workouts, nutrition, goals]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl mb-2">Dashboard</h2>
        <p className="text-gray-500">Your fitness journey at a glance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          icon={Activity}
          title="Weekly Workouts"
          value={stats.totalWorkouts.toString()}
          description="Last 7 days"
          trend={stats.weeklyProgress > 0 ? 'up' : stats.weeklyProgress < 0 ? 'down' : 'neutral'}
          trendValue={`${Math.abs(stats.weeklyProgress)}%`}
          color="blue"
        />
        <StatsCard
          icon={Flame}
          title="Calories Burned"
          value={stats.totalCalories.toLocaleString()}
          description="This week"
          color="orange"
        />
        <StatsCard
          icon={Target}
          title="Goals Completed"
          value={stats.goalsCompleted.toString()}
          description={`Of ${goals.length} total`}
          color="green"
        />
        <StatsCard
          icon={TrendingUp}
          title="Weekly Progress"
          value={stats.weeklyProgress >= 0 ? `+${stats.weeklyProgress}%` : `${stats.weeklyProgress}%`}
          description="vs last week"
          trend={stats.weeklyProgress > 0 ? 'up' : stats.weeklyProgress < 0 ? 'down' : 'neutral'}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {workouts.slice(0, 5).map((workout, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{workout.type}</p>
                  <p className="text-sm text-gray-500">{workout.duration} min • {workout.caloriesBurned} cal</p>
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(workout.date).toLocaleDateString()}
                </span>
              </div>
            ))}
            {workouts.length === 0 && (
              <p className="text-center text-gray-400 py-8">No workouts yet. Start logging!</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="mb-4">Active Goals</h3>
          <div className="space-y-3">
            {goals.filter(g => !g.completed).slice(0, 5).map((goal, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium">{goal.title}</p>
                  <span className="text-xs text-gray-500">{goal.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                    style={{ width: `${Math.min(goal.progress, 100)}%` }}
                  />
                </div>
              </div>
            ))}
            {goals.filter(g => !g.completed).length === 0 && (
              <p className="text-center text-gray-400 py-8">No active goals. Set some targets!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
