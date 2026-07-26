import React from 'react';
import {
  Flame,
  LayoutDashboard,
  Dumbbell,
  UtensilsCrossed,
  LineChart,
  User,
  Sparkles,
  Github,
  Activity,
  LogOut,
} from 'lucide-react';
import { AuthUser, UserProfile } from '../types';

interface NavbarProps {
  activeTab: 'dashboard' | 'activity' | 'exercises' | 'nutrition' | 'forecast' | 'profile';
  setActiveTab: (tab: 'dashboard' | 'activity' | 'exercises' | 'nutrition' | 'forecast' | 'profile') => void;
  userProfile: UserProfile;
  authUser: AuthUser | null;
  onOpenAuth: () => void;
  onOpenOnboarding: () => void;
  onOpenAICoach: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  userProfile,
  authUser,
  onOpenAuth,
  onOpenOnboarding,
  onOpenAICoach,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#090d16]/90 backdrop-blur-md border-b border-emerald-500/20 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-lime-400 p-[2px] shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0b1322] rounded-[10px] flex items-center justify-center">
              <Flame className="w-6 h-6 text-emerald-400 fill-emerald-400/20 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-extrabold tracking-tight text-white font-sans">
                Nutri<span className="text-emerald-400">Snap</span>
              </span>
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                PRO
              </span>
            </div>
            <p className="text-[11px] text-gray-400 hidden sm:block">Adult High-Performance Fitness</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-[#111927] p-1.5 rounded-xl border border-gray-800">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'dashboard'
                ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>

          <button
            onClick={() => setActiveTab('activity')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'activity'
                ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
            }`}
          >
            <Activity className="w-4 h-4" />
            MET Activity
          </button>

          <button
            onClick={() => setActiveTab('exercises')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'exercises'
                ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
            }`}
          >
            <Dumbbell className="w-4 h-4" />
            Exercises
          </button>

          <button
            onClick={() => setActiveTab('nutrition')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'nutrition'
                ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
            }`}
          >
            <UtensilsCrossed className="w-4 h-4" />
            Nutrition Guide
          </button>

          <button
            onClick={() => setActiveTab('forecast')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'forecast'
                ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
            }`}
          >
            <LineChart className="w-4 h-4" />
            30-Day Forecast
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* AI Coach Trigger */}
          <button
            onClick={onOpenAICoach}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold transition-all shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-lime-400 animate-spin-slow" />
            <span className="hidden sm:inline">AI Coach</span>
          </button>

          {/* GitHub Sync Status Badge */}
          {userProfile.githubUsername && (
            <div
              onClick={() => setActiveTab('profile')}
              title={`Synced with GitHub: ${userProfile.githubUsername}`}
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gray-900 border border-gray-800 text-gray-300 text-xs cursor-pointer hover:border-gray-700"
            >
              <Github className="w-3.5 h-3.5 text-white" />
              <span className="text-[11px] font-mono">{userProfile.githubUsername}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            </div>
          )}

          {/* User Auth Profile Trigger */}
          {authUser?.isAuthenticated ? (
            <button
              onClick={() => setActiveTab('profile')}
              className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full bg-gray-900 hover:bg-gray-800 border border-gray-800 transition-all text-xs text-white"
            >
              <img
                src={authUser.avatar || userProfile.avatarUrl}
                alt={authUser.name}
                className="w-6 h-6 rounded-full object-cover border border-emerald-400"
              />
              <span className="font-medium hidden sm:inline max-w-[100px] truncate">{userProfile.name}</span>
            </button>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-all shadow-md shadow-emerald-500/20"
            >
              <User className="w-3.5 h-3.5" />
              Sign In
            </button>
          )}

          {/* Recalculate BMR / Onboarding */}
          <button
            onClick={onOpenOnboarding}
            title="Recalculate BMR / Goals"
            className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors text-xs"
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Bar */}
      <div className="md:hidden flex items-center justify-around mt-3 pt-2 border-t border-gray-800 text-[11px] overflow-x-auto">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 px-2 py-1 ${
            activeTab === 'dashboard' ? 'text-emerald-400 font-bold' : 'text-gray-400'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          Dashboard
        </button>
        <button
          onClick={() => setActiveTab('activity')}
          className={`flex flex-col items-center gap-1 px-2 py-1 ${
            activeTab === 'activity' ? 'text-emerald-400 font-bold' : 'text-gray-400'
          }`}
        >
          <Activity className="w-4 h-4" />
          MET
        </button>
        <button
          onClick={() => setActiveTab('exercises')}
          className={`flex flex-col items-center gap-1 px-2 py-1 ${
            activeTab === 'exercises' ? 'text-emerald-400 font-bold' : 'text-gray-400'
          }`}
        >
          <Dumbbell className="w-4 h-4" />
          Exercises
        </button>
        <button
          onClick={() => setActiveTab('nutrition')}
          className={`flex flex-col items-center gap-1 px-2 py-1 ${
            activeTab === 'nutrition' ? 'text-emerald-400 font-bold' : 'text-gray-400'
          }`}
        >
          <UtensilsCrossed className="w-4 h-4" />
          Nutrition
        </button>
        <button
          onClick={() => setActiveTab('forecast')}
          className={`flex flex-col items-center gap-1 px-2 py-1 ${
            activeTab === 'forecast' ? 'text-emerald-400 font-bold' : 'text-gray-400'
          }`}
        >
          <LineChart className="w-4 h-4" />
          Forecast
        </button>
      </div>
    </header>
  );
};
