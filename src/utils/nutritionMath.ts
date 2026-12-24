import type {
  ActivityLevel,
  DietProgramId,
  Gender,
  Horizon,
  HorizonAggregate,
  HorizonSeriesPoint,
  MealLog,
  UserProfile,
  WeightLog,
  WorkoutIntensity,
  WorkoutLog,
  WorkoutType,
} from '../types/nutrition';

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  athlete: 1.9,
};

const DIET_PROGRAM_CONFIG: Record<
  DietProgramId,
  { offset: number; proteinPct: number; carbsPct: number; fatPct: number }
> = {
  balanced_cut: { offset: -450, proteinPct: 30, carbsPct: 40, fatPct: 30 },
  high_protein: { offset: -400, proteinPct: 38, carbsPct: 35, fatPct: 27 },
  low_carb: { offset: -450, proteinPct: 35, carbsPct: 20, fatPct: 45 },
  maintenance: { offset: 0, proteinPct: 28, carbsPct: 44, fatPct: 28 },
  lean_bulk: { offset: 250, proteinPct: 30, carbsPct: 46, fatPct: 24 },
};

const WORKOUT_MET_TABLE: Record<WorkoutType, Record<WorkoutIntensity, number>> = {
  jogging: { low: 6.0, moderate: 8.3, high: 10.5 },
  walking: { low: 2.8, moderate: 3.8, high: 5.0 },
  cycling: { low: 4.5, moderate: 7.5, high: 10.0 },
  strength: { low: 3.5, moderate: 5.0, high: 6.5 },
  hiit: { low: 6.5, moderate: 8.5, high: 11.0 },
  swimming: { low: 5.8, moderate: 7.8, high: 9.8 },
  yoga: { low: 2.3, moderate: 3.2, high: 4.2 },
};

export function getLocalDateStr(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function shiftDateStr(baseDateStr: string, offsetDays: number): string {
  const [y, m, d] = baseDateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + offsetDays);
  return getLocalDateStr(dt);
}

/**
 * Mifflin-St Jeor Basal Metabolic Rate equation.
 */
export function calculateBMR(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: Gender,
): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return Math.round(gender === 'male' ? base + 5 : base - 161);
}

export function calculateTDEE(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: Gender,
  activityLevel: ActivityLevel,
): number {
  const bmr = calculateBMR(weightKg, heightCm, age, gender);
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel]);
}

export interface DietPlanCalculation {
  bmr: number;
  tdee: number;
  dailyCalorieTarget: number;
  proteinTargetG: number;
  carbsTargetG: number;
  fatTargetG: number;
  waterTargetMl: number;
  weeklyRateKg: number;
  estimatedWeeksToGoal: number;
}

export function calculateDietPlan(params: {
  currentWeightKg: number;
  targetWeightKg: number;
  heightCm: number;
  age: number;
  gender: Gender;
  activityLevel: ActivityLevel;
  dietProgramId: DietProgramId;
}): DietPlanCalculation {
  const bmr = calculateBMR(params.currentWeightKg, params.heightCm, params.age, params.gender);
  const tdee = calculateTDEE(
    params.currentWeightKg,
    params.heightCm,
    params.age,
    params.gender,
    params.activityLevel,
  );
  const cfg = DIET_PROGRAM_CONFIG[params.dietProgramId];

  // Adjust offset direction subtly if user's target weight is lower/higher than current
  let offset = cfg.offset;
  const weightDiff = params.targetWeightKg - params.currentWeightKg;
  if (Math.abs(weightDiff) < 0.5 && params.dietProgramId !== 'lean_bulk') {
    offset = 0;
  } else if (weightDiff < -0.5 && offset > 0) {
    offset = -350;
  } else if (weightDiff > 0.5 && offset < 0 && params.dietProgramId === 'maintenance') {
    offset = 200;
  }

  const minSafeCalories = params.gender === 'female' ? 1200 : 1400;
  const dailyCalorieTarget = Math.max(minSafeCalories, Math.min(4800, Math.round(tdee + offset)));

  const proteinTargetG = Math.round((dailyCalorieTarget * (cfg.proteinPct / 100)) / 4);
  const carbsTargetG = Math.round((dailyCalorieTarget * (cfg.carbsPct / 100)) / 4);
  const fatTargetG = Math.round((dailyCalorieTarget * (cfg.fatPct / 100)) / 9);
  const waterTargetMl = Math.max(1800, Math.min(4500, Math.round(params.currentWeightKg * 35)));

  const dailyDelta = dailyCalorieTarget - tdee;
  const weeklyRateKg = Number(((dailyDelta * 7) / 7700).toFixed(2));
  const absDiff = Math.abs(weightDiff);
  const estimatedWeeksToGoal =
    absDiff < 0.2 || Math.abs(weeklyRateKg) < 0.05
      ? 0
      : Math.min(104, Math.max(1, Math.ceil(absDiff / Math.abs(weeklyRateKg))));

  return {
    bmr,
    tdee,
    dailyCalorieTarget,
    proteinTargetG,
    carbsTargetG,
    fatTargetG,
    waterTargetMl,
    weeklyRateKg,
    estimatedWeeksToGoal,
  };
}

