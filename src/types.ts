export type Gender = 'male' | 'female';

export type ActivityLevel =
  | 'sedentary'      // 1.2 - Desk job, little exercise
  | 'lightly_active' // 1.375 - 1-3 days/week workout
  | 'moderately'     // 1.55 - 3-5 days/week workout
  | 'very_active'    // 1.725 - 6-7 days heavy workout
  | 'extra_active';  // 1.9 - Athletic/physical job

export type FitnessGoal =
  | 'fat_loss'        // TDEE - 500
  | 'extreme_loss'    // TDEE - 750
  | 'maintenance'     // TDEE
  | 'muscle_gain';    // TDEE + 300

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: Gender;
  weightKg: number;
  heightCm: number;
  activityLevel: ActivityLevel;
  goal: FitnessGoal;
  targetWeightKg?: number;
  waterGoalMl: number;
  stepsGoal: number;
  githubUsername?: string;
  isSyncedWithGithub?: boolean;
  avatarUrl?: string;
  createdAt: string;
}

export interface CalculatedMetrics {
  bmr: number;            // Basal Metabolic Rate (Mifflin-St Jeor)
  tdee: number;           // Total Daily Energy Expenditure
  targetCalories: number; // TDEE modified by fitness goal
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
}

export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize: string;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'pre_workout' | 'post_workout';
  healthScore?: number;
  isCustom?: boolean;
}

export interface FoodLogEntry {
  id: string;
  foodId?: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  timestamp: string; // ISO string or time string
  date: string; // YYYY-MM-DD
}

export interface ExerciseItem {
  id: string;
  title: string;
  category: 'strength' | 'cardio' | 'hiit' | 'mobility' | 'core';
  met: number; // Metabolic Equivalent of Task value
  muscleGroups: string[];
  equipment: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  instructions: string[];
  fatBurningTip: string;
  videoThumb?: string;
  isFavorite?: boolean;
}

export interface ActivityLogEntry {
  id: string;
  exerciseId?: string;
  title: string;
  category: 'strength' | 'cardio' | 'hiit' | 'steps' | 'other';
  met: number;
  durationMinutes: number;
  caloriesBurned: number;
  date: string; // YYYY-MM-DD
  time: string;
  source?: 'manual' | 'google_fit' | 'apple_health' | 'smartband';
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  waterIntakeMl: number;
  stepsCount: number;
  stepsCaloriesBurned: number;
  foodLogs: FoodLogEntry[];
  activityLogs: ActivityLogEntry[];
  notes?: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  provider: 'google' | 'apple' | 'github' | 'guest';
  avatar?: string;
  isAuthenticated: boolean;
}

export interface ForecastPoint {
  day: number;
  dateLabel: string;
  predictedWeightKg: number;
  cumulativeCaloriesBurned: number;
  cumulativeDeficit: number;
  totalFatLossKg: number;
}
