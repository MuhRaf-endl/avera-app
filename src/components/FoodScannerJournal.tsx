import React, { useRef, useState } from 'react';
import { Camera, Loader2, Plus, ScanLine, Trash2, Upload } from 'lucide-react';
import { GENERATED_ASSETS } from '../data/seedData';
import { getTranslations } from '../i18n/translations';
import type { LanguageCode, MealLog, MealType, ScannedFoodResult } from '../types/nutrition';
import { validateMealInput } from '../utils/nutritionMath';

interface FoodScannerJournalProps {
  language: LanguageCode;
  todayStr: string;
  meals: MealLog[];
  onAddMeal: (meal: Omit<MealLog, 'id'>) => void;
  onDeleteMeal: (id: string) => void;
}

const MEAL_TYPE_IDS: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack'];

const SAMPLE_SCAN_PRESETS = [
  {
    label: 'Salmon Quinoa Bowl',
    assetPath: GENERATED_ASSETS.salmonBowl,
    description: 'Grilled salmon with quinoa, avocado, edamame, and cherry tomatoes',
  },
  {
    label: 'Chicken & Tempeh Bowl',
    assetPath: GENERATED_ASSETS.chickenTempehBowl,
    description: 'Grilled chicken breast, roasted tempeh cubes, boiled egg, and spinach salad',
  },
  {
    label: 'Blueberry Oatmeal',
    assetPath: GENERATED_ASSETS.oatBerryBowl,
    description: 'Warm oatmeal with blueberries, banana slices, chia seeds, and almonds',
  },
];