export function estimateWorkoutCalories(
  type: WorkoutType,
  durationMin: number,
  intensity: WorkoutIntensity,
  weightKg: number,
): number {
  const met = WORKOUT_MET_TABLE[type][intensity];
  const safeDuration = Math.max(1, Math.min(600, durationMin));
  const safeWeight = Math.max(25, Math.min(350, weightKg));
  // Standard ACSM MET formula: kcal/min = (MET * 3.5 * weightKg) / 200
  return Math.max(1, Math.round(((met * 3.5 * safeWeight) / 200) * safeDuration));
}

export function aggregateHorizonMetrics(params: {
  horizon: Horizon;
  todayStr: string;
  profile: UserProfile;
  meals: MealLog[];
  workouts: WorkoutLog[];
  weightLogs: WeightLog[];
  localeLabels?: {
    today?: string;
    weekdaysShort?: string[];
    monthsShort?: string[];
    mealSlots?: { breakfast: string; lunch: string; snack: string; dinner: string };
  };
}): HorizonAggregate {
  const { horizon, todayStr, profile, meals, workouts, weightLogs, localeLabels } = params;

  const sortedWeights = [...weightLogs].sort((a, b) => a.date.localeCompare(b.date));
  const latestWeight = sortedWeights.length
    ? sortedWeights[sortedWeights.length - 1].weightKg
    : profile.currentWeightKg;

  const findWeightOnOrBefore = (dateStr: string): number | null => {
    let found: number | null = null;
    for (const w of sortedWeights) {
      if (w.date <= dateStr) {
        found = w.weightKg;
      } else {
        break;
      }
    }
    return found;
  };

  let series: HorizonSeriesPoint[] = [];
  let startDateStr = todayStr;

  if (horizon === 'day') {
    startDateStr = todayStr;
    const slotNames = localeLabels?.mealSlots ?? {
      breakfast: 'Sarapan',
      lunch: 'Siang',
      snack: 'Camilan',
      dinner: 'Malam',
    };
    const slots: { key: MealLog['mealType']; label: string }[] = [
      { key: 'breakfast', label: slotNames.breakfast },
      { key: 'lunch', label: slotNames.lunch },
      { key: 'snack', label: slotNames.snack },
      { key: 'dinner', label: slotNames.dinner },
    ];
    const dayMeals = meals.filter((m) => m.date === todayStr);
    const dayWorkouts = workouts.filter((w) => w.date === todayStr);
    const totalBurnToday = dayWorkouts.reduce((acc, w) => acc + w.caloriesBurned, 0);

    series = slots.map((slot, idx) => {
      const slotMeals = dayMeals.filter((m) => m.mealType === slot.key);
      const caloriesIn = Math.round(slotMeals.reduce((acc, m) => acc + m.calories, 0));
      const proteinG = Math.round(slotMeals.reduce((acc, m) => acc + m.proteinG, 0));
      const carbsG = Math.round(slotMeals.reduce((acc, m) => acc + m.carbsG, 0));
      const fatG = Math.round(slotMeals.reduce((acc, m) => acc + m.fatG, 0));
      const burnedShare = idx === 1 ? Math.round(totalBurnToday * 0.4) : idx === 3 ? Math.round(totalBurnToday * 0.6) : 0;
      return {
        label: slot.label,
        dateKey: `${todayStr}#${slot.key}`,
        caloriesIn,
        caloriesBurned: burnedShare,
        netCalories: caloriesIn - burnedShare,
        targetCalories: Math.round(profile.dailyCalorieTarget / 4),
        proteinG,
        carbsG,
        fatG,
        weightKg: idx === 0 ? findWeightOnOrBefore(todayStr) ?? latestWeight : latestWeight,
      };
    });
  } else if (horizon === 'week') {
    startDateStr = shiftDateStr(todayStr, -6);
    const dayNames = localeLabels?.weekdaysShort ?? ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const todayWord = localeLabels?.today ?? 'Hari Ini';
    for (let i = -6; i <= 0; i++) {
      const dStr = shiftDateStr(todayStr, i);
      const [yy, mm, dd] = dStr.split('-').map(Number);
      const dt = new Date(yy, mm - 1, dd);
      const label = i === 0 ? todayWord : `${dayNames[dt.getDay()]} ${dd}`;
      const dMeals = meals.filter((m) => m.date === dStr);
      const dWorkouts = workouts.filter((w) => w.date === dStr);
      const calIn = Math.round(dMeals.reduce((acc, m) => acc + m.calories, 0));
      const calBurn = Math.round(dWorkouts.reduce((acc, w) => acc + w.caloriesBurned, 0));
      series.push({
        label,
        dateKey: dStr,
        caloriesIn: calIn,
        caloriesBurned: calBurn,
        netCalories: calIn - calBurn,
        targetCalories: profile.dailyCalorieTarget,
        proteinG: Math.round(dMeals.reduce((acc, m) => acc + m.proteinG, 0)),
        carbsG: Math.round(dMeals.reduce((acc, m) => acc + m.carbsG, 0)),
        fatG: Math.round(dMeals.reduce((acc, m) => acc + m.fatG, 0)),
        weightKg: findWeightOnOrBefore(dStr),
      });
    }
  } else if (horizon === 'month') {
    startDateStr = shiftDateStr(todayStr, -29);
    // 6 buckets of 5 days each across 30 days for clean readable chart
    for (let b = 0; b < 6; b++) {
      const bStart = shiftDateStr(todayStr, -29 + b * 5);
      const bEnd = shiftDateStr(todayStr, Math.min(0, -29 + b * 5 + 4));
      const bMeals = meals.filter((m) => m.date >= bStart && m.date <= bEnd);
      const bWorkouts = workouts.filter((w) => w.date >= bStart && w.date <= bEnd);
      const activeDays = Math.max(1, new Set(bMeals.map((m) => m.date)).size);
      const avgIn = Math.round(bMeals.reduce((acc, m) => acc + m.calories, 0) / activeDays);
      const avgBurn = Math.round(bWorkouts.reduce((acc, w) => acc + w.caloriesBurned, 0) / 5);
      const label = `${bStart.slice(8, 10)}/${bStart.slice(5, 7)}`;
      series.push({
        label,
        dateKey: `${bStart}..${bEnd}`,
        caloriesIn: avgIn,
        caloriesBurned: avgBurn,
        netCalories: avgIn - avgBurn,
        targetCalories: profile.dailyCalorieTarget,
        proteinG: Math.round(bMeals.reduce((acc, m) => acc + m.proteinG, 0) / activeDays),
        carbsG: Math.round(bMeals.reduce((acc, m) => acc + m.carbsG, 0) / activeDays),
        fatG: Math.round(bMeals.reduce((acc, m) => acc + m.fatG, 0) / activeDays),
        weightKg: findWeightOnOrBefore(bEnd),
      });
    }
  } else {
    // Year horizon: 12 monthly buckets ending at todayStr's month
    const [ty, tm] = todayStr.split('-').map(Number);
    const monthNames = localeLabels?.monthsShort ?? ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const firstMonthDate = new Date(ty, tm - 12, 1);
    startDateStr = getLocalDateStr(firstMonthDate);

    for (let mOffset = 11; mOffset >= 0; mOffset--) {
      const dt = new Date(ty, tm - 1 - mOffset, 1);
      const ymPrefix = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
      const mEnd = `${ymPrefix}-31`;
      const mMeals = meals.filter((m) => m.date.startsWith(ymPrefix));
      const mWorkouts = workouts.filter((w) => w.date.startsWith(ymPrefix));
      const activeDays = Math.max(1, new Set(mMeals.map((m) => m.date)).size);
      const avgIn = mMeals.length ? Math.round(mMeals.reduce((acc, m) => acc + m.calories, 0) / activeDays) : 0;
      const avgBurn = mWorkouts.length ? Math.round(mWorkouts.reduce((acc, w) => acc + w.caloriesBurned, 0) / Math.max(1, new Set(mWorkouts.map((w) => w.date)).size)) : 0;
      series.push({
        label: monthNames[dt.getMonth()],
        dateKey: ymPrefix,
        caloriesIn: avgIn,
        caloriesBurned: avgBurn,
        netCalories: avgIn - avgBurn,
        targetCalories: profile.dailyCalorieTarget,
        proteinG: mMeals.length ? Math.round(mMeals.reduce((acc, m) => acc + m.proteinG, 0) / activeDays) : 0,
        carbsG: mMeals.length ? Math.round(mMeals.reduce((acc, m) => acc + m.carbsG, 0) / activeDays) : 0,
        fatG: mMeals.length ? Math.round(mMeals.reduce((acc, m) => acc + m.fatG, 0) / activeDays) : 0,
        weightKg: findWeightOnOrBefore(mEnd),
      });
    }
  }

  const scopedMeals = meals.filter((m) => m.date >= startDateStr && m.date <= todayStr);
  const scopedWorkouts = workouts.filter((w) => w.date >= startDateStr && w.date <= todayStr);
  const scopedWeights = sortedWeights.filter((w) => w.date >= startDateStr && w.date <= todayStr);

  const totalCaloriesIn = Math.round(scopedMeals.reduce((acc, m) => acc + m.calories, 0));
  const totalCaloriesBurned = Math.round(scopedWorkouts.reduce((acc, w) => acc + w.caloriesBurned, 0));
  const loggedDaysCount = Math.max(1, new Set(scopedMeals.map((m) => m.date)).size);
  const avgCaloriesIn = scopedMeals.length ? Math.round(totalCaloriesIn / loggedDaysCount) : 0;
  const avgNetCalories = Math.round((totalCaloriesIn - totalCaloriesBurned) / loggedDaysCount);

  // Adherence %: how close daily logged calories are to dailyCalorieTarget (100% if within +-10%)
  const daysByCal = new Map<string, number>();
  for (const m of scopedMeals) {
    daysByCal.set(m.date, (daysByCal.get(m.date) ?? 0) + m.calories);
  }
  let adherenceSum = 0;
  daysByCal.forEach((dayCal) => {
    const ratioDiff = Math.abs(dayCal - profile.dailyCalorieTarget) / Math.max(1, profile.dailyCalorieTarget);
    adherenceSum += Math.max(0, Math.min(100, Math.round((1 - ratioDiff) * 100)));
  });
  const adherencePct = daysByCal.size ? Math.round(adherenceSum / daysByCal.size) : 0;

  const baselineWeight = findWeightOnOrBefore(startDateStr);
  const startWeightKg = baselineWeight !== null
    ? baselineWeight
    : scopedWeights.length
      ? scopedWeights[0].weightKg
      : profile.startWeightKg;
  const endWeightKg = scopedWeights.length
    ? scopedWeights[scopedWeights.length - 1].weightKg
    : latestWeight;

  return {
    horizon,
    avgCaloriesIn,
    totalCaloriesIn,
    totalCaloriesBurned,
    avgNetCalories,
    totalProteinG: Math.round(scopedMeals.reduce((acc, m) => acc + m.proteinG, 0)),
    totalCarbsG: Math.round(scopedMeals.reduce((acc, m) => acc + m.carbsG, 0)),
    totalFatG: Math.round(scopedMeals.reduce((acc, m) => acc + m.fatG, 0)),
    totalFiberG: Math.round(scopedMeals.reduce((acc, m) => acc + m.fiberG, 0)),
    workoutMinutes: scopedWorkouts.reduce((acc, w) => acc + w.durationMin, 0),
    workoutSessions: scopedWorkouts.length,
    adherencePct,
    startWeightKg: Number(startWeightKg.toFixed(1)),
    endWeightKg: Number(endWeightKg.toFixed(1)),
    weightDeltaKg: Number((endWeightKg - startWeightKg).toFixed(1)),
    series,
  };
}

export function validateMealInput(input: {
  name: string;
  portion: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
}): { ok: boolean; error?: string } {
  const name = input.name.trim();
  const portion = input.portion.trim();
  if (!name || name.length > 120) {
    return { ok: false, error: 'Nama makanan harus 1–120 karakter.' };
  }
  if (!portion || portion.length > 80) {
    return { ok: false, error: 'Ukuran porsi harus 1–80 karakter.' };
  }
  if (!Number.isFinite(input.calories) || input.calories < 0 || input.calories > 10000) {
    return { ok: false, error: 'Kalori harus antara 0 dan 10.000 kkal.' };
  }
  if (input.proteinG < 0 || input.carbsG < 0 || input.fatG < 0 || input.fiberG < 0) {
    return { ok: false, error: 'Nilai makro tidak boleh negatif.' };
  }
  return { ok: true };
}

export function validateWeightInput(weightKg: number): { ok: boolean; error?: string } {
  if (!Number.isFinite(weightKg) || weightKg < 25 || weightKg > 350) {
    return { ok: false, error: 'Berat badan harus antara 25 kg hingga 350 kg.' };
  }
  return { ok: true };
}
