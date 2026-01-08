import { useState } from 'react';
import { User, Save, Activity, TrendingDown, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';

interface ProfileV2Props {
  profile: any;
  setProfile: (profile: any) => void;
}

export function ProfileV2({ profile, setProfile }: ProfileV2Props) {
  const [formData, setFormData] = useState(profile);
  const [bmi, setBmi] = useState<number>(0);
  const [bmiCategory, setBmiCategory] = useState('');

  const calculateBMI = () => {
    const heightInMeters = formData.height / 100;
    const calculatedBmi = formData.weight / (heightInMeters * heightInMeters);
    setBmi(calculatedBmi);
    
    if (calculatedBmi < 18.5) setBmiCategory('Underweight');
    else if (calculatedBmi < 25) setBmiCategory('Normal Weight');
    else if (calculatedBmi < 30) setBmiCategory('Overweight');
    else setBmiCategory('Obese');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(formData);
    calculateBMI();
    toast.success('Profile updated successfully!');
  };

  const getBmiColor = () => {
    if (bmi < 18.5) return 'text-blue-600 dark:text-blue-400';
    if (bmi < 25) return 'text-green-600 dark:text-green-400';
    if (bmi < 30) return 'text-orange-600 dark:text-orange-400';
    return 'text-red-600 dark:text-red-400';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold dark:text-white mb-2">Profile</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage your personal information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Form */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold dark:text-white mb-6 flex items-center gap-2">
            <User className="w-5 h-5 text-amber-600" />
            Personal Information
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">Age</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">Height (cm)</label>
                <input
                  type="number"
                  value={formData.height}
                  onChange={(e) => setFormData({ ...formData, height: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">Current Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">Target Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.targetWeight}
                  onChange={(e) => setFormData({ ...formData, targetWeight: parseFloat(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">Activity Level</label>
                <select
                  value={formData.activityLevel}
                  onChange={(e) => setFormData({ ...formData, activityLevel: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="sedentary">Sedentary</option>
                  <option value="light">Lightly Active</option>
                  <option value="moderate">Moderately Active</option>
                  <option value="very">Very Active</option>
                  <option value="extra">Extra Active</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">Weekly Goal (workouts)</label>
                <input
                  type="number"
                  value={formData.weeklyGoal}
                  onChange={(e) => setFormData({ ...formData, weeklyGoal: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all"
            >
              <Save className="w-5 h-5" />
              Save Profile
            </button>
          </form>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-4">
          {/* BMI Calculator */}
          <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5" />
              BMI Calculator
            </h3>
            <div className="text-center">
              {bmi > 0 ? (
                <>
                  <p className="text-5xl font-bold mb-2">{bmi.toFixed(1)}</p>
                  <p className="text-amber-100 mb-4">{bmiCategory}</p>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                    <p className="text-sm text-amber-100">Based on your height and weight</p>
                  </div>
                </>
              ) : (
                <div className="py-8">
                  <p className="text-amber-100">Update your profile to calculate BMI</p>
                </div>
              )}
            </div>
          </div>

          {/* Weight Goal */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold dark:text-white mb-4 flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-blue-600" />
              Weight Goal
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Current</span>
                <span className="font-medium dark:text-white">{formData.weight} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Target</span>
                <span className="font-medium dark:text-white">{formData.targetWeight} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">To Go</span>
                <span className="font-medium text-amber-600 dark:text-amber-400">
                  {Math.abs(formData.weight - formData.targetWeight).toFixed(1)} kg
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-amber-400 to-orange-500 h-3 rounded-full transition-all"
                  style={{ 
                    width: `${Math.min((formData.weight / formData.targetWeight) * 100, 100)}%` 
                  }}
                />
              </div>
            </div>
          </div>

          {/* Activity Level */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold dark:text-white mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-600" />
              Activity Target
            </h3>
            <div className="text-center">
              <p className="text-4xl font-bold dark:text-white mb-2">{formData.weeklyGoal}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Workouts per week</p>
              <div className="mt-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                <p className="text-xs text-purple-600 dark:text-purple-400 capitalize">
                  {formData.activityLevel} Activity Level
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
