import { useState } from 'react';
import { Plus, Play, Check, Trash2, Calendar, Clock, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';

interface WorkoutsV2Props {
  workouts: any[];
  setWorkouts: (workouts: any[]) => void;
}

const workoutTemplates = [
  {
    name: 'Full Body Strength',
    category: 'Strength',
    duration: 45,
    caloriesBurned: 350,
    exercises: [
      { name: 'Squats', sets: 3, reps: 12, weight: 60 },
      { name: 'Bench Press', sets: 3, reps: 10, weight: 50 },
      { name: 'Deadlifts', sets: 3, reps: 8, weight: 80 },
      { name: 'Pull-ups', sets: 3, reps: 8 },
    ]
  },
  {
    name: 'Cardio Blast',
    category: 'Cardio',
    duration: 30,
    caloriesBurned: 400,
    exercises: [
      { name: 'Running', sets: 1, reps: 20 },
      { name: 'Burpees', sets: 3, reps: 15 },
      { name: 'Jump Rope', sets: 3, reps: 100 },
    ]
  },
  {
    name: 'Upper Body',
    category: 'Strength',
    duration: 40,
    caloriesBurned: 300,
    exercises: [
      { name: 'Push-ups', sets: 4, reps: 15 },
      { name: 'Dumbbell Rows', sets: 3, reps: 12, weight: 25 },
      { name: 'Shoulder Press', sets: 3, reps: 10, weight: 20 },
      { name: 'Bicep Curls', sets: 3, reps: 12, weight: 15 },
    ]
  },
  {
    name: 'Core & Abs',
    category: 'Core',
    duration: 25,
    caloriesBurned: 200,
    exercises: [
      { name: 'Plank', sets: 3, reps: 60 },
      { name: 'Russian Twists', sets: 3, reps: 30 },
      { name: 'Leg Raises', sets: 3, reps: 15 },
      { name: 'Mountain Climbers', sets: 3, reps: 20 },
    ]
  },
];

export function WorkoutsV2({ workouts, setWorkouts }: WorkoutsV2Props) {
  const [showTemplates, setShowTemplates] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState<any>(null);

  const handleStartWorkout = (template: any) => {
    const newWorkout = {
      ...template,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      completed: false
    };
    setWorkouts([newWorkout, ...workouts]);
    setSelectedWorkout(newWorkout);
    setShowTemplates(false);
    toast.success('Workout started!');
  };

  const handleCompleteWorkout = (id: number) => {
    setWorkouts(workouts.map(w => 
      w.id === id ? { ...w, completed: true } : w
    ));
    setSelectedWorkout(null);
    toast.success('Workout completed! Great job! 💪');
  };

  const handleDeleteWorkout = (id: number) => {
    setWorkouts(workouts.filter(w => w.id !== id));
    toast.success('Workout deleted');
  };

  const today = new Date().toISOString().split('T')[0];
  const todayWorkouts = workouts.filter(w => w.date === today);
  const completedToday = todayWorkouts.filter(w => w.completed).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold dark:text-white mb-2">Workouts</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {completedToday} of {todayWorkouts.length} completed today
          </p>
        </div>
        <button
          onClick={() => setShowTemplates(!showTemplates)}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>New Workout</span>
        </button>
      </div>

      {/* Templates */}
      {showTemplates && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {workoutTemplates.map((template, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:border-amber-500 dark:hover:border-amber-500 transition-all cursor-pointer group"
              onClick={() => handleStartWorkout(template)}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold dark:text-white mb-1">{template.name}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{template.category}</p>
                </div>
                <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg group-hover:bg-amber-500 transition-colors">
                  <Play className="w-4 h-4 text-amber-600 dark:text-amber-400 group-hover:text-white" />
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Clock className="w-4 h-4" />
                  <span>{template.duration} min</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Flame className="w-4 h-4" />
                  <span>{template.caloriesBurned} cal</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {template.exercises.length} exercises
              </p>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Active Workout */}
      {selectedWorkout && !selectedWorkout.completed && (
        <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-1">{selectedWorkout.name}</h2>
              <p className="text-amber-100">{selectedWorkout.category} • {selectedWorkout.duration} min</p>
            </div>
            <button
              onClick={() => handleCompleteWorkout(selectedWorkout.id)}
              className="flex items-center gap-2 bg-white text-amber-600 px-6 py-3 rounded-xl hover:shadow-lg transition-all font-medium"
            >
              <Check className="w-5 h-5" />
              Complete
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {selectedWorkout.exercises.map((exercise: any, index: number) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="font-medium mb-2">{exercise.name}</p>
                <p className="text-sm text-amber-100">
                  {exercise.sets} sets × {exercise.reps} reps
                  {exercise.weight && ` @ ${exercise.weight}kg`}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Workout History */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="font-semibold dark:text-white mb-4">Workout History</h3>
        <div className="space-y-3">
          {workouts.map((workout) => (
            <motion.div
              key={workout.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`p-4 rounded-xl border-2 transition-all ${
                workout.completed
                  ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800'
                  : 'bg-gray-50 dark:bg-gray-700/50 border-gray-200 dark:border-gray-600'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className={`p-2 rounded-lg ${
                    workout.completed 
                      ? 'bg-amber-100 dark:bg-amber-900/30' 
                      : 'bg-gray-100 dark:bg-gray-600'
                  }`}>
                    {workout.completed ? (
                      <Check className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    ) : (
                      <Play className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold dark:text-white">{workout.name}</h4>
                      {workout.completed && (
                        <span className="px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs rounded-full">
                          Completed
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {workout.category} • {workout.exercises.length} exercises
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {workout.duration} min
                      </span>
                      <span className="flex items-center gap-1">
                        <Flame className="w-4 h-4" />
                        {workout.caloriesBurned} cal
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(workout.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteWorkout(workout.id)}
                  className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </motion.div>
          ))}
          {workouts.length === 0 && (
            <div className="text-center py-12">
              <Play className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400 dark:text-gray-500">No workouts yet</p>
              <p className="text-sm text-gray-300 dark:text-gray-600">Start your first workout above!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
