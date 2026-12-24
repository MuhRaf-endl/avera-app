export type LanguageCode = 'id' | 'en' | 'ms' | 'es' | 'ja';
export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'athlete';
export type DietProgramId = 'balanced_cut' | 'high_protein' | 'low_carb' | 'maintenance' | 'lean_bulk';
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';
export type WorkoutType = 'jogging' | 'walking' | 'cycling' | 'strength' | 'hiit' | 'swimming' | 'yoga';
export type WorkoutIntensity = 'low' | 'moderate' | 'high';
export type ReminderCategory = 'meal' | 'workout' | 'hydration' | 'weighin';
export type Horizon = 'day' | 'week' | 'month' | 'year';

export interface UserProfile {
  uid: string;
  displayName: string;
  email?: string;
  currentWeightKg: number;
  targetWeightKg: number;
  startWeightKg: number;
  heightCm: number;
  age: number;
  gender: Gender;
  activityLevel: ActivityLevel;
  dietProgramId: DietProgramId;
  dailyCalorieTarget: number;
  proteinTargetG: number;
  carbsTargetG: number;
  fatTargetG: number;
  waterTargetMl: number;
  preferredLanguage?: LanguageCode;
}

export interface MealLog {
  id: string;
  date: string; // YYYY-MM-DD
  mealType: MealType;
  name: string;
  portion: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
  source: 'scan' | 'manual' | 'recipe' | 'seed';
}

export interface WorkoutLog {
  id: string;
  date: string; // YYYY-MM-DD
  type: WorkoutType;
  title: string;
  durationMin: number;
  caloriesBurned: number;
  intensity: WorkoutIntensity;
  notes: string;
}

export interface WeightLog {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
  note: string;
}

export interface ReminderItem {
  id: string;
  title: string;
  category: ReminderCategory;
  time: string; // HH:MM
  enabled: boolean;
  aiNote: string;
}

export interface RecipeItem {
  id: string;
  title: string;
  mealType: MealType;
  prepMinutes: number;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
  summary: string;
  ingredients: string[];
  steps: string[];
  imageUrl?: string;
  dietFit: DietProgramId[];
}

export interface DietProgramInfo {
  id: DietProgramId;
  name: string;
  tagline: string;
  calorieOffset: number; // relative to TDEE
  macroSplit: { proteinPct: number; carbsPct: number; fatPct: number };
  recommendedFor: string;
  guidelines: string[];
}

export interface WorkoutProgramInfo {
  id: string;
  type: WorkoutType;
  title: string;
  level: string;
  durationMin: number;
  intensity: WorkoutIntensity;
  goalFocus: string;
  scheduleHint: string;
  steps: string[];
}

export interface ScannedFoodResult {
  name: string;
  portion: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
  healthScore: number;
  ingredientsDetected: string[];
  dietaryTip: string;
}

export interface AICoachReport {
  horizon: Horizon;
  headline: string;
  status: 'on_track' | 'adjust_intake' | 'boost_activity';
  summary: string;
  actionItems: string[];
  suggestedReminder: {
    title: string;
    category: ReminderCategory;
    time: string;
    aiNote: string;
  };
}

export interface AIDailyMenuPlan {
  targetCalories: number;
  goalSummary: string;
  meals: {
    mealType: MealType;
    title: string;
    portion: string;
    calories: number;
    proteinG: number;
    carbsG: number;
    fatG: number;
    whyItFits: string;
  }[];
  generatedRecipe: {
    title: string;
    mealType: MealType;
    prepMinutes: number;
    calories: number;
    proteinG: number;
    carbsG: number;
    fatG: number;
    summary: string;
    ingredients: string[];
    steps: string[];
  };
}

export interface HorizonSeriesPoint {
  label: string;
  dateKey: string;
  caloriesIn: number;
  caloriesBurned: number;
  netCalories: number;
  targetCalories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  weightKg: number | null;
}

export interface HorizonAggregate {
  horizon: Horizon;
  avgCaloriesIn: number;
  totalCaloriesIn: number;
  totalCaloriesBurned: number;
  avgNetCalories: number;
  totalProteinG: number;
  totalCarbsG: number;
  totalFatG: number;
  totalFiberG: number;
  workoutMinutes: number;
  workoutSessions: number;
  adherencePct: number;
  startWeightKg: number;
  endWeightKg: number;
  weightDeltaKg: number;
  series: HorizonSeriesPoint[];
}
