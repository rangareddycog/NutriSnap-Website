import { ActivityLevel, CalculatedMetrics, FitnessGoal, UserProfile, ForecastPoint } from '../types';

/**
 * Calculates Basal Metabolic Rate (BMR) using Mifflin-St Jeor Equation
 * Male: BMR = 10 * weight(kg) + 6.25 * height(cm) - 5 * age(years) + 5
 * Female: BMR = 10 * weight(kg) + 6.25 * height(cm) - 5 * age(years) - 161
 */
export function calculateBMR(weightKg: number, heightCm: number, age: number, gender: 'male' | 'female'): number {
  if (weightKg <= 0 || heightCm <= 0 || age <= 0) return 1600;
  
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return gender === 'male' ? base + 5 : base - 161;
}

/**
 * Activity Multipliers for Total Daily Energy Expenditure (TDEE)
 */
export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  lightly_active: 1.375,
  moderately: 1.55,
  very_active: 1.725,
  extra_active: 1.9,
};

export const ACTIVITY_LABELS: Record<ActivityLevel, { name: string; desc: string }> = {
  sedentary: { name: 'Sedentary', desc: 'Desk job, little to no regular exercise' },
  lightly_active: { name: 'Lightly Active', desc: 'Light exercise 1-3 days/week' },
  moderately: { name: 'Moderately Active', desc: 'Moderate exercise 3-5 days/week' },
  very_active: { name: 'Very Active', desc: 'Heavy exercise 6-7 days/week' },
  extra_active: { name: 'Extra Active', desc: 'Physical job & hard training / 2x daily' },
};

/**
 * Calculates TDEE from BMR and activity level
 */
export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel] || 1.375;
  return Math.round(bmr * multiplier);
}

/**
 * Goal Adjustment Offsets
 */
export const GOAL_OFFSETS: Record<FitnessGoal, number> = {
  fat_loss: -500,
  extreme_loss: -750,
  maintenance: 0,
  muscle_gain: 300,
};

export const GOAL_LABELS: Record<FitnessGoal, { title: string; desc: string }> = {
  fat_loss: { title: 'Fat Loss', desc: 'Moderate 500 kcal deficit (~0.5 kg / 1 lb loss per week)' },
  extreme_loss: { title: 'Accelerated Fat Loss', desc: 'Aggressive 750 kcal deficit (~0.75 kg loss per week)' },
  maintenance: { title: 'Maintain Weight & Recomp', desc: 'Balance energy intake for lean muscle maintenance' },
  muscle_gain: { title: 'Lean Muscle Gain', desc: '300 kcal surplus to optimize muscle protein synthesis' },
};

/**
 * Calculates complete metrics (BMR, TDEE, Target Calories, Macros)
 */
export function calculateMetrics(profile: Partial<UserProfile>): CalculatedMetrics {
  const weightKg = profile.weightKg || 70;
  const heightCm = profile.heightCm || 175;
  const age = profile.age || 25;
  const gender = profile.gender || 'male';
  const activity = profile.activityLevel || 'moderately';
  const goal = profile.goal || 'fat_loss';

  const bmr = Math.round(calculateBMR(weightKg, heightCm, age, gender));
  const tdee = calculateTDEE(bmr, activity);
  const targetCalories = Math.max(1200, tdee + GOAL_OFFSETS[goal]);

  // Macro splits based on fitness goal
  let proteinPct = 0.30;
  let carbPct = 0.40;
  let fatPct = 0.30;

  if (goal === 'fat_loss' || goal === 'extreme_loss') {
    proteinPct = 0.35; // Higher protein for muscle sparing
    carbPct = 0.35;
    fatPct = 0.30;
  } else if (goal === 'muscle_gain') {
    proteinPct = 0.30;
    carbPct = 0.50; // Higher carbs for workout energy
    fatPct = 0.20;
  }

  const proteinGrams = Math.round((targetCalories * proteinPct) / 4); // 4 kcal/g
  const carbsGrams = Math.round((targetCalories * carbPct) / 4);     // 4 kcal/g
  const fatGrams = Math.round((targetCalories * fatPct) / 9);       // 9 kcal/g

  return {
    bmr,
    tdee,
    targetCalories,
    proteinGrams,
    carbsGrams,
    fatGrams,
  };
}

/**
 * Calorie Burn Calculation based on MET (Metabolic Equivalent of Task)
 * Formula: Calories Burned = MET * Weight (kg) * Duration (hours)
 */
export function calculateMetCaloriesBurned(met: number, weightKg: number, durationMinutes: number): number {
  if (met <= 0 || weightKg <= 0 || durationMinutes <= 0) return 0;
  const durationHours = durationMinutes / 60;
  return Math.round(met * weightKg * durationHours);
}

/**
 * Converts Steps to estimated Calories Burned
 * Average walking MET ≈ 3.5. Average stride ≈ 0.75m. 10,000 steps ≈ 7.5km ≈ 90 min walk.
 */
export function calculateStepCalories(steps: number, weightKg: number): number {
  if (steps <= 0 || weightKg <= 0) return 0;
  // ~0.04 kcal per step for a 70kg adult
  const met = 3.5;
  const estimatedMinutes = (steps / 100); // approx 100 steps/min walking speed
  return calculateMetCaloriesBurned(met, weightKg, estimatedMinutes);
}

/**
 * 30-Day Calorie Burn and Weight Trajectory Forecast Generator
 * Predicts daily weight changes and cumulative energy burn over 30 days
 */
export function generate30DayForecast(
  currentWeightKg: number,
  tdee: number,
  targetIntakeCalories: number,
  avgDailyActiveBurn: number = 350
): ForecastPoint[] {
  const points: ForecastPoint[] = [];
  const TOTAL_ENERGY_EXPENDITURE_PER_DAY = tdee + avgDailyActiveBurn;
  const DAILY_DEFICIT = TOTAL_ENERGY_EXPENDITURE_PER_DAY - targetIntakeCalories;
  
  // 1 kg of body fat contains ~7,700 kcal
  const KCAL_PER_KG_FAT = 7700;

  let cumulativeBurn = 0;
  let cumulativeDeficit = 0;
  let runningWeight = currentWeightKg;

  const startDate = new Date();

  for (let day = 1; day <= 30; day++) {
    cumulativeBurn += TOTAL_ENERGY_EXPENDITURE_PER_DAY;
    cumulativeDeficit += DAILY_DEFICIT;

    const fatLossKg = cumulativeDeficit / KCAL_PER_KG_FAT;
    runningWeight = Math.max(40, currentWeightKg - fatLossKg);

    const dateObj = new Date(startDate);
    dateObj.setDate(startDate.getDate() + day);
    const dateLabel = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    points.push({
      day,
      dateLabel,
      predictedWeightKg: Number(runningWeight.toFixed(2)),
      cumulativeCaloriesBurned: Math.round(cumulativeBurn),
      cumulativeDeficit: Math.round(cumulativeDeficit),
      totalFatLossKg: Number(fatLossKg.toFixed(2)),
    });
  }

  return points;
}
