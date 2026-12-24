import React, { useMemo, useState } from 'react';
import { Activity, Clock, Flame, Play, Trash2 } from 'lucide-react';
import { GENERATED_ASSETS, WORKOUT_PROGRAMS } from '../data/seedData';
import { getTranslations } from '../i18n/translations';
import type {
  LanguageCode,
  WorkoutIntensity,
  WorkoutLog,
  WorkoutProgramInfo,
  WorkoutType,
} from '../types/nutrition';
import { estimateWorkoutCalories } from '../utils/nutritionMath';

interface WorkoutProgramsPanelProps {
  todayStr: string;
  language: LanguageCode;
  currentWeightKg: number;
  workouts: WorkoutLog[];
  onAddWorkout: (workout: Omit<WorkoutLog, 'id'>) => void;
  onDeleteWorkout: (id: string) => void;
}

const WORKOUT_TYPE_ORDER: WorkoutType[] = [
  'jogging',
  'walking',
  'cycling',
  'strength',
  'hiit',
  'swimming',
  'yoga',
];

export function WorkoutProgramsPanel({
  todayStr,
  language,
  currentWeightKg,
  workouts,
  onAddWorkout,
  onDeleteWorkout,
}: WorkoutProgramsPanelProps) {
  const t = getTranslations(language);
  const [date, setDate] = useState(todayStr);
  const [type, setType] = useState<WorkoutType>('jogging');
  const [title, setTitle] = useState(t.workoutPrograms['wp-jogging']?.title || 'Jogging');
  const [durationMin, setDurationMin] = useState(35);
  const [intensity, setIntensity] = useState<WorkoutIntensity>('moderate');
  const [notes, setNotes] = useState('');
  const [filterType, setFilterType] = useState<'all' | WorkoutType>('all');
  const [formError, setFormError] = useState<string | null>(null);

  const estimatedCalories = useMemo(
    () => estimateWorkoutCalories(type, durationMin, intensity, currentWeightKg),
    [type, durationMin, intensity, currentWeightKg],
  );

  const handleSelectProgram = (program: WorkoutProgramInfo) => {
    const localized = t.workoutPrograms[program.id];
    setType(program.type);
    setTitle(localized?.title || program.title);
    setDurationMin(program.durationMin);
    setIntensity(program.intensity);
    setNotes(localized?.goalFocus || program.goalFocus);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError(t.workouts.titleRequiredError);
      return;
    }
    if (!Number.isFinite(durationMin) || durationMin < 1 || durationMin > 600) {
      setFormError(t.workouts.durationError);
      return;
    }
    setFormError(null);
    onAddWorkout({
      date,
      type,
      title: title.trim(),
      durationMin: Math.round(durationMin),
      caloriesBurned: estimatedCalories,
      intensity,
      notes: notes.trim(),
    });
    setNotes('');
  };

  const visiblePrograms =
    filterType === 'all'
      ? WORKOUT_PROGRAMS
      : WORKOUT_PROGRAMS.filter((p) => p.type === filterType);

  const recentWorkouts = [...workouts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 15);

  return (
    <div className="space-y-6">
      {/* Banner + Logger Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-avera-border min-h-[260px] flex flex-col justify-end bg-avera-forest">
          <img
            src={GENERATED_ASSETS.morningJogBanner}
            alt={t.workouts.bannerImgAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A2D21]/90 via-[#2D4B37]/45 to-transparent" />
          <div className="relative p-6 text-white space-y-2">
            <p className="text-xs text-avera-mint font-medium">
              {t.workouts.bannerTag}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight">
              {t.workouts.bannerTitle}
            </h1>
            <p className="text-sm text-slate-200 max-w-xl">
              {t.workouts.bannerSubtitle} ({currentWeightKg.toFixed(1)} {t.common.kg}).
            </p>
          </div>
        </div>

        <section className="lg:col-span-5 bg-white border border-avera-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-avera-forest">{t.workouts.logCardTitle}</h2>
            <span className="text-xs font-mono tabular-nums text-avera-sage-dark font-medium">
              {t.workouts.estimatePrefix} -{estimatedCalories} {t.common.kcal}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="wo-type" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.workouts.typeLabel}
                </label>
                <select
                  id="wo-type"
                  value={type}
                  onChange={(e) => setType(e.target.value as WorkoutType)}
                  className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
                >
                  {WORKOUT_TYPE_ORDER.map((wt) => (
                    <option key={wt} value={wt}>
                      {t.workoutTypes[wt]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="wo-date" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.common.date}
                </label>
                <input
                  id="wo-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg font-mono text-avera-forest"
                />
              </div>
            </div>

            <div>
              <label htmlFor="wo-title" className="block text-xs font-medium text-[#3B4F42] mb-1">
                {t.workouts.titleLabel}
              </label>
              <input
                id="wo-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="wo-duration" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.workouts.durationLabel}
                </label>
                <input
                  id="wo-duration"
                  type="number"
                  min={1}
                  max={600}
                  value={durationMin}
                  onChange={(e) => setDurationMin(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg font-mono text-avera-forest"
                />
              </div>
              <div>
                <label htmlFor="wo-intensity" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.workouts.intensityLabel}
                </label>
                <select
                  id="wo-intensity"
                  value={intensity}
                  onChange={(e) => setIntensity(e.target.value as WorkoutIntensity)}
                  className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
                >
                  <option value="low">{t.intensities.low}</option>
                  <option value="moderate">{t.intensities.moderate}</option>
                  <option value="high">{t.intensities.high}</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="wo-notes" className="block text-xs font-medium text-[#3B4F42] mb-1">
                {t.common.notesOptional}
              </label>
              <input
                id="wo-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.workouts.notesPlaceholder}
                className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
              />
            </div>

            {formError && <p className="text-xs text-red-600">{formError}</p>}

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-xs font-medium text-white bg-avera-sage-dark rounded-lg hover:bg-avera-forest transition-colors"
            >
              {t.workouts.saveWorkoutBtn} (-{estimatedCalories} {t.common.kcal})
            </button>
          </form>
        </section>
      </div>

      {/* Curated Workout Programs */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-avera-forest">{t.workouts.programsTitle}</h2>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-avera-tint border border-avera-border rounded-lg">
            <button
              type="button"
              onClick={() => setFilterType('all')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                filterType === 'all' ? 'bg-white text-avera-forest shadow-sm' : 'text-[#4F6356] hover:text-avera-forest'
              }`}
            >
              {t.workouts.filterAll}
            </button>
            {WORKOUT_TYPE_ORDER.slice(0, 5).map((wt) => (
              <button
                key={wt}
                type="button"
                onClick={() => setFilterType(wt)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  filterType === wt ? 'bg-white text-avera-forest shadow-sm' : 'text-[#4F6356] hover:text-avera-forest'
                }`}
              >
                {t.workoutTypes[wt]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePrograms.map((program) => {
            const localized = t.workoutPrograms[program.id];
            const est = estimateWorkoutCalories(
              program.type,
              program.durationMin,
              program.intensity,
              currentWeightKg,
            );
            return (
              <article
                key={program.id}
                className="bg-white border border-avera-border rounded-xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <p className="text-xs text-[#54685B]">
                    {t.workoutTypes[program.type]} · {localized?.level || program.level} ·{' '}
                    {localized?.scheduleHint || program.scheduleHint}
                  </p>
                  <h3 className="text-base font-semibold text-avera-forest">
                    {localized?.title || program.title}
                  </h3>
                  <p className="text-xs text-[#4F6356] leading-relaxed">
                    {localized?.goalFocus || program.goalFocus}
                  </p>

                  <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-[#3B4F42] pt-1">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#7F9386]" />
                      {program.durationMin} {t.common.minutes}
                    </span>
                    <span className="inline-flex items-center gap-1 text-avera-sage-dark font-medium">
                      <Flame className="w-3.5 h-3.5" />
                      ~{est} {t.common.kcal}
                    </span>
                  </div>

                  <ol className="space-y-1 pt-2 border-t border-[#E9EFEA] text-xs text-[#4F6356] list-decimal list-inside">
                    {(localized?.steps || program.steps).map((s, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectProgram(program)}
                  className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-medium text-avera-forest bg-avera-tint hover:bg-[#DFECE2] rounded-lg transition-colors"
                >
                  <Play className="w-3.5 h-3.5" />
                  {t.workouts.loadToFormBtn}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Workout History */}
      <section className="bg-white border border-avera-border rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-avera-forest inline-flex items-center gap-2">
            <Activity className="w-4 h-4 text-avera-sage-dark" />
            {t.workouts.historyTitle}
          </h2>
          <span className="text-xs text-[#54685B] font-mono tabular-nums">
            {workouts.length} {t.workouts.totalSessions}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-avera-border text-xs text-[#54685B]">
                <th className="py-2.5 pr-4 font-medium">{t.workouts.colDate}</th>
                <th className="py-2.5 px-3 font-medium">{t.workouts.colWorkout}</th>
                <th className="py-2.5 px-3 font-medium text-right">{t.workouts.colDuration}</th>
                <th className="py-2.5 px-3 font-medium text-right">{t.workouts.colBurned}</th>
                <th className="py-2.5 pl-3 font-medium text-right">{t.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-avera-border text-sm">
              {recentWorkouts.map((wo) => (
                <tr key={wo.id} className="hover:bg-avera-canvas">
                  <td className="py-3 pr-4 font-mono tabular-nums text-xs text-[#4F6356] whitespace-nowrap">
                    {wo.date}
                  </td>
                  <td className="py-3 px-3">
                    <p className="font-medium text-avera-forest">{wo.title}</p>
                    <p className="text-xs text-[#54685B]">
                      {t.workoutTypes[wo.type]}
                      {wo.notes ? ` · ${wo.notes}` : ''}
                    </p>
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-[#3B4F42] whitespace-nowrap">
                    {wo.durationMin} {t.common.min}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums font-medium text-avera-sage-dark whitespace-nowrap">
                    -{wo.caloriesBurned} {t.common.kcal}
                  </td>
                  <td className="py-3 pl-3 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteWorkout(wo.id)}
                      aria-label={`${t.workouts.deleteWorkoutAria} ${wo.title}`}
                      className="p-1.5 text-[#7F9386] hover:text-red-600 rounded-md transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
