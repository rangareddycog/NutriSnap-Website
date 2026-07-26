import React from 'react';
import { Flame, Zap, Award } from 'lucide-react';

interface CircularProgressProps {
  currentCalories: number;
  targetCalories: number;
  burnedCalories: number;
  size?: number;
  strokeWidth?: number;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  currentCalories,
  targetCalories,
  burnedCalories,
  size = 240,
  strokeWidth = 16,
}) => {
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;

  // Remaining Calories formula: Target - Consumed + Burned (or pure Net)
  const netConsumed = Math.max(0, currentCalories - burnedCalories);
  const percentage = Math.min(100, Math.round((currentCalories / targetCalories) * 100)) || 0;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  const remaining = targetCalories - currentCalories;

  return (
    <div className="relative flex flex-col items-center justify-center p-4">
      {/* SVG Neon Circular Progress */}
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full transform -rotate-90 filter drop-shadow-[0_0_12px_rgba(34,197,94,0.3)]">
          {/* Background Track Ring */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            stroke="#1e293b"
            strokeWidth={strokeWidth}
            fill="transparent"
          />

          {/* Animated Neon Progress Ring */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            stroke="url(#neonGradient)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />

          {/* Gradient Definition */}
          <defs>
            <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#a3e635" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2">
          <div className="p-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-1">
            <Flame className="w-6 h-6 text-emerald-400 animate-pulse" />
          </div>

          <span className="text-3xl font-extrabold text-white font-mono tracking-tight">
            {currentCalories.toLocaleString()}
          </span>

          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            / {targetCalories.toLocaleString()} kcal
          </span>

          <div className="mt-2 px-3 py-1 rounded-full bg-[#182234] border border-emerald-500/30 flex items-center gap-1.5 shadow-inner">
            <Zap className="w-3 h-3 text-lime-400" />
            <span className={`text-[11px] font-bold ${remaining < 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
              {remaining >= 0 ? `${remaining} kcal left` : `${Math.abs(remaining)} kcal over`}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Summary Badges */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-xs mt-4">
        <div className="p-2.5 rounded-xl bg-[#111927] border border-gray-800 text-center">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Completed</span>
          <span className="text-sm font-bold text-emerald-400 font-mono">{percentage}% Goal</span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#111927] border border-gray-800 text-center">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">MET Active Burn</span>
          <span className="text-sm font-bold text-lime-400 font-mono">-{burnedCalories} kcal</span>
        </div>
      </div>
    </div>
  );
};
