import React, { useState, useEffect } from 'react';
import { UserProfile, DailyLog, FoodLogEntry, ActivityLogEntry, AuthUser, ExerciseItem } from './types';
import {
  loadUserProfile,
  saveUserProfile,
  loadDailyLogs,
  saveDailyLogs,
  loadExerciseFavorites,
  saveExerciseFavorites,
  loadAuthSession,
  saveAuthSession,
  getTodayDateString,
  DEFAULT_PROFILE,
} from './utils/storage';
import { calculateMetrics, calculateMetCaloriesBurned } from './utils/calculations';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { OnboardingModal } from './components/OnboardingModal';
import { DailyDashboard } from './components/Dashboard/DailyDashboard';
import { ActivityCounter } from './components/Dashboard/ActivityCounter';
import { ExerciseLibrary } from './components/ExerciseLibrary/ExerciseLibrary';
import { NutritionGuide } from './components/NutritionGuide/NutritionGuide';
import { CalorieForecast } from './components/Forecasting/CalorieForecast';
import { ProfileSettings } from './components/Profile/ProfileSettings';
import { AICoachModal } from './components/AICoachModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'activity' | 'exercises' | 'nutrition' | 'forecast' | 'profile'>('dashboard');

  // Core App State
  const [userProfile, setUserProfile] = useState<UserProfile>(() => loadUserProfile());
  const [dailyLogs, setDailyLogs] = useState<Record<string, DailyLog>>(() => loadDailyLogs());
  const [favorites, setFavorites] = useState<string[]>(() => loadExerciseFavorites());
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => loadAuthSession());

  // Modal States
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);
  const [isAICoachOpen, setIsAICoachOpen] = useState<boolean>(false);

  // Sync persistence
  useEffect(() => {
    saveUserProfile(userProfile);
  }, [userProfile]);

  useEffect(() => {
    saveDailyLogs(dailyLogs);
  }, [dailyLogs]);

  useEffect(() => {
    saveExerciseFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
    saveAuthSession(authUser);
  }, [authUser]);

  // Derived metrics from Mifflin-St Jeor equation
  const metrics = calculateMetrics(userProfile);
  const today = getTodayDateString();

  // Ensure today log exists
  const todayLog: DailyLog = dailyLogs[today] || {
    date: today,
    waterIntakeMl: 1500,
    stepsCount: 6500,
    stepsCaloriesBurned: 260,
    foodLogs: [],
    activityLogs: [],
  };

  // Handlers
  const handleSaveProfile = (updatedProfile: Partial<UserProfile>) => {
    setUserProfile((prev) => ({
      ...prev,
      ...updatedProfile,
    }));
  };

  const handleUpdateWater = (amountMl: number) => {
    setDailyLogs((prev) => ({
      ...prev,
      [today]: {
        ...todayLog,
        waterIntakeMl: amountMl,
      },
    }));
  };

  const handleUpdateSteps = (steps: number, calories: number) => {
    setDailyLogs((prev) => ({
      ...prev,
      [today]: {
        ...todayLog,
        stepsCount: steps,
        stepsCaloriesBurned: calories,
      },
    }));
  };

  const handleAddFoodLog = (entry: FoodLogEntry) => {
    setDailyLogs((prev) => ({
      ...prev,
      [today]: {
        ...todayLog,
        foodLogs: [entry, ...todayLog.foodLogs],
      },
    }));
  };

  const handleDeleteFoodLog = (id: string) => {
    setDailyLogs((prev) => ({
      ...prev,
      [today]: {
        ...todayLog,
        foodLogs: todayLog.foodLogs.filter((f) => f.id !== id),
      },
    }));
  };

  const handleAddActivityLog = (entry: ActivityLogEntry) => {
    setDailyLogs((prev) => ({
      ...prev,
      [today]: {
        ...todayLog,
        activityLogs: [entry, ...todayLog.activityLogs],
      },
    }));
  };

  const handleDeleteActivityLog = (id: string) => {
    setDailyLogs((prev) => ({
      ...prev,
      [today]: {
        ...todayLog,
        activityLogs: todayLog.activityLogs.filter((a) => a.id !== id),
      },
    }));
  };

  const handleLogExerciseFromLibrary = (exercise: ExerciseItem, durationMinutes: number) => {
    const burn = calculateMetCaloriesBurned(exercise.met, userProfile.weightKg, durationMinutes);
    const newEntry: ActivityLogEntry = {
      id: `act_${Date.now()}`,
      exerciseId: exercise.id,
      title: exercise.title,
      category: exercise.category === 'mobility' || exercise.category === 'core' ? 'strength' : exercise.category,
      met: exercise.met,
      durationMinutes,
      caloriesBurned: burn,
      date: today,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      source: 'manual',
    };
    handleAddActivityLog(newEntry);
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleLogin = (provider: 'google' | 'apple' | 'github', details: Partial<AuthUser>) => {
    const newAuth: AuthUser = {
      id: `usr_${Date.now()}`,
      name: details.name || userProfile.name,
      email: details.email || userProfile.email,
      provider,
      avatar: details.avatar || userProfile.avatarUrl,
      isAuthenticated: true,
    };
    setAuthUser(newAuth);
    if (details.name) {
      setUserProfile((prev) => ({ ...prev, name: details.name || prev.name, email: details.email || prev.email }));
    }
  };

  const handleLogout = () => {
    setAuthUser(null);
  };

  const handleImportData = (importedProfile: UserProfile, importedLogs: Record<string, DailyLog>) => {
    setUserProfile(importedProfile);
    setDailyLogs(importedLogs);
  };

  const handleResetData = () => {
    setUserProfile(DEFAULT_PROFILE);
    setDailyLogs({});
    localStorage.clear();
    alert('All NutriSnap data has been reset to defaults.');
  };

  return (
    <div className="min-h-screen bg-[#070a11] text-gray-100 font-sans antialiased selection:bg-emerald-500 selection:text-black">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userProfile={userProfile}
        authUser={authUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
        onOpenAICoach={() => setIsAICoachOpen(true)}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-8 pb-20">
        {activeTab === 'dashboard' && (
          <DailyDashboard
            userProfile={userProfile}
            metrics={metrics}
            todayLog={todayLog}
            onUpdateWater={handleUpdateWater}
            onUpdateSteps={handleUpdateSteps}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'activity' && (
          <ActivityCounter
            activityLogs={todayLog.activityLogs}
            weightKg={userProfile.weightKg}
            onAddActivity={handleAddActivityLog}
            onDeleteActivity={handleDeleteActivityLog}
          />
        )}

        {activeTab === 'exercises' && (
          <ExerciseLibrary
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onLogExerciseToToday={handleLogExerciseFromLibrary}
          />
        )}

        {activeTab === 'nutrition' && (
          <NutritionGuide
            foodLogs={todayLog.foodLogs}
            onAddFoodLog={handleAddFoodLog}
            onDeleteFoodLog={handleDeleteFoodLog}
          />
        )}

        {activeTab === 'forecast' && (
          <CalorieForecast userProfile={userProfile} metrics={metrics} />
        )}

        {activeTab === 'profile' && (
          <ProfileSettings
            userProfile={userProfile}
            metrics={metrics}
            dailyLogs={dailyLogs}
            onUpdateProfile={handleSaveProfile}
            onImportData={handleImportData}
            onResetData={handleResetData}
          />
        )}
      </main>

      {/* Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        authUser={authUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
        userProfile={userProfile}
      />

      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onSaveProfile={handleSaveProfile}
        currentProfile={userProfile}
      />

      <AICoachModal
        isOpen={isAICoachOpen}
        onClose={() => setIsAICoachOpen(false)}
        userProfile={userProfile}
        metrics={metrics}
      />
    </div>
  );
}
