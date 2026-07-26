import { UserProfile, DailyLog, FoodLogEntry, ActivityLogEntry, AuthUser } from '../types';

const PROFILE_KEY = 'nutrisnap_user_profile';
const DAILY_LOGS_KEY = 'nutrisnap_daily_logs';
const FAVORITES_KEY = 'nutrisnap_exercise_favorites';
const AUTH_KEY = 'nutrisnap_auth_session';

export const DEFAULT_PROFILE: UserProfile = {
  id: 'usr_default_1',
  name: 'Alex Vance',
  email: 'alex.fitness@nutrisnap.app',
  age: 29,
  gender: 'male',
  weightKg: 78,
  heightCm: 180,
  activityLevel: 'moderately',
  goal: 'fat_loss',
  targetWeightKg: 73,
  waterGoalMl: 3200,
  stepsGoal: 10000,
  githubUsername: 'alexvance-fit',
  isSyncedWithGithub: true,
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  createdAt: new Date().toISOString(),
};

export function getTodayDateString(): string {
  const today = new Date();
  return today.toISOString().split('T')[0];
}

export function loadUserProfile(): UserProfile {
  try {
    const data = localStorage.getItem(PROFILE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Failed to load profile from localStorage', e);
  }
  return DEFAULT_PROFILE;
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save profile to localStorage', e);
  }
}

export function loadAuthSession(): AuthUser | null {
  try {
    const data = localStorage.getItem(AUTH_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Failed to load auth session', e);
  }
  return {
    id: DEFAULT_PROFILE.id,
    name: DEFAULT_PROFILE.name,
    email: DEFAULT_PROFILE.email,
    provider: 'google',
    avatar: DEFAULT_PROFILE.avatarUrl,
    isAuthenticated: true,
  };
}

export function saveAuthSession(user: AuthUser | null): void {
  try {
    if (user) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  } catch (e) {
    console.error('Failed to save auth session', e);
  }
}

export function loadDailyLogs(): Record<string, DailyLog> {
  try {
    const data = localStorage.getItem(DAILY_LOGS_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Failed to load daily logs', e);
  }

  // Pre-seed today's log if empty
  const today = getTodayDateString();
  const initialLogs: Record<string, DailyLog> = {
    [today]: {
      date: today,
      waterIntakeMl: 1800,
      stepsCount: 7420,
      stepsCaloriesBurned: 296,
      foodLogs: [
        {
          id: 'f-1',
          name: 'Greek Yogurt Protein Bowl (Berries & Almonds)',
          calories: 310,
          protein: 28,
          carbs: 26,
          fat: 9,
          mealType: 'breakfast',
          timestamp: '08:30 AM',
          date: today,
        },
        {
          id: 'f-2',
          name: 'Grilled Chicken Breast with Quinoa',
          calories: 420,
          protein: 48,
          carbs: 36,
          fat: 8,
          mealType: 'lunch',
          timestamp: '01:15 PM',
          date: today,
        },
      ],
      activityLogs: [
        {
          id: 'a-1',
          title: 'High-Intensity Interval Sprinting (HIIT)',
          category: 'hiit',
          met: 11.5,
          durationMinutes: 25,
          caloriesBurned: 374,
          date: today,
          time: '07:00 AM',
          source: 'manual',
        },
      ],
    },
  };
  return initialLogs;
}

export function saveDailyLogs(logs: Record<string, DailyLog>): void {
  try {
    localStorage.setItem(DAILY_LOGS_KEY, JSON.stringify(logs));
  } catch (e) {
    console.error('Failed to save daily logs', e);
  }
}

export function loadExerciseFavorites(): string[] {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Failed to load exercise favorites', e);
  }
  return ['ex-1', 'ex-3', 'ex-5'];
}

export function saveExerciseFavorites(favorites: string[]): void {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (e) {
    console.error('Failed to save exercise favorites', e);
  }
}

/**
 * Simulates syncing local profile and activity logs to GitHub Gist repository
 */
export async function syncToGitHubRepo(username: string, profile: UserProfile, logs: Record<string, DailyLog>): Promise<{ success: boolean; repoUrl: string }> {
  await new Promise((res) => setTimeout(res, 800)); // Network delay simulation
  const repoName = `nutrisnap-fitness-data-${username}`;
  const repoUrl = `https://github.com/${username}/${repoName}`;
  return {
    success: true,
    repoUrl,
  };
}

/**
 * Export data to JSON file
 */
export function exportUserDataJSON(profile: UserProfile, logs: Record<string, DailyLog>): void {
  const payload = {
    app: 'NutriSnap',
    exportedAt: new Date().toISOString(),
    profile,
    dailyLogs: logs,
  };
  const jsonStr = JSON.stringify(payload, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `NutriSnap_Backup_${profile.name.replace(/\s+/g, '_')}_${getTodayDateString()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