export function FoodScannerJournal({
  language,
  todayStr,
  meals,
  onAddMeal,
  onDeleteMeal,
}: FoodScannerJournalProps) {
  const t = getTranslations(language);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [mealType, setMealType] = useState<MealType>('dinner');
  const [scanDesc, setScanDesc] = useState('');
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [uploadedBase64, setUploadedBase64] = useState<string | null>(null);
  const [uploadedMime, setUploadedMime] = useState<string>('image/jpeg');
  const [sampleAssetPath, setSampleAssetPath] = useState<string | null>(null);

  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<ScannedFoodResult | null>(null);

  // Manual form state
  const [manualName, setManualName] = useState('');
  const [manualPortion, setManualPortion] = useState('1 portion');
  const [manualCalories, setManualCalories] = useState('');
  const [manualProtein, setManualProtein] = useState('');
  const [manualCarbs, setManualCarbs] = useState('');
  const [manualFat, setManualFat] = useState('');
  const [manualFiber, setManualFiber] = useState('4');
  const [manualError, setManualError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSampleAssetPath(null);
    setUploadedMime(file.type || 'image/jpeg');
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      setPreviewSrc(result);
      setUploadedBase64(result);
    };
    reader.readAsDataURL(file);
  };

  const handleSelectSample = (preset: (typeof SAMPLE_SCAN_PRESETS)[number]) => {
    setUploadedBase64(null);
    setSampleAssetPath(preset.assetPath);
    setPreviewSrc(preset.assetPath);
    setScanDesc(preset.description);
    setScanError(null);
  };

  const handleScanFood = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadedBase64 && !sampleAssetPath && !scanDesc.trim()) {
      setScanError(t.scanner.scanEmptyError);
      return;
    }
    setScanning(true);
    setScanError(null);
    try {
      const res = await fetch('/api/ai/scan-food', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: uploadedBase64 ?? undefined,
          mimeType: uploadedMime,
          sampleAssetPath: sampleAssetPath ?? undefined,
          description: scanDesc.trim(),
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'AI food scan failed.');
      }
      setScanResult(data as ScannedFoodResult);
    } catch (err) {
      setScanError(err instanceof Error ? err.message : 'Failed to scan food.');
    } finally {
      setScanning(false);
    }
  };

  const handleSaveScannedMeal = () => {
    if (!scanResult) return;
    onAddMeal({
      date: selectedDate,
      mealType,
      name: scanResult.name,
      portion: scanResult.portion,
      calories: Math.round(scanResult.calories),
      proteinG: Math.round(scanResult.proteinG),
      carbsG: Math.round(scanResult.carbsG),
      fatG: Math.round(scanResult.fatG),
      fiberG: Math.round(scanResult.fiberG),
      source: 'scan',
    });
    setScanResult(null);
    setScanDesc('');
    setPreviewSrc(null);
    setUploadedBase64(null);
    setSampleAssetPath(null);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const calories = Number(manualCalories);
    const proteinG = Number(manualProtein || 0);
    const carbsG = Number(manualCarbs || 0);
    const fatG = Number(manualFat || 0);
    const fiberG = Number(manualFiber || 0);

    const validation = validateMealInput({
      name: manualName,
      portion: manualPortion,
      calories,
      proteinG,
      carbsG,
      fatG,
      fiberG,
    });
    if (!validation.ok) {
      setManualError(validation.error || 'Invalid food entry.');
      return;
    }

    setManualError(null);
    onAddMeal({
      date: selectedDate,
      mealType,
      name: manualName.trim(),
      portion: manualPortion.trim(),
      calories: Math.round(calories),
      proteinG: Math.round(proteinG),
      carbsG: Math.round(carbsG),
      fatG: Math.round(fatG),
      fiberG: Math.round(fiberG),
      source: 'manual',
    });
    setManualName('');
    setManualCalories('');
    setManualProtein('');
    setManualCarbs('');
    setManualFat('');
  };

  const dayMeals = meals.filter((m) => m.date === selectedDate);
  const totalDayCalories = Math.round(dayMeals.reduce((a, b) => a + b.calories, 0));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-avera-forest">
            {t.scanner.title}
          </h1>
          <p className="text-sm text-[#54685B] mt-0.5">
            {t.scanner.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="journal-date" className="text-xs font-medium text-[#4F6356]">
            {t.common.date}
          </label>
          <input
            id="journal-date"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-1.5 text-sm bg-white border border-avera-border rounded-lg text-avera-forest font-mono"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* AI Food Scanner Panel */}
        <section className="lg:col-span-7 bg-white border border-avera-border rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-avera-forest inline-flex items-center gap-2">
              <ScanLine className="w-4 h-4 text-avera-sage-dark" />
              {t.scanner.scanCardTitle}
            </h2>
            <span className="text-xs text-[#54685B]">{t.scanner.scanCardTag}</span>
          </div>

          <form onSubmit={handleScanFood} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileChange}
                  className="hidden"
                  aria-label={t.scanner.uploadAria}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-44 border border-dashed border-[#C7D4CB] rounded-xl bg-avera-canvas hover:bg-avera-tint transition-colors flex flex-col items-center justify-center p-4 text-center overflow-hidden"
                >
                  {previewSrc ? (
                    <img
                      src={previewSrc}
                      alt={t.scanner.previewAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <>
                      <Upload className="w-6 h-6 text-[#54685B] mb-2" />
                      <span className="text-sm font-medium text-avera-forest">
                        {t.scanner.uploadPrompt}
                      </span>
                      <span className="text-xs text-[#54685B] mt-1">
                        {t.scanner.uploadHint}
                      </span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col justify-between space-y-3">
                <div>
                  <label htmlFor="scan-desc" className="block text-xs font-medium text-[#3B4F42] mb-1.5">
                    {t.scanner.descLabel}
                  </label>
                  <textarea
                    id="scan-desc"
                    rows={3}
                    value={scanDesc}
                    onChange={(e) => setScanDesc(e.target.value)}
                    placeholder={t.scanner.descPlaceholder}
                    className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest focus:outline-none focus:ring-2 focus:ring-avera-sage"
                  />
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs text-[#54685B]">{t.scanner.sampleHint}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {SAMPLE_SCAN_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => handleSelectSample(preset)}
                        className="px-2.5 py-1 text-xs font-medium bg-avera-tint hover:bg-[#DFECE2] text-[#3B4F42] rounded-md transition-colors whitespace-nowrap"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <label htmlFor="scan-meal-type" className="text-xs font-medium text-[#4F6356]">
                  {t.scanner.mealTimeLabel}
                </label>
                <select
                  id="scan-meal-type"
                  value={mealType}
                  onChange={(e) => setMealType(e.target.value as MealType)}
                  className="px-3 py-1.5 text-xs font-medium bg-white border border-avera-border rounded-lg text-avera-forest"
                >
                  {MEAL_TYPE_IDS.map((mId) => (
                    <option key={mId} value={mId}>
                      {t.mealTypes[mId]}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={scanning}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-avera-sage-dark rounded-lg hover:bg-avera-forest disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                {scanning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Camera className="w-4 h-4" />}
                {scanning ? t.scanner.scanning : t.scanner.analyzeFoodBtn}
              </button>
            </div>
          </form>

          {scanError && (
            <div className="p-3 bg-[#FDF2EE] border border-[#F1C5B7] rounded-lg text-xs text-avera-coral-dark">
              {scanError}
            </div>
          )}

          {scanResult && (
            <div className="border-t border-avera-border pt-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-avera-sage-dark font-medium">
                    {t.scanner.aiResultKicker} {scanResult.healthScore}/10
                  </p>
                  <h3 className="text-lg font-semibold text-avera-forest mt-0.5">{scanResult.name}</h3>
                  <p className="text-xs text-[#54685B]">{t.scanner.portionLabel} {scanResult.portion}</p>
                </div>
                <button
                  type="button"
                  onClick={handleSaveScannedMeal}
                  className="px-4 py-2 text-xs font-medium text-white bg-avera-forest rounded-lg hover:bg-avera-forest-hover transition-colors whitespace-nowrap shrink-0"
                >
                  {t.scanner.saveToJournal} ({t.mealTypes[mealType]})
                </button>
              </div>

              <div className="grid grid-cols-5 gap-3 py-3 border-y border-avera-border text-center">
                <div>
                  <p className="text-xs text-[#54685B]">{t.scanner.colCalories}</p>
                  <p className="text-base font-semibold font-mono tabular-nums text-avera-forest">
                    {Math.round(scanResult.calories)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#54685B]">{t.common.protein}</p>
                  <p className="text-base font-semibold font-mono tabular-nums text-avera-sage-dark">
                    {Math.round(scanResult.proteinG)}g
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#54685B]">{t.common.carbs}</p>
                  <p className="text-base font-semibold font-mono tabular-nums text-avera-forest">
                    {Math.round(scanResult.carbsG)}g
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#54685B]">{t.common.fat}</p>
                  <p className="text-base font-semibold font-mono tabular-nums text-avera-forest">
                    {Math.round(scanResult.fatG)}g
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#54685B]">{t.common.fiber}</p>
                  <p className="text-base font-semibold font-mono tabular-nums text-avera-forest">
                    {Math.round(scanResult.fiberG)}g
                  </p>
                </div>
              </div>

              <div className="space-y-1 text-xs text-[#4F6356]">
                <p>
                  <strong className="text-avera-forest">{t.scanner.detectedLabel}</strong>{' '}
                  {scanResult.ingredientsDetected.join(' · ')}
                </p>
                <p>
                  <strong className="text-avera-forest">{t.scanner.dietitianTipLabel}</strong> {scanResult.dietaryTip}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Manual Food Entry */}
        <section className="lg:col-span-5 bg-white border border-avera-border rounded-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-avera-forest inline-flex items-center gap-2">
            <Plus className="w-4 h-4 text-[#3B4F42]" />
            {t.scanner.manualTitle}
          </h2>

          <form onSubmit={handleManualSubmit} className="space-y-3">
            <div>
              <label htmlFor="manual-food-name" className="block text-xs font-medium text-[#3B4F42] mb-1">
                {t.scanner.foodNameLabel}
              </label>
              <input
                id="manual-food-name"
                type="text"
                value={manualName}
                onChange={(e) => setManualName(e.target.value)}
                placeholder={t.scanner.foodNamePlaceholder}
                className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="manual-portion" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.scanner.portionInputLabel}
                </label>
                <input
                  id="manual-portion"
                  type="text"
                  value={manualPortion}
                  onChange={(e) => setManualPortion(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
                />
              </div>
              <div>
                <label htmlFor="manual-calories" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.scanner.caloriesLabel}
                </label>
                <input
                  id="manual-calories"
                  type="number"
                  min={0}
                  max={10000}
                  value={manualCalories}
                  onChange={(e) => setManualCalories(e.target.value)}
                  placeholder="450"
                  className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <div>
                <label htmlFor="manual-protein" className="block text-xs text-[#4F6356] mb-1">
                  {t.common.protein} (g)
                </label>
                <input
                  id="manual-protein"
                  type="number"
                  min={0}
                  value={manualProtein}
                  onChange={(e) => setManualProtein(e.target.value)}
                  placeholder="28"
                  className="w-full px-2.5 py-1.5 text-sm bg-white border border-avera-border rounded-lg font-mono"
                />
              </div>
              <div>
                <label htmlFor="manual-carbs" className="block text-xs text-[#4F6356] mb-1">
                  {t.common.carbs} (g)
                </label>
                <input
                  id="manual-carbs"
                  type="number"
                  min={0}
                  value={manualCarbs}
                  onChange={(e) => setManualCarbs(e.target.value)}
                  placeholder="48"
                  className="w-full px-2.5 py-1.5 text-sm bg-white border border-avera-border rounded-lg font-mono"
                />
              </div>
              <div>
                <label htmlFor="manual-fat" className="block text-xs text-[#4F6356] mb-1">
                  {t.common.fat} (g)
                </label>
                <input
                  id="manual-fat"
                  type="number"
                  min={0}
                  value={manualFat}
                  onChange={(e) => setManualFat(e.target.value)}
                  placeholder="14"
                  className="w-full px-2.5 py-1.5 text-sm bg-white border border-avera-border rounded-lg font-mono"
                />
              </div>
              <div>
                <label htmlFor="manual-fiber" className="block text-xs text-[#4F6356] mb-1">
                  {t.common.fiber} (g)
                </label>
                <input
                  id="manual-fiber"
                  type="number"
                  min={0}
                  value={manualFiber}
                  onChange={(e) => setManualFiber(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm bg-white border border-avera-border rounded-lg font-mono"
                />
              </div>
            </div>

            {manualError && <p className="text-xs text-red-600">{manualError}</p>}

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-xs font-medium text-white bg-avera-forest rounded-lg hover:bg-avera-forest-hover transition-colors"
            >
              {t.scanner.saveManualBtn}
            </button>
          </form>
        </section>
      </div>

      {/* Daily Food Journal Table */}
      <section className="bg-white border border-avera-border rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-avera-forest">
            {t.scanner.journalTitle} ({selectedDate})
          </h2>
          <span className="text-sm font-semibold font-mono tabular-nums text-avera-forest">
            {t.scanner.totalLabel} {totalDayCalories} {t.common.kcal}
          </span>
        </div>

        {dayMeals.length === 0 ? (
          <p className="text-sm text-[#54685B] py-4">
            {t.scanner.emptyJournal.replace('{date}', selectedDate)}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-avera-border text-xs text-[#54685B]">
                  <th className="py-2.5 pr-4 font-medium">{t.scanner.colFood}</th>
                  <th className="py-2.5 px-3 font-medium">{t.scanner.colTime}</th>
                  <th className="py-2.5 px-3 font-medium text-right">{t.scanner.colCalories}</th>
                  <th className="py-2.5 px-3 font-medium text-right">{t.common.protein}</th>
                  <th className="py-2.5 px-3 font-medium text-right">{t.common.carbs}</th>
                  <th className="py-2.5 px-3 font-medium text-right">{t.common.fat}</th>
                  <th className="py-2.5 pl-3 font-medium text-right">{t.common.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-avera-border text-sm">
                {dayMeals.map((meal) => (
                  <tr key={meal.id} className="hover:bg-avera-canvas">
                    <td className="py-3 pr-4">
                      <p className="font-medium text-avera-forest">{meal.name}</p>
                      <p className="text-xs text-[#54685B]">
                        {meal.portion} ·{' '}
                        {meal.source === 'scan'
                          ? t.scanner.sourceScan
                          : meal.source === 'recipe'
                            ? t.scanner.sourceRecipe
                            : t.scanner.sourceManual}
                      </p>
                    </td>
                    <td className="py-3 px-3 text-xs text-[#4F6356] whitespace-nowrap">
                      {t.mealTypes[meal.mealType]}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums font-medium text-avera-forest">
                      {meal.calories} {t.common.kcal}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-avera-sage-dark">
                      {meal.proteinG}g
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-[#3B4F42]">
                      {meal.carbsG}g
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-[#3B4F42]">
                      {meal.fatG}g
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteMeal(meal.id)}
                        aria-label={`${t.scanner.deleteMealAria} ${meal.name}`}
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
        )}
      </section>
    </div>
  );
}
