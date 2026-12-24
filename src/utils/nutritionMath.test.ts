import test from 'node:test';
import assert from 'node:assert/strict';
import {
  aggregateHorizonMetrics,
  calculateBMR,
  calculateDietPlan,
  calculateTDEE,
  estimateWorkoutCalories,
  shiftDateStr,
  validateMealInput,
  validateWeightInput,
} from './nutritionMath';
import type { MealLog, UserProfile, WeightLog, WorkoutLog } from '../types/nutrition';

test('calculateBMR and calculateTDEE compute Mifflin-St Jeor accurately', () => {
  const bmrMale = calculateBMR(75, 175, 28, 'male');
  // 10*75 + 6.25*175 - 5*28 + 5 = 750 + 1093.75 - 140 + 5 = 1708.75 -> 1709
  assert.equal(bmrMale, 1709);

  const tdee = calculateTDEE(75, 175, 28, 'male', 'moderate');
  assert.equal(tdee, Math.round(1709 * 1.55));
});

test('calculateDietPlan respects minimum safe calorie floor and target direction', () => {
  const plan = calculateDietPlan({
    currentWeightKg: 74,
    targetWeightKg: 66,
    heightCm: 170,
    age: 29,
    gender: 'male',
    activityLevel: 'moderate',
    dietProgramId: 'high_protein',
  });

  assert.ok(plan.dailyCalorieTarget < plan.tdee, 'Cutting plan should be below TDEE');
  assert.ok(plan.dailyCalorieTarget >= 1400, 'Should stay above safe calorie floor');
  assert.ok(plan.proteinTargetG > 120, 'High protein target should allocate significant protein');
  assert.ok(plan.estimatedWeeksToGoal > 0);
});

test('estimateWorkoutCalories scales with intensity and duration', () => {
  const lowJog = estimateWorkoutCalories('jogging', 30, 'low', 70);
  const highJog = estimateWorkoutCalories('jogging', 30, 'high', 70);
  assert.ok(highJog > lowJog);
  assert.ok(lowJog > 100 && highJog < 600);
});

test('aggregateHorizonMetrics produces consistent 1D, 1W, 1M, and 1Y summaries', () => {
  const today = '2026-12-10';
  const profile: UserProfile = {
    uid: 'demo',
    displayName: 'Rafi',
    currentWeightKg: 72.4,
    targetWeightKg: 66.0,
    startWeightKg: 76.0,
    heightCm: 173,
    age: 27,
    gender: 'male',
    activityLevel: 'moderate',
    dietProgramId: 'balanced_cut',
    dailyCalorieTarget: 2000,
    proteinTargetG: 150,
    carbsTargetG: 200,
    fatTargetG: 67,
    waterTargetMl: 2500,
  };

  const meals: MealLog[] = [
    {
      id: 'm1',
      date: today,
      mealType: 'breakfast',
      name: 'Oatmeal Berry',
      portion: '1 mangkuk',
      calories: 420,
      proteinG: 22,
      carbsG: 56,
      fatG: 11,
      fiberG: 8,
      source: 'seed',
    },
    {
      id: 'm2',
      date: shiftDateStr(today, -3),
      mealType: 'lunch',
      name: 'Ayam Panggang',
      portion: '1 porsi',
      calories: 580,
      proteinG: 48,
      carbsG: 45,
      fatG: 18,
      fiberG: 6,
      source: 'seed',
    },
  ];

  const workouts: WorkoutLog[] = [
    {
      id: 'w1',
      date: today,
      type: 'jogging',
      title: 'Jogging Pagi',
      durationMin: 35,
      caloriesBurned: 340,
      intensity: 'moderate',
      notes: '',
    },
  ];

  const weightLogs: WeightLog[] = [
    { id: 'wl1', date: shiftDateStr(today, -30), weightKg: 75.0, note: '' },
    { id: 'wl2', date: today, weightKg: 72.4, note: '' },
  ];

  const dayAgg = aggregateHorizonMetrics({ horizon: 'day', todayStr: today, profile, meals, workouts, weightLogs });
  assert.equal(dayAgg.totalCaloriesIn, 420);
  assert.equal(dayAgg.totalCaloriesBurned, 340);
  assert.equal(dayAgg.series.length, 4);

  const weekAgg = aggregateHorizonMetrics({ horizon: 'week', todayStr: today, profile, meals, workouts, weightLogs });
  assert.equal(weekAgg.series.length, 7);
  assert.equal(weekAgg.totalCaloriesIn, 1000);

  const monthAgg = aggregateHorizonMetrics({ horizon: 'month', todayStr: today, profile, meals, workouts, weightLogs });
  assert.equal(monthAgg.series.length, 6);
  assert.equal(monthAgg.weightDeltaKg, -2.6);

  const yearAgg = aggregateHorizonMetrics({ horizon: 'year', todayStr: today, profile, meals, workouts, weightLogs });
  assert.equal(yearAgg.series.length, 12);
});

test('input validators enforce bounds and reject invalid entries', () => {
  assert.equal(validateMealInput({ name: '', portion: '1 porsi', calories: 300, proteinG: 20, carbsG: 30, fatG: 10, fiberG: 4 }).ok, false);
  assert.equal(validateMealInput({ name: 'Nasi Goreng', portion: '1 piring', calories: 550, proteinG: 24, carbsG: 68, fatG: 18, fiberG: 3 }).ok, true);
  assert.equal(validateWeightInput(10).ok, false);
  assert.equal(validateWeightInput(68.5).ok, true);
});
