import React, { useState } from 'react';
import { Scale } from 'lucide-react';
import { getTranslations } from '../i18n/translations';
import type {
  Horizon,
  HorizonAggregate,
  LanguageCode,
  UserProfile,
  WeightLog,
} from '../types/nutrition';
import { validateWeightInput } from '../utils/nutritionMath';
import { HorizonCalorieChart, WeightProgressChart } from './NutritionCharts';

interface WeightAnalyticsViewProps {
  todayStr: string;
  language: LanguageCode;
  horizon: Horizon;
  onHorizonChange: (h: Horizon) => void;
  profile: UserProfile;
  aggregate: HorizonAggregate;
  weightLogs: WeightLog[];
  onAddWeightLog: (entry: Omit<WeightLog, 'id'>) => void;
}

const HORIZON_ORDER: Horizon[] = ['day', 'week', 'month', 'year'];

export function WeightAnalyticsView({
  todayStr,
  language,
  horizon,
  onHorizonChange,
  profile,
  aggregate,
  weightLogs,
  onAddWeightLog,
}: WeightAnalyticsViewProps) {
  const t = getTranslations(language);
  const [date, setDate] = useState(todayStr);
  const [weightKg, setWeightKg] = useState(String(profile.currentWeightKg));
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(weightKg);
    const check = validateWeightInput(val);
    if (!check.ok) {
      setError(check.error || 'Invalid weight value.');
      return;
    }
    setError(null);
    onAddWeightLog({
      date,
      weightKg: Number(val.toFixed(1)),
      note: note.trim() || t.charts.weightNoteDefault,
    });
    setNote('');
  };

  const sortedLogs = [...weightLogs].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-avera-forest">
            {t.analytics.title}
          </h1>
          <p className="text-sm text-[#54685B] mt-0.5">
            {t.analytics.subtitle}
          </p>
        </div>

        <div
          className="inline-flex items-center p-1 bg-avera-tint border border-avera-border rounded-lg self-start"
          role="tablist"
          aria-label={t.analytics.horizonAria}
        >
          {HORIZON_ORDER.map((hId) => (
            <button
              key={hId}
              type="button"
              role="tab"
              aria-selected={horizon === hId}
              onClick={() => onHorizonChange(hId)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                horizon === hId ? 'bg-white text-avera-forest shadow-sm' : 'text-[#4F6356] hover:text-avera-forest'
              }`}
            >
              {t.horizonAnalytics[hId]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weight Check-In Form */}
        <section className="lg:col-span-4 bg-white border border-avera-border rounded-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-avera-forest inline-flex items-center gap-2">
            <Scale className="w-4 h-4 text-avera-sage-dark" />
            {t.analytics.logWeightTitle}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label htmlFor="wl-date" className="block text-xs font-medium text-[#3B4F42] mb-1">
                {t.analytics.weighDateLabel}
              </label>
              <input
                id="wl-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg font-mono text-avera-forest"
              />
            </div>

            <div>
              <label htmlFor="wl-weight" className="block text-xs font-medium text-[#3B4F42] mb-1">
                {t.analytics.weightKgLabel}
              </label>
              <input
                id="wl-weight"
                type="number"
                step="0.1"
                min={25}
                max={350}
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg font-mono text-avera-forest"
              />
            </div>

            <div>
              <label htmlFor="wl-note" className="block text-xs font-medium text-[#3B4F42] mb-1">
                {t.common.notesOptional}
              </label>
              <input
                id="wl-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t.analytics.notePlaceholder}
                className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
              />
            </div>

            {error && <p className="text-xs text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-xs font-medium text-white bg-avera-sage-dark rounded-lg hover:bg-avera-forest transition-colors"
            >
              {t.analytics.saveWeightBtn}
            </button>
          </form>

          <div className="border-t border-avera-border pt-4 space-y-2 text-xs">
            <div className="flex justify-between text-[#4F6356]">
              <span>{t.analytics.startWeight}</span>
              <span className="font-mono tabular-nums font-medium text-avera-forest">
                {profile.startWeightKg.toFixed(1)} {t.common.kg}
              </span>
            </div>
            <div className="flex justify-between text-[#4F6356]">
              <span>{t.analytics.currentWeight}</span>
              <span className="font-mono tabular-nums font-medium text-avera-forest">
                {profile.currentWeightKg.toFixed(1)} {t.common.kg}
              </span>
            </div>
            <div className="flex justify-between text-[#4F6356]">
              <span>{t.analytics.targetWeight}</span>
              <span className="font-mono tabular-nums font-semibold text-avera-sage-dark">
                {profile.targetWeightKg.toFixed(1)} {t.common.kg}
              </span>
            </div>
          </div>
        </section>

        {/* Weight Chart */}
        <section className="lg:col-span-8 bg-white border border-avera-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-avera-forest">
              {t.analytics.weightTrendTitle} ({t.horizonAnalytics[horizon]})
            </h2>
            <span className="text-xs font-mono tabular-nums text-[#4F6356]">
              {t.analytics.periodChange} {aggregate.weightDeltaKg > 0 ? '+' : ''}
              {aggregate.weightDeltaKg.toFixed(1)} {t.common.kg}
            </span>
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

      {/* Periodic Calorie & Macro Control Breakdown */}
      <section className="bg-white border border-avera-border rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-avera-forest">
            {t.analytics.summaryTitle} ({t.horizonAnalytics[horizon]})
          </h2>
          <span className="text-xs font-mono tabular-nums text-[#4F6356]">
            {t.analytics.targetAdherence} {aggregate.adherencePct}%
          </span>
        </div>

        <HorizonCalorieChart series={aggregate.series} horizon={horizon} language={language} />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-avera-border">
          <div>
            <p className="text-xs text-[#54685B]">{t.analytics.totalProtein}</p>
            <p className="text-lg font-semibold font-mono tabular-nums text-avera-forest">
              {aggregate.totalProteinG} g
            </p>
          </div>
          <div>
            <p className="text-xs text-[#54685B]">{t.analytics.totalCarbs}</p>
            <p className="text-lg font-semibold font-mono tabular-nums text-avera-forest">
              {aggregate.totalCarbsG} g
            </p>
          </div>
          <div>
            <p className="text-xs text-[#54685B]">{t.analytics.totalFat}</p>
            <p className="text-lg font-semibold font-mono tabular-nums text-avera-forest">
              {aggregate.totalFatG} g
            </p>
          </div>
          <div>
            <p className="text-xs text-[#54685B]">{t.analytics.totalWorkoutDuration}</p>
            <p className="text-lg font-semibold font-mono tabular-nums text-avera-sage-dark">
              {aggregate.workoutMinutes} {t.common.minutes}
            </p>
          </div>
        </div>
      </section>

      {/* Weight History Table */}
      <section className="bg-white border border-avera-border rounded-xl p-6 space-y-4">
        <h2 className="text-base font-semibold text-avera-forest">{t.analytics.historyTitle}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-avera-border text-xs text-[#54685B]">
                <th className="py-2.5 pr-4 font-medium">{t.analytics.colDate}</th>
                <th className="py-2.5 px-3 font-medium">{t.analytics.colWeight}</th>
                <th className="py-2.5 pl-3 font-medium">{t.analytics.colNote}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-avera-border text-sm">
              {sortedLogs.slice(0, 12).map((w) => (
                <tr key={w.id} className="hover:bg-avera-canvas">
                  <td className="py-2.5 pr-4 font-mono tabular-nums text-xs text-[#4F6356]">{w.date}</td>
                  <td className="py-2.5 px-3 font-mono tabular-nums font-semibold text-avera-forest">
                    {w.weightKg.toFixed(1)} {t.common.kg}
                  </td>
                  <td className="py-2.5 pl-3 text-xs text-[#4F6356]">{w.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
