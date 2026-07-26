import React, { useState } from 'react';
import { Activity, Plus, Trash2, Zap, Info, Calculator, Flame } from 'lucide-react';
import { ActivityLogEntry } from '../../types';
import { EXERCISE_LIBRARY } from '../../data/exercises';
import { calculateMetCaloriesBurned } from '../../utils/calculations';

interface ActivityCounterProps {
  activityLogs: ActivityLogEntry[];
  weightKg: number;
  onAddActivity: (entry: ActivityLogEntry) => void;
  onDeleteActivity: (id: string) => void;
}

export const ActivityCounter: React.FC<ActivityCounterProps> = ({
  activityLogs,
  weightKg,
  onAddActivity,
  onDeleteActivity,
}) => {
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>(EXERCISE_LIBRARY[0].id);
  const [customTitle, setCustomTitle] = useState('');
  const [metInput, setMetInput] = useState<number>(EXERCISE_LIBRARY[0].met);
  const [durationMinutes, setDurationMinutes] = useState<number>(30);
  const [category, setCategory] = useState<'strength' | 'cardio' | 'hiit' | 'other'>('hiit');

  // Find exercise details if selected
  const matchedExercise = EXERCISE_LIBRARY.find((e) => e.id === selectedExerciseId);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const exId = e.target.value;
    setSelectedExerciseId(exId);
    if (exId === 'custom') {
      setMetInput(6.0);
      setCustomTitle('Custom MET Exercise');
    } else {
      const found = EXERCISE_LIBRARY.find((ex) => ex.id === exId);
      if (found) {
        setMetInput(found.met);
        setCustomTitle(found.title);
        setCategory(found.category === 'mobility' || found.category === 'core' ? 'strength' : found.category);
      }
    }
  };

  const calculatedBurn = calculateMetCaloriesBurned(metInput, weightKg, durationMinutes);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const titleToUse = selectedExerciseId === 'custom' ? (customTitle || 'Custom MET Workout') : (matchedExercise?.title || 'Workout');
    
    const newEntry: ActivityLogEntry = {
      id: `act_${Date.now()}`,
      exerciseId: selectedExerciseId !== 'custom' ? selectedExerciseId : undefined,
      title: titleToUse,
      category,
      met: metInput,
      durationMinutes,
      caloriesBurned: calculatedBurn,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      source: 'manual',
    };

    onAddActivity(newEntry);
  };

  const totalMetCaloriesToday = activityLogs.reduce((acc, curr) => acc + curr.caloriesBurned, 0);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#0f172a] border border-gray-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Calculator className="w-3.5 h-3.5" />
              Metabolic Equivalent Calculator
            </div>
            <h2 className="text-2xl font-extrabold text-white">MET Activity & Energy Counter</h2>
            <p className="text-xs text-gray-400 max-w-xl">
              Scientific formula: <span className="text-emerald-400 font-mono font-bold">Calories = MET × Weight(kg) × Duration(hours)</span>
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#182234] border border-emerald-500/20 text-right">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Today Active Burn</span>
            <span className="text-3xl font-extrabold text-emerald-400 font-mono">
              +{totalMetCaloriesToday.toLocaleString()}
            </span>
            <span className="text-xs text-gray-400"> kcal</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Logger Form */}
        <div className="bg-[#0f172a] border border-gray-800 rounded-2xl p-6 shadow-xl space-y-5 lg:col-span-1">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Plus className="w-4 h-4 text-emerald-400" />
            Log MET Activity
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Select Exercise Preset */}
            <div>
              <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Select Exercise Preset</label>
              <select
                value={selectedExerciseId}
                onChange={handleSelectChange}
                className="w-full px-3.5 py-2.5 bg-[#182234] border border-gray-800 rounded-xl text-xs font-medium text-white focus:outline-none focus:border-emerald-500"
              >
                {EXERCISE_LIBRARY.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {ex.title} (MET: {ex.met})
                  </option>
                ))}
                <option value="custom">-- Custom Exercise & Custom MET --</option>
              </select>
            </div>

            {/* Custom Title if custom */}
            {selectedExerciseId === 'custom' && (
              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Exercise Title</label>
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="e.g. Uphill Mountain Biking"
                  className="w-full px-3.5 py-2.5 bg-[#182234] border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            )}

            {/* MET Input & Duration */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">MET Score</label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="20"
                  value={metInput}
                  onChange={(e) => setMetInput(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-[#182234] border border-gray-800 rounded-xl text-xs font-mono font-bold text-emerald-400 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Duration (Min)</label>
                <input
                  type="number"
                  min="1"
                  max="300"
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-[#182234] border border-gray-800 rounded-xl text-xs font-mono font-bold text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Formula Math Breakdown Box */}
            <div className="p-3.5 rounded-xl bg-[#111927] border border-emerald-500/20 text-xs space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Formula Calculation</span>
              <div className="font-mono text-emerald-400 text-xs">
                {metInput} MET × {weightKg} kg × ({durationMinutes}/60 hrs) =
                <span className="font-extrabold text-white text-sm ml-1">{calculatedBurn} kcal</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs transition-all shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2"
            >
              <Flame className="w-4 h-4 fill-black" />
              Log Exercise to Today
            </button>
          </form>
        </div>

        {/* Today's Logged Activities List */}
        <div className="bg-[#0f172a] border border-gray-800 rounded-2xl p-6 shadow-xl lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              Logged Workouts ({activityLogs.length})
            </h3>
            <span className="text-xs text-gray-400 font-mono">Bodyweight: {weightKg} kg</span>
          </div>

          {activityLogs.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-gray-800 rounded-2xl p-6">
              <Zap className="w-10 h-10 text-gray-600 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-300">No MET activities logged today yet.</p>
              <p className="text-xs text-gray-500 mt-1">Select an exercise preset above or use the MET counter.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activityLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-4 rounded-xl bg-[#182234] border border-gray-800 flex items-center justify-between hover:border-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold text-xs">
                      {log.met} MET
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{log.title}</h4>
                      <p className="text-[11px] text-gray-400 flex items-center gap-2 mt-0.5">
                        <span>{log.durationMinutes} mins</span>
                        <span>•</span>
                        <span className="capitalize">{log.category}</span>
                        <span>•</span>
                        <span>{log.time}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-sm font-extrabold text-lime-400 font-mono">+{log.caloriesBurned}</span>
                      <span className="text-[10px] text-gray-400 block">kcal burned</span>
                    </div>

                    <button
                      onClick={() => onDeleteActivity(log.id)}
                      className="p-2 text-gray-500 hover:text-red-400 rounded-lg hover:bg-gray-800 transition-colors"
                      title="Delete activity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
