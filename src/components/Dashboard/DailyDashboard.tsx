import React, { useState } from 'react';
import {
  Flame,
  UtensilsCrossed,
  Activity,
  Droplets,
  Zap,
  TrendingUp,
  Plus,
  Dumbbell,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { UserProfile, DailyLog, CalculatedMetrics, FoodLogEntry, ActivityLogEntry } from '../../types';
import { CircularProgress } from './CircularProgress';
import { SensorSyncCard } from './SensorSyncCard';

interface DailyDashboardProps {
  userProfile: UserProfile;
  metrics: CalculatedMetrics;
  todayLog: DailyLog;
  onUpdateWater: (amountMl: number) => void;
  onUpdateSteps: (steps: number, calories: number) => void;
  onNavigateTab: (tab: 'activity' | 'exercises' | 'nutrition' | 'forecast') => void;
}

export const DailyDashboard: React.FC<DailyDashboardProps> = ({
  userProfile,
  metrics,
  todayLog,
  onUpdateWater,
  onUpdateSteps,
  onNavigateTab,
}) => {
  // Total consumed calories today
  const totalConsumed = todayLog.foodLogs.reduce((acc, f) => acc + f.calories, 0);
  const totalProtein = todayLog.foodLogs.reduce((acc, f) => acc + f.protein, 0);
  const totalCarbs = todayLog.foodLogs.reduce((acc, f) => acc + f.carbs, 0);
  const totalFat = todayLog.foodLogs.reduce((acc, f) => acc + f.fat, 0);

  // Total active MET burn today (Exercise logs + step burn)
  const exerciseBurn = todayLog.activityLogs.reduce((acc, a) => acc + a.caloriesBurned, 0);
  const totalActiveBurn = exerciseBurn + todayLog.stepsCaloriesBurned;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Welcome & Goal Banner */}
      <div className="bg-[#0f172a] border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-lime-400" />
              NutriSnap Daily Performance Hub
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Welcome Back, <span className="text-emerald-400">{userProfile.name}</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 max-w-xl leading-relaxed">
              Target Intake: <span className="text-white font-bold">{metrics.targetCalories} kcal</span> (TDEE {metrics.tdee} kcal via Mifflin-St Jeor).
              Stay consistent to reach your goal.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigateTab('nutrition')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-extrabold transition-all shadow-lg shadow-emerald-500/20"
            >
              <Plus className="w-4 h-4" />
              Log Meal
            </button>
            <button
              onClick={() => onNavigateTab('activity')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#182234] hover:bg-gray-800 border border-gray-700 text-white text-xs font-bold transition-all"
            >
              <Activity className="w-4 h-4 text-emerald-400" />
              Log MET Activity
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Calorie Ring & Sensors + Macros */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Col: Calorie Circular Tracker */}
        <div className="lg:col-span-5 bg-[#0f172a] border border-gray-800 rounded-3xl p-6 shadow-xl flex flex-col items-center justify-center">
          <div className="w-full flex items-center justify-between mb-4 border-b border-gray-800 pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-emerald-400" />
              Daily Calorie Tracker
            </h3>
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
              Live Intake
            </span>
          </div>

          <CircularProgress
            currentCalories={totalConsumed}
            targetCalories={metrics.targetCalories}
            burnedCalories={totalActiveBurn}
          />
        </div>

        {/* Right Col: Macro Progress Bars & Health Sensors */}
        <div className="lg:col-span-7 space-y-6">
          {/* Macro Breakdown Cards */}
          <div className="bg-[#0f172a] border border-gray-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <UtensilsCrossed className="w-4 h-4 text-emerald-400" />
              Macronutrient Target Split
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Protein */}
              <div className="bg-[#182234] p-4 rounded-2xl border border-gray-800 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-gray-300">Protein</span>
                  <span className="font-mono text-emerald-400 font-bold">
                    {totalProtein}g / {metrics.proteinGrams}g
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (totalProtein / metrics.proteinGrams) * 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-gray-500 block">Muscle Preservation</span>
              </div>

              {/* Carbohydrates */}
              <div className="bg-[#182234] p-4 rounded-2xl border border-gray-800 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-gray-300">Carbs</span>
                  <span className="font-mono text-lime-400 font-bold">
                    {totalCarbs}g / {metrics.carbsGrams}g
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-lime-400 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (totalCarbs / metrics.carbsGrams) * 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-gray-500 block">Workout Energy</span>
              </div>

              {/* Healthy Fats */}
              <div className="bg-[#182234] p-4 rounded-2xl border border-gray-800 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-gray-300">Fat</span>
                  <span className="font-mono text-amber-400 font-bold">
                    {totalFat}g / {metrics.fatGrams}g
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (totalFat / metrics.fatGrams) * 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-gray-500 block">Hormonal Balance</span>
              </div>
            </div>
          </div>

          {/* Sensor Sync Card */}
          <SensorSyncCard
            stepsCount={todayLog.stepsCount}
            weightKg={userProfile.weightKg}
            onUpdateSteps={onUpdateSteps}
          />
        </div>
      </div>

      {/* Water Tracker & Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Water Tracker */}
        <div className="bg-[#0f172a] border border-gray-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Droplets className="w-4 h-4 text-cyan-400" />
              Hydration Tracker
            </h3>
            <span className="text-xs font-mono text-cyan-400 font-bold">
              {todayLog.waterIntakeMl} / {userProfile.waterGoalMl} mL
            </span>
          </div>

          <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-400 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (todayLog.waterIntakeMl / userProfile.waterGoalMl) * 100)}%` }}
            />
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              onClick={() => onUpdateWater(todayLog.waterIntakeMl + 250)}
              className="flex-1 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-bold transition-colors"
            >
              +250 mL
            </button>
            <button
              onClick={() => onUpdateWater(todayLog.waterIntakeMl + 500)}
              className="flex-1 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-bold transition-colors"
            >
              +500 mL
            </button>
            <button
              onClick={() => onUpdateWater(0)}
              className="px-3 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-400 text-xs"
              title="Reset Water"
            >
              Reset
            </button>
          </div>
        </div>

        {/* 30-Day Forecast Teaser Card */}
        <div
          onClick={() => onNavigateTab('forecast')}
          className="bg-[#0f172a] border border-gray-800 hover:border-emerald-500/40 rounded-3xl p-6 shadow-xl cursor-pointer group transition-all space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">30-Day Weight & Burn Forecast</h3>
            <p className="text-xs text-gray-400 mt-1">
              Project your fat loss trajectory & cumulative calorie burn 30 days into the future.
            </p>
          </div>

          <span className="inline-block text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
            View Forecast Graph →
          </span>
        </div>

        {/* Exercise Library Quick Access */}
        <div
          onClick={() => onNavigateTab('exercises')}
          className="bg-[#0f172a] border border-gray-800 hover:border-emerald-500/40 rounded-3xl p-6 shadow-xl cursor-pointer group transition-all space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
              <Dumbbell className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">Exercise Library & Fat Burning Tips</h3>
            <p className="text-xs text-gray-400 mt-1">
              Browse strength & cardio workouts with step-by-step guidance and MET ratings.
            </p>
          </div>

          <span className="inline-block text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
            Explore Exercises →
          </span>
        </div>
      </div>
    </div>
  );
};
