import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Flame,
  Loader2,
  Scale,
  Sparkles,
} from 'lucide-react';
import { getTranslations } from '../i18n/translations';
import type {
  AICoachReport,
  Horizon,
  HorizonAggregate,
  LanguageCode,
  MealLog,
  ReminderItem,
  UserProfile,
  WeightLog,
  WorkoutLog,
} from '../types/nutrition';
import {
  CalorieBalanceRing,
  HorizonCalorieChart,
  WeightProgressChart,
} from './NutritionCharts';

interface OverviewPanelProps {
  language: LanguageCode;
  todayStr: string;
  horizon: Horizon;
  onHorizonChange: (h: Horizon) => void;
  profile: UserProfile;
  aggregate: HorizonAggregate;
  todayMeals: MealLog[];
  todayWorkouts: WorkoutLog[];
  weightLogs: WeightLog[];
  waterMl: number;
  onAddWater: (deltaMl: number) => void;
  onNavigate: (tab: 'overview' | 'scanner' | 'workouts' | 'diet' | 'reminders' | 'analytics') => void;
  onSaveSuggestedReminder: (item: Omit<ReminderItem, 'id'>) => void;
}

const HORIZON_IDS: Horizon[] = ['day', 'week', 'month', 'year'];

export function OverviewPanel({
  language,
  todayStr,
  horizon,
  onHorizonChange,
  profile,
  aggregate,
  todayMeals,
  todayWorkouts,
  weightLogs,
  waterMl,
  onAddWater,
  onNavigate,
  onSaveSuggestedReminder,
}: OverviewPanelProps) {
  const t = getTranslations(language);
  const [aiReport, setAiReport] = useState<AICoachReport | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [reminderSaved, setReminderSaved] = useState(false);

  const todayConsumed = Math.round(todayMeals.reduce((acc, m) => acc + m.calories, 0));
  const todayBurned = Math.round(todayWorkouts.reduce((acc, w) => acc + w.caloriesBurned, 0));
  const todayProtein = Math.round(todayMeals.reduce((acc, m) => acc + m.proteinG, 0));
  const todayCarbs = Math.round(todayMeals.reduce((acc, m) => acc + m.carbsG, 0));
  const todayFat = Math.round(todayMeals.reduce((acc, m) => acc + m.fatG, 0));
  const todayFiber = Math.round(todayMeals.reduce((acc, m) => acc + m.fiberG, 0));

  const runAiCoachControl = async () => {
    setAiLoading(true);
    setAiError(null);
    setReminderSaved(false);
    try {
      const res = await fetch('/api/ai/coach-control', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          horizon,
          language,
          profile,
          metricsSummary: {
            avgCaloriesIn: aggregate.avgCaloriesIn,
            totalCaloriesBurned: aggregate.totalCaloriesBurned,
            avgNetCalories: aggregate.avgNetCalories,
            adherencePct: aggregate.adherencePct,
            workoutMinutes: aggregate.workoutMinutes,
            workoutSessions: aggregate.workoutSessions,
            startWeightKg: aggregate.startWeightKg,
            endWeightKg: aggregate.endWeightKg,
            weightDeltaKg: aggregate.weightDeltaKg,
          },
          recentMeals: todayMeals.slice(0, 6),
          recentWorkouts: todayWorkouts.slice(0, 5),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'AI Coach request failed.');
      }
      setAiReport(data as AICoachReport);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'AI service error.');
    } finally {
      setAiLoading(false);
    }
  };

  const weightRemaining = Number((profile.currentWeightKg - profile.targetWeightKg).toFixed(1));
  const macroItems = [
    { label: t.common.protein, value: todayProtein, target: profile.proteinTargetG, color: 'bg-avera-forest', track: 'bg-avera-tint' },
    { label: t.common.carbs, value: todayCarbs, target: profile.carbsTargetG, color: 'bg-avera-mint border border-[#72C488]', track: 'bg-avera-tint' },
    { label: t.common.fat, value: todayFat, target: profile.fatTargetG, color: 'bg-avera-coral', track: 'bg-[#F9EDE8]' },
    { label: t.common.fiber, value: todayFiber, target: 30, color: 'bg-avera-sage', track: 'bg-avera-tint' },
  ];

  const totalDrops = 8;
  const filledDrops = Math.min(
    totalDrops,
    Math.round((waterMl / Math.max(250, profile.waterTargetMl)) * totalDrops),
  );
  const mlPerDrop = Math.max(150, Math.round(profile.waterTargetMl / totalDrops / 50) * 50);

  const weightProgressLine =
    weightRemaining > 0
      ? t.overview.remainingToGoal.replace('{kg}', weightRemaining.toFixed(1))
      : weightRemaining < 0
        ? t.overview.gainToGoal.replace('{kg}', Math.abs(weightRemaining).toFixed(1))
        : t.overview.goalReached;

  return (
    <div className="space-y-6">
      {/* Top Hero Action & Horizon Switcher Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-avera-forest">
            {t.overview.title}
          </h1>
          <p className="text-sm text-[#54685B] mt-0.5">
            {t.overview.targetWeightLabel} {profile.targetWeightKg.toFixed(1)} {t.common.kg} · {t.overview.currentWeightLabel} {profile.currentWeightKg.toFixed(1)} {t.common.kg}
            <span aria-hidden="true"> · </span>
            {weightProgressLine}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            className="inline-flex items-center p-1 bg-avera-tint border border-avera-border rounded-lg"
            role="tablist"
            aria-label={t.overview.horizonAria}
          >
            {HORIZON_IDS.map((id) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={horizon === id}
                onClick={() => onHorizonChange(id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  horizon === id
                    ? 'bg-white text-avera-forest shadow-sm'
                    : 'text-[#54685B] hover:text-avera-forest'
                }`}
              >
                {t.horizons[id]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Strip: 4 crisp metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-avera-border rounded-xl p-4">
          <p className="text-xs text-[#54685B]">{t.overview.avgCalIn}</p>
          <p className="mt-1 text-2xl font-semibold font-mono tabular-nums text-avera-forest">
            {aggregate.avgCaloriesIn} <span className="text-xs font-sans font-normal text-[#54685B]">{t.header.kcalPerDay}</span>
          </p>
          <p className="mt-1 text-xs text-[#54685B] tabular-nums">
            {t.overview.adherence} {aggregate.adherencePct}%
          </p>
        </div>

        <div className="bg-white border border-avera-border rounded-xl p-4">
          <p className="text-xs text-[#54685B]">{t.overview.calBurned}</p>
          <p className="mt-1 text-2xl font-semibold font-mono tabular-nums text-avera-sage-dark">
            {aggregate.totalCaloriesBurned} <span className="text-xs font-sans font-normal text-[#54685B]">{t.common.kcal}</span>
          </p>
          <p className="mt-1 text-xs text-[#54685B] tabular-nums">
            {aggregate.workoutSessions} {t.overview.sessions} · {aggregate.workoutMinutes} {t.common.min}
          </p>
        </div>

        <div className="bg-white border border-avera-border rounded-xl p-4">
          <p className="text-xs text-[#54685B]">{t.overview.weightChange}</p>
          <p className="mt-1 text-2xl font-semibold font-mono tabular-nums text-avera-forest">
            {aggregate.weightDeltaKg > 0 ? '+' : ''}
            {aggregate.weightDeltaKg.toFixed(1)} <span className="text-xs font-sans font-normal text-[#54685B]">{t.common.kg}</span>
          </p>
          <p className="mt-1 text-xs text-[#54685B] tabular-nums">
            {aggregate.startWeightKg.toFixed(1)} → {aggregate.endWeightKg.toFixed(1)} {t.common.kg}
          </p>
        </div>

        <div className="bg-white border border-avera-border rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#54685B]">{t.overview.hydrationToday}</p>
            <Droplets className="w-4 h-4 text-avera-water" aria-hidden="true" />
          </div>
          <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-avera-forest">
            {(waterMl / 1000).toFixed(1)}L <span className="text-xs font-normal text-[#54685B]">/ {(profile.waterTargetMl / 1000).toFixed(1)}L</span>
          </p>
          {/* Visual water droplets matching the Avera brand sheet */}
          <div className="mt-2 grid grid-cols-8 gap-0.5 max-w-full" aria-hidden="true">
            {Array.from({ length: totalDrops }).map((_, idx) => {
              const filled = idx < filledDrops;
              return (
                <button
                  key={idx}
                  type="button"
                  tabIndex={-1}
                  onClick={() => onAddWater(filled ? -250 : mlPerDrop)}
                  className="flex items-center justify-center py-0.5 transition-transform hover:scale-110"
                >
                  <svg viewBox="0 0 16 20" className="w-3 h-3.5 sm:w-3.5 sm:h-4">
                    <path
                      d="M8 1.5C8 1.5 2 8.2 2 12.6C2 16 4.7 18.5 8 18.5C11.3 18.5 14 16 14 12.6C14 8.2 8 1.5 8 1.5Z"
                      fill={filled ? '#6DB3E8' : '#EEF6FC'}
                      stroke={filled ? '#4E94C9' : '#B6D2E6'}
                      strokeWidth="1.4"
                    />
                  </svg>
                </button>
              );
            })}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onAddWater(250)}
              className="px-2.5 py-1 text-xs font-medium text-[#2A5E87] bg-avera-water-soft hover:bg-[#CBE5F8] rounded-md transition-colors whitespace-nowrap"
            >
              +250 ml
            </button>
            <button
              type="button"
              onClick={() => onAddWater(-250)}
              className="px-2 py-1 text-xs font-medium text-[#54685B] hover:text-avera-forest transition-colors"
              aria-label={t.overview.reduceWaterAria}
            >
              -250
            </button>
          </div>
        </div>
      </div>

      {/* Primary Focus Split: Calorie Balance + Macro Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white border border-avera-border rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-avera-forest">{t.overview.calorieBudgetTitle}</h2>
              <p className="text-xs text-[#54685B]">{t.common.date} {todayStr}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('diet')}
              className="text-xs font-medium text-avera-sage-dark hover:text-avera-forest inline-flex items-center gap-1 whitespace-nowrap"
            >
              {t.overview.configureDiet}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <CalorieBalanceRing
            consumed={todayConsumed}
            burned={todayBurned}
            target={profile.dailyCalorieTarget}
            language={language}
          />
        </section>

        <section className="lg:col-span-5 bg-white border border-avera-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-avera-forest">{t.overview.macroBalanceTitle}</h2>
            <span className="text-xs text-[#54685B] font-mono tabular-nums">
              {todayMeals.length} {t.overview.itemsLogged}
            </span>
          </div>

          <div className="space-y-3.5">
            {macroItems.map((m) => {
              const pct = Math.min(100, Math.round((m.value / Math.max(1, m.target)) * 100));
              return (
                <div key={m.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-avera-forest">{m.label}</span>
                    <span className="font-mono tabular-nums text-[#4F6356]">
                      {m.value} g / {m.target} g ({pct}%)
                    </span>
                  </div>
                  <div className={`h-2.5 w-full ${m.track} rounded-full overflow-hidden`}>
                    <div
                      className={`h-full ${m.color} rounded-full transition-all duration-300`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Charts Row: Horizon Calorie & Weight Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-avera-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-avera-forest">
              {t.overview.calorieTrendTitle} ({t.horizons[horizon]})
            </h2>
            <Flame className="w-4 h-4 text-avera-coral" aria-hidden="true" />
          </div>
          <HorizonCalorieChart series={aggregate.series} horizon={horizon} language={language} />
        </section>

        <section className="bg-white border border-avera-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-avera-forest">
              {t.overview.weightChartTitle}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('analytics')}
              className="text-xs font-medium text-avera-sage-dark hover:text-avera-forest inline-flex items-center gap-1 whitespace-nowrap"
            >
              <Scale className="w-3.5 h-3.5" />
              {t.overview.logWeight}
            </button>
          </div>
          <WeightProgressChart
            weightLogs={weightLogs}
            targetWeightKg={profile.targetWeightKg}
            horizon={horizon}
            todayStr={todayStr}
            language={language}
          />
        </section>
      </div>

      {/* AI Periodic Control & Coach */}
      <section className="bg-white border border-avera-border rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-avera-forest">
              {t.overview.aiCoachTitle} ({t.horizons[horizon]})
            </h2>
            <p className="text-xs text-[#54685B] mt-0.5">
              {t.overview.aiCoachSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={runAiCoachControl}
            disabled={aiLoading}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-avera-forest rounded-lg hover:bg-avera-forest-hover disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
          >
            {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-avera-mint" />}
            {aiLoading ? t.overview.analyzing : `${t.overview.analyzeBtn} (${t.horizons[horizon]})`}
          </button>
        </div>

        {aiError && (
          <div className="p-3 bg-[#FDF2EE] border border-[#F1C5B7] rounded-lg text-xs text-avera-coral-dark">
            {aiError}
          </div>
        )}

        {aiReport ? (
          <div className="border-t border-avera-border pt-4 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#54685B]">
                <span className="font-medium text-avera-sage-dark">
                  {aiReport.status === 'on_track'
                    ? t.overview.statusOnTrack
                    : aiReport.status === 'adjust_intake'
                      ? t.overview.statusAdjustIntake
                      : t.overview.statusBoostActivity}
                </span>
                <span aria-hidden="true">·</span>
                <span>{t.overview.evaluationLabel} {t.horizons[aiReport.horizon]}</span>
              </div>
              <h3 className="text-lg font-semibold text-avera-forest">{aiReport.headline}</h3>
              <p className="text-sm text-[#4F6356] leading-relaxed">{aiReport.summary}</p>
              <ul className="space-y-1.5 pt-1">
                {aiReport.actionItems.map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#2C4033]">
                    <CheckCircle2 className="w-4 h-4 text-avera-sage shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-avera-border pt-4 lg:pt-0 lg:pl-6 flex flex-col justify-between space-y-3">
              <div className="space-y-1">
                <p className="text-xs text-[#54685B]">{t.overview.aiReminderRec}</p>
                <p className="text-sm font-semibold text-avera-forest">
                  {aiReport.suggestedReminder.time} · {aiReport.suggestedReminder.title}
                </p>
                <p className="text-xs text-[#4F6356] leading-relaxed">
                  {aiReport.suggestedReminder.aiNote}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onSaveSuggestedReminder({
                    title: aiReport.suggestedReminder.title,
                    category: aiReport.suggestedReminder.category,
                    time: aiReport.suggestedReminder.time,
                    enabled: true,
                    aiNote: aiReport.suggestedReminder.aiNote,
                  });
                  setReminderSaved(true);
                }}
                disabled={reminderSaved}
                className="self-start px-3.5 py-2 text-xs font-medium text-avera-forest bg-avera-tint border border-avera-border rounded-lg hover:bg-[#DFECE2] disabled:opacity-60 transition-colors"
              >
                {reminderSaved ? t.overview.reminderAdded : t.overview.addToSchedule}
              </button>
            </div>
          </div>
        ) : (
          <div className="border-t border-avera-border pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#54685B]">
            <span>{t.overview.aiCoachPromptHint}</span>
          </div>
        )}
      </section>

      {/* Today's Quick Log Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-avera-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-avera-forest">{t.overview.todayMealsTitle}</h2>
            <button
              type="button"
              onClick={() => onNavigate('scanner')}
              className="text-xs font-medium text-avera-sage-dark hover:text-avera-forest"
            >
              {t.overview.addOrScan}
            </button>
          </div>
          {todayMeals.length === 0 ? (
            <p className="text-sm text-[#54685B]">{t.overview.noMealsToday}</p>
          ) : (
            <div className="divide-y divide-avera-border">
              {todayMeals.slice(0, 5).map((meal) => (
                <div key={meal.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-avera-forest truncate">{meal.name}</p>
                    <p className="text-xs text-[#54685B]">
                      {t.mealTypes[meal.mealType]} · {meal.portion}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold font-mono tabular-nums text-avera-forest">
                      {meal.calories} {t.common.kcal}
                    </p>
                    <p className="text-xs font-mono tabular-nums text-[#54685B]">
                      {t.common.pShort} {meal.proteinG}g · {t.common.cShort} {meal.carbsG}g · {t.common.fShort} {meal.fatG}g
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-white border border-avera-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-avera-forest">{t.overview.todayWorkoutsTitle}</h2>
            <button
              type="button"
              onClick={() => onNavigate('workouts')}
              className="text-xs font-medium text-avera-sage-dark hover:text-avera-forest"
            >
              {t.overview.logWorkout}
            </button>
          </div>
          {todayWorkouts.length === 0 ? (
            <div className="py-4 text-sm text-[#54685B] space-y-2">
              <p>{t.overview.noWorkoutsToday}</p>
              <button
                type="button"
                onClick={() => onNavigate('workouts')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-avera-forest underline"
              >
                <Activity className="w-3.5 h-3.5" />
                {t.overview.chooseWorkoutPrompt}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-avera-border">
              {todayWorkouts.map((wo) => (
                <div key={wo.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-avera-forest truncate">{wo.title}</p>
                    <p className="text-xs text-[#54685B]">
                      {wo.durationMin} {t.common.minutes} · {t.overview.intensityPrefix} {t.intensities[wo.intensity]}
                    </p>
                  </div>
                  <p className="text-sm font-semibold font-mono tabular-nums text-avera-sage-dark shrink-0">
                    -{wo.caloriesBurned} {t.common.kcal}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
