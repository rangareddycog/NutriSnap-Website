import { FoodItem } from '../types';

export const HEALTHY_FOOD_DATABASE: FoodItem[] = [
  {
    id: 'food-1',
    name: 'Grilled Chicken Breast with Quinoa & Asparagus',
    calories: 420,
    protein: 48,
    carbs: 36,
    fat: 8,
    servingSize: '350g meal',
    category: 'lunch',
    healthScore: 98,
  },
  {
    id: 'food-2',
    name: 'Wild Atlantic Salmon Fillet with Sweet Potato',
    calories: 520,
    protein: 42,
    carbs: 45,
    fat: 18,
    servingSize: '1 plate',
    category: 'dinner',
    healthScore: 96,
  },
  {
    id: 'food-3',
    name: 'Greek Yogurt Protein Bowl (Berries & Almonds)',
    calories: 310,
    protein: 28,
    carbs: 26,
    fat: 9,
    servingSize: '250g bowl',
    category: 'breakfast',
    healthScore: 95,
  },
  {
    id: 'food-4',
    name: 'Whey Protein Shake with Oats & Almond Butter',
    calories: 380,
    protein: 36,
    carbs: 38,
    fat: 10,
    servingSize: '500ml shake',
    category: 'post_workout',
    healthScore: 92,
  },
  {
    id: 'food-5',
    name: 'Avocado Whole Grain Egg Toast (2 Eggs)',
    calories: 390,
    protein: 18,
    carbs: 32,
    fat: 22,
    servingSize: '2 slices',
    category: 'breakfast',
    healthScore: 90,
  },
  {
    id: 'food-6',
    name: 'Lean Ground Turkey Taco Bowl (Brown Rice & Salsa)',
    calories: 480,
    protein: 44,
    carbs: 48,
    fat: 12,
    servingSize: '1 bowl',
    category: 'lunch',
    healthScore: 94,
  },
  {
    id: 'food-7',
    name: 'Egg White Omelet with Spinach & Feta',
    calories: 240,
    protein: 32,
    carbs: 6,
    fat: 9,
    servingSize: '3 egg whites',
    category: 'breakfast',
    healthScore: 97,
  },
  {
    id: 'food-8',
    name: 'Handful of Roasted Walnuts & Dark Chocolate',
    calories: 210,
    protein: 5,
    carbs: 14,
    fat: 16,
    servingSize: '40g snack',
    category: 'snack',
    healthScore: 88,
  }
];

export const NUTRITION_HABITS = [
  {
    title: 'Prioritize High Protein (1.6g-2.2g per kg bodyweight)',
    desc: 'Protein preserves lean muscle tissue during fat-loss deficits and maximizes thermic effect of food (TEF).',
    icon: '🍖'
  },
  {
    title: 'Timed Complex Carbs Around Workouts',
    desc: 'Consume slow-digesting oats, sweet potatoes, or rice 1-2 hours before training to replenish muscle glycogen.',
    icon: '🍠'
  },
  {
    title: 'Hydration Target: 3 to 4 Liters Daily',
    desc: 'Dehydration can drop athletic performance by up to 15% and mimic hunger signals.',
    icon: '💧'
  },
  {
    title: 'Fiber Goal: 30g+ Daily for Gut Microbiome',
    desc: 'Fibrous greens and seeds stabilize blood sugar spikes and enhance satiety between meals.',
    icon: '🥦'
  }
];
