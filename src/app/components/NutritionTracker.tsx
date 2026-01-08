import { useState } from 'react';
import { Plus, Apple, Utensils, Coffee, Moon } from 'lucide-react';
import { motion } from 'motion/react';

interface NutritionTrackerProps {
  onAddMeal: (meal: any) => void;
  meals: any[];
}

const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

export function NutritionTracker({ onAddMeal, meals }: NutritionTrackerProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    mealType: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: '',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.mealType && formData.calories) {
      onAddMeal({
        ...formData,
        calories: parseInt(formData.calories),
        protein: parseInt(formData.protein) || 0,
        carbs: parseInt(formData.carbs) || 0,
        fats: parseInt(formData.fats) || 0,
        id: Date.now()
      });
      setFormData({
        name: '',
        mealType: '',
        calories: '',
        protein: '',
        carbs: '',
        fats: '',
        date: new Date().toISOString().split('T')[0]
      });
      setIsFormOpen(false);
    }
  };

  const todaysMeals = meals.filter(m => m.date === new Date().toISOString().split('T')[0]);
  const totalCalories = todaysMeals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = todaysMeals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = todaysMeals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFats = todaysMeals.reduce((sum, m) => sum + m.fats, 0);

  const getMealIcon = (type: string) => {
    switch(type) {
      case 'Breakfast': return Coffee;
      case 'Lunch': return Utensils;
      case 'Dinner': return Moon;
      default: return Apple;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl mb-2">Nutrition Tracker</h2>
          <p className="text-gray-500">Monitor your daily intake</p>
        </div>
        <button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-orange-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          Add Meal
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Calories</p>
          <p className="text-2xl">{totalCalories}</p>
          <p className="text-xs text-gray-400">kcal today</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Protein</p>
          <p className="text-2xl">{totalProtein}g</p>
          <p className="text-xs text-gray-400">today</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Carbs</p>
          <p className="text-2xl">{totalCarbs}g</p>
          <p className="text-xs text-gray-400">today</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Fats</p>
          <p className="text-2xl">{totalFats}g</p>
          <p className="text-xs text-gray-400">today</p>
        </div>
      </div>

      {isFormOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <h3 className="mb-4">New Meal</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Meal Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Chicken Salad"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Meal Type</label>
                <select
                  value={formData.mealType}
                  onChange={(e) => setFormData({ ...formData, mealType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                >
                  <option value="">Select type</option>
                  {mealTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Calories (kcal)</label>
                <input
                  type="number"
                  value={formData.calories}
                  onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                  placeholder="450"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Protein (g)</label>
                <input
                  type="number"
                  value={formData.protein}
                  onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
                  placeholder="25"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Carbs (g)</label>
                <input
                  type="number"
                  value={formData.carbs}
                  onChange={(e) => setFormData({ ...formData, carbs: e.target.value })}
                  placeholder="30"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Fats (g)</label>
                <input
                  type="number"
                  value={formData.fats}
                  onChange={(e) => setFormData({ ...formData, fats: e.target.value })}
                  placeholder="15"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-green-600 to-orange-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all"
              >
                Save Meal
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
        <h3 className="mb-4">Today's Meals</h3>
        <div className="space-y-3">
          {todaysMeals.map((meal) => {
            const Icon = getMealIcon(meal.mealType);
            return (
              <motion.div
                key={meal.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-50 rounded-lg">
                      <Icon className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">{meal.name}</p>
                      <p className="text-xs text-gray-400">{meal.mealType}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{meal.calories} kcal</p>
                    <p className="text-xs text-gray-400">
                      P: {meal.protein}g • C: {meal.carbs}g • F: {meal.fats}g
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
          {todaysMeals.length === 0 && (
            <div className="text-center py-12">
              <Apple className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400">No meals logged today</p>
              <p className="text-sm text-gray-300">Track your nutrition to stay on target</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
