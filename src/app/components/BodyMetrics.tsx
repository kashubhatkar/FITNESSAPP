import { useState, useEffect } from 'react';
import { Plus, Ruler, Weight, Activity, TrendingDown, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Measurement {
  id: number;
  weight: number;
  height?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  arms?: number;
  legs?: number;
  date: string;
}

interface BodyMetricsProps {
  measurements: Measurement[];
  onAddMeasurement: (measurement: Measurement) => void;
}

export function BodyMetrics({ measurements, onAddMeasurement }: BodyMetricsProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [bmi, setBmi] = useState<number | null>(null);
  const [bmiCategory, setBmiCategory] = useState('');
  const [formData, setFormData] = useState({
    weight: '',
    height: '',
    chest: '',
    waist: '',
    hips: '',
    arms: '',
    legs: '',
    date: new Date().toISOString().split('T')[0]
  });

  const latestMeasurement = measurements[0];

  useEffect(() => {
    if (latestMeasurement && latestMeasurement.height) {
      const heightInMeters = latestMeasurement.height / 100;
      const calculatedBmi = latestMeasurement.weight / (heightInMeters * heightInMeters);
      setBmi(calculatedBmi);

      if (calculatedBmi < 18.5) setBmiCategory('Underweight');
      else if (calculatedBmi < 25) setBmiCategory('Normal');
      else if (calculatedBmi < 30) setBmiCategory('Overweight');
      else setBmiCategory('Obese');
    }
  }, [latestMeasurement]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.weight) {
      onAddMeasurement({
        ...formData,
        weight: parseFloat(formData.weight),
        height: formData.height ? parseFloat(formData.height) : undefined,
        chest: formData.chest ? parseFloat(formData.chest) : undefined,
        waist: formData.waist ? parseFloat(formData.waist) : undefined,
        hips: formData.hips ? parseFloat(formData.hips) : undefined,
        arms: formData.arms ? parseFloat(formData.arms) : undefined,
        legs: formData.legs ? parseFloat(formData.legs) : undefined,
        id: Date.now()
      });
      setFormData({
        weight: '',
        height: '',
        chest: '',
        waist: '',
        hips: '',
        arms: '',
        legs: '',
        date: new Date().toISOString().split('T')[0]
      });
      setIsFormOpen(false);
    }
  };

  const weightChartData = measurements
    .slice(0, 10)
    .reverse()
    .map(m => ({
      date: new Date(m.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      weight: m.weight
    }));

  const weightChange = measurements.length > 1
    ? measurements[0].weight - measurements[1].weight
    : 0;

  const getBmiColor = () => {
    if (!bmi) return 'text-gray-600';
    if (bmi < 18.5) return 'text-blue-600';
    if (bmi < 25) return 'text-green-600';
    if (bmi < 30) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl mb-2">Body Metrics</h2>
          <p className="text-gray-500">Track your measurements and BMI</p>
        </div>
        <button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-cyan-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          Add Measurement
        </button>
      </div>

      {/* BMI Calculator */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 bg-orange-50 rounded-xl">
              <Activity className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">BMI</p>
              {bmi ? (
                <p className={`text-2xl ${getBmiColor()}`}>
                  {bmi.toFixed(1)}
                </p>
              ) : (
                <p className="text-2xl text-gray-400">--</p>
              )}
            </div>
          </div>
          {bmiCategory && (
            <p className="text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
              {bmiCategory}
            </p>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 bg-blue-50 rounded-xl">
              <Weight className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Current Weight</p>
              <p className="text-2xl">
                {latestMeasurement ? `${latestMeasurement.weight} kg` : '--'}
              </p>
            </div>
          </div>
          {weightChange !== 0 && (
            <div className={`flex items-center gap-1 text-sm ${weightChange > 0 ? 'text-red-600' : 'text-green-600'}`}>
              {weightChange > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span>{Math.abs(weightChange).toFixed(1)} kg vs last</span>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 bg-purple-50 rounded-xl">
              <Ruler className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Height</p>
              <p className="text-2xl">
                {latestMeasurement?.height ? `${latestMeasurement.height} cm` : '--'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {isFormOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <h3 className="mb-4">New Measurement</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Weight (kg) *</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                  placeholder="70.5"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Height (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.height}
                  onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                  placeholder="175"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Chest (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.chest}
                  onChange={(e) => setFormData({ ...formData, chest: e.target.value })}
                  placeholder="95"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Waist (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.waist}
                  onChange={(e) => setFormData({ ...formData, waist: e.target.value })}
                  placeholder="80"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Hips (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.hips}
                  onChange={(e) => setFormData({ ...formData, hips: e.target.value })}
                  placeholder="95"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Arms (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.arms}
                  onChange={(e) => setFormData({ ...formData, arms: e.target.value })}
                  placeholder="35"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Legs (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.legs}
                  onChange={(e) => setFormData({ ...formData, legs: e.target.value })}
                  placeholder="55"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-orange-500 to-cyan-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all"
              >
                Save Measurement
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

      {/* Weight Progress Chart */}
      {weightChartData.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="mb-6">Weight Progress</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weightChartData}>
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
                dataKey="weight"
                stroke="#14b8a6"
                strokeWidth={3}
                dot={{ fill: '#14b8a6', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Measurement History */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="mb-4">Measurement History</h3>
        <div className="space-y-3">
          {measurements.map((measurement) => (
            <motion.div
              key={measurement.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-medium">{measurement.weight} kg</p>
                  <p className="text-xs text-gray-400">
                    {new Date(measurement.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2 text-xs text-gray-600">
                {measurement.height && <div>Height: {measurement.height}cm</div>}
                {measurement.chest && <div>Chest: {measurement.chest}cm</div>}
                {measurement.waist && <div>Waist: {measurement.waist}cm</div>}
                {measurement.hips && <div>Hips: {measurement.hips}cm</div>}
                {measurement.arms && <div>Arms: {measurement.arms}cm</div>}
                {measurement.legs && <div>Legs: {measurement.legs}cm</div>}
              </div>
            </motion.div>
          ))}
          {measurements.length === 0 && (
            <div className="text-center py-12">
              <Ruler className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400">No measurements yet</p>
              <p className="text-sm text-gray-300">Start tracking your body metrics</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
