import React, { useState, useEffect } from 'react';
import { Smartphone, Footprints, Heart, RefreshCw, Zap, CheckCircle, ShieldCheck } from 'lucide-react';
import { calculateStepCalories } from '../../utils/calculations';

interface SensorSyncCardProps {
  stepsCount: number;
  weightKg: number;
  onUpdateSteps: (newSteps: number, caloriesBurned: number) => void;
}

export const SensorSyncCard: React.FC<SensorSyncCardProps> = ({
  stepsCount,
  weightKg,
  onUpdateSteps,
}) => {
  const [provider, setProvider] = useState<'google_fit' | 'apple_health'>('google_fit');
  const [isSyncing, setIsSyncing] = useState(false);
  const [isLiveStreaming, setIsLiveStreaming] = useState(true);
  const [heartRate, setHeartRate] = useState(72);

  // Live heart rate and step counter simulation effect
  useEffect(() => {
    if (!isLiveStreaming) return;

    const interval = setInterval(() => {
      // Small random heart rate oscillation 68-84 bpm
      const newHr = 68 + Math.floor(Math.random() * 16);
      setHeartRate(newHr);

      // Simulate subtle step increments if active
      if (Math.random() > 0.4) {
        const addedSteps = Math.floor(Math.random() * 8) + 2;
        const updatedTotal = stepsCount + addedSteps;
        const burn = calculateStepCalories(updatedTotal, weightKg);
        onUpdateSteps(updatedTotal, burn);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isLiveStreaming, stepsCount, weightKg, onUpdateSteps]);

  const handleManualSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      const added = Math.floor(Math.random() * 350) + 150;
      const updatedTotal = stepsCount + added;
      const burn = calculateStepCalories(updatedTotal, weightKg);
      onUpdateSteps(updatedTotal, burn);
      setIsSyncing(false);
    }, 900);
  };

  const currentStepBurn = calculateStepCalories(stepsCount, weightKg);

  return (
    <div className="bg-[#0f172a] border border-gray-800 rounded-2xl p-5 shadow-lg space-y-4 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              Device Health Sensors
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </h3>
            <p className="text-[11px] text-gray-400">Google Fit & Apple Health Live MET Sync</p>
          </div>
        </div>

        {/* Sync Provider Toggle */}
        <div className="flex items-center bg-[#182234] p-1 rounded-xl border border-gray-800 text-[11px] font-bold">
          <button
            onClick={() => setProvider('google_fit')}
            className={`px-2.5 py-1 rounded-lg transition-colors ${
              provider === 'google_fit' ? 'bg-emerald-500 text-black' : 'text-gray-400 hover:text-white'
            }`}
          >
            Google Fit
          </button>
          <button
            onClick={() => setProvider('apple_health')}
            className={`px-2.5 py-1 rounded-lg transition-colors ${
              provider === 'apple_health' ? 'bg-emerald-500 text-black' : 'text-gray-400 hover:text-white'
            }`}
          >
            Apple Health
          </button>
        </div>
      </div>

      {/* Grid Metrics */}
      <div className="grid grid-cols-3 gap-3 pt-1">
        {/* Step Count */}
        <div className="bg-[#182234] p-3 rounded-xl border border-gray-800">
          <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-bold uppercase mb-1">
            <Footprints className="w-3.5 h-3.5" />
            <span>Daily Steps</span>
          </div>
          <p className="text-xl font-extrabold text-white font-mono">{stepsCount.toLocaleString()}</p>
          <p className="text-[10px] text-gray-400 mt-0.5">Goal: 10,000</p>
        </div>

        {/* MET Step Calories */}
        <div className="bg-[#182234] p-3 rounded-xl border border-gray-800">
          <div className="flex items-center gap-1.5 text-lime-400 text-[10px] font-bold uppercase mb-1">
            <Zap className="w-3.5 h-3.5" />
            <span>MET Burn</span>
          </div>
          <p className="text-xl font-extrabold text-lime-400 font-mono">+{currentStepBurn}</p>
          <p className="text-[10px] text-gray-400 mt-0.5">kcal calculated</p>
        </div>

        {/* Live Heart Rate */}
        <div className="bg-[#182234] p-3 rounded-xl border border-gray-800">
          <div className="flex items-center gap-1.5 text-rose-400 text-[10px] font-bold uppercase mb-1">
            <Heart className="w-3.5 h-3.5 animate-bounce" />
            <span>Live HR</span>
          </div>
          <p className="text-xl font-extrabold text-rose-300 font-mono">{heartRate}</p>
          <p className="text-[10px] text-gray-400 mt-0.5">BPM sensor</p>
        </div>
      </div>

      {/* Sync Footer Actions */}
      <div className="flex items-center justify-between text-xs pt-1 border-t border-gray-800/80">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span className="text-[11px] text-gray-400">
            {provider === 'google_fit' ? 'Connected via Google Health Connect API' : 'Connected via Apple HealthKit Framework'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLiveStreaming(!isLiveStreaming)}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${
              isLiveStreaming
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                : 'bg-gray-800 text-gray-400 border-gray-700'
            }`}
          >
            {isLiveStreaming ? 'Sensor Live' : 'Paused'}
          </button>

          <button
            onClick={handleManualSync}
            disabled={isSyncing}
            className="p-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors"
            title="Force sensor pull"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-emerald-400' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
};
