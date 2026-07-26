import React, { useState } from 'react';
import {
  LineChart as LineIcon,
  TrendingDown,
  Flame,
  Zap,
  Sliders,
  Calendar,
  Sparkles,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { UserProfile, CalculatedMetrics } from '../../types';
import { generate30DayForecast } from '../../utils/calculations';

interface CalorieForecastProps {
  userProfile: UserProfile;
  metrics: CalculatedMetrics;
}

export const CalorieForecast: React.FC<CalorieForecastProps> = ({
  userProfile,
  metrics,
}) => {
  // Interactive adjustment parameters
  const [targetIntakeOverride, setTargetIntakeOverride] = useState<number>(metrics.targetCalories);
  const [avgDailyActiveBurn, setAvgDailyActiveBurn] = useState<number>(400);

  const forecastData = generate30DayForecast(
    userProfile.weightKg,
    metrics.tdee,
    targetIntakeOverride,
    avgDailyActiveBurn
  );

  const final30DayPoint = forecastData[forecastData.length - 1];
  const projectedWeightDiff = (final30DayPoint.predictedWeightKg - userProfile.weightKg).toFixed(1);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-[#0f172a] border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-lime-400" />
              Predictive Physiology Engine
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              30-Day Calorie Burn & <span className="text-emerald-400">Weight Trajectory Forecast</span>
            </h1>
            <p className="text-xs text-gray-400 max-w-xl leading-relaxed">
              Based on your TDEE ({metrics.tdee} kcal) and Mifflin-St Jeor math. Tweak active daily burn or intake target to preview your 1-month trajectory.
            </p>
          </div>

          {/* Forecast Summary Badges */}
          <div className="flex items-center gap-3">
            <div className="p-4 rounded-2xl bg-[#182234] border border-emerald-500/20 text-center">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">30-Day Fat Loss</span>
              <span className="text-2xl font-extrabold text-emerald-400 font-mono">
                {final30DayPoint.totalFatLossKg} kg
              </span>
              <span className="text-[10px] text-gray-400 block">
                ({(final30DayPoint.totalFatLossKg * 2.20462).toFixed(1)} lbs)
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#182234] border border-gray-800 text-center">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">30-Day Active Burn</span>
              <span className="text-2xl font-extrabold text-lime-400 font-mono">
                {(final30DayPoint.cumulativeCaloriesBurned / 1000).toFixed(1)}k
              </span>
              <span className="text-[10px] text-gray-400 block">total kcal</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Controls & Chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Parameter Controls */}
        <div className="lg:col-span-4 bg-[#0f172a] border border-gray-800 rounded-3xl p-6 shadow-xl space-y-6">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-emerald-400" />
            Forecast Model Simulator
          </h3>

          {/* Daily Calorie Target Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-300 font-bold">Daily Calorie Intake</span>
              <span className="font-mono text-emerald-400 font-extrabold">{targetIntakeOverride} kcal</span>
            </div>
            <input
              type="range"
              min="1200"
              max="3500"
              step="50"
              value={targetIntakeOverride}
              onChange={(e) => setTargetIntakeOverride(Number(e.target.value))}
              className="w-full accent-emerald-400 bg-gray-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-500">
              <span>Deficit (1200 kcal)</span>
              <span>Maintenance ({metrics.tdee} kcal)</span>
            </div>
          </div>

          {/* Daily Active MET Burn Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-300 font-bold">Daily MET Active Burn</span>
              <span className="font-mono text-lime-400 font-extrabold">{avgDailyActiveBurn} kcal</span>
            </div>
            <input
              type="range"
              min="100"
              max="1200"
              step="50"
              value={avgDailyActiveBurn}
              onChange={(e) => setAvgDailyActiveBurn(Number(e.target.value))}
              className="w-full accent-lime-400 bg-gray-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-500">
              <span>Light (100)</span>
              <span>Intense Athlete (1200)</span>
            </div>
          </div>

          {/* Physiology Math Summary Card */}
          <div className="p-4 rounded-2xl bg-[#182234] border border-gray-800 space-y-2 text-xs">
            <div className="flex justify-between text-gray-400">
              <span>Current Weight:</span>
              <span className="text-white font-mono font-bold">{userProfile.weightKg} kg</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Forecasted Weight (Day 30):</span>
              <span className="text-emerald-400 font-mono font-bold">{final30DayPoint.predictedWeightKg} kg</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Daily Net Deficit:</span>
              <span className="text-lime-400 font-mono font-bold">
                {metrics.tdee + avgDailyActiveBurn - targetIntakeOverride} kcal/day
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-300 leading-relaxed">
            ℹ️ <strong>Standard Energy Density:</strong> 1 kilogram of human body fat stores ~7,700 kcal.
            Maintaining a daily 500 kcal deficit yields ~2.0 kg of fat loss in 30 days.
          </div>
        </div>

        {/* Recharts Area Forecast Chart */}
        <div className="lg:col-span-8 bg-[#0f172a] border border-gray-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <LineIcon className="w-5 h-5 text-emerald-400" />
                30-Day Predicted Weight & Cumulative Deficit
              </h3>
              <p className="text-[11px] text-gray-400">Day 1 to Day 30 Trajectory Curve</p>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
              {projectedWeightDiff} kg net change
            </span>
          </div>

          <div className="h-80 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="burnGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a3e635" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#a3e635" stopOpacity={0.0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="dateLabel" stroke="#64748b" tick={{ fontSize: 10 }} />
                <YAxis yAxisId="left" stroke="#10b981" tick={{ fontSize: 10 }} domain={['dataMin - 1', 'dataMax + 1']} />
                <YAxis yAxisId="right" orientation="right" stroke="#a3e635" tick={{ fontSize: 10 }} />

                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#fff',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />

                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="predictedWeightKg"
                  name="Predicted Weight (kg)"
                  stroke="#10b981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#weightGrad)"
                />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="totalFatLossKg"
                  name="Total Fat Loss (kg)"
                  stroke="#a3e635"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fillOpacity={1}
                  fill="url(#burnGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
