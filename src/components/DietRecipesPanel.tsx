import React, { useMemo, useState } from 'react';
import { BookOpen, Check, Clock, Loader2, Plus, Sparkles, UtensilsCrossed } from 'lucide-react';
import { DIET_PROGRAMS, HEALTHY_RECIPES } from '../data/seedData';
import { getTranslations } from '../i18n/translations';
import type {
  ActivityLevel,
  AIDailyMenuPlan,
  DietProgramId,
  Gender,
  LanguageCode,
  MealLog,
  RecipeItem,
  UserProfile,
} from '../types/nutrition';
import { calculateDietPlan } from '../utils/nutritionMath';

interface DietRecipesPanelProps {
  todayStr: string;
  language: LanguageCode;
  profile: UserProfile;
  savedRecipes: RecipeItem[];
  onUpdateProfile: (next: UserProfile) => void;
  onAddMeal: (meal: Omit<MealLog, 'id'>) => void;
  onSaveRecipe: (recipe: RecipeItem) => void;
}

export function DietRecipesPanel({
  todayStr,
  language,
  profile,
  savedRecipes,
  onUpdateProfile,
  onAddMeal,
  onSaveRecipe,
}: DietRecipesPanelProps) {
  const t = getTranslations(language);
  const [targetWeight, setTargetWeight] = useState(String(profile.targetWeightKg));
  const [currentWeight, setCurrentWeight] = useState(String(profile.currentWeightKg));
  const [heightCm, setHeightCm] = useState(String(profile.heightCm));
  const [age, setAge] = useState(String(profile.age));
  const [gender, setGender] = useState<Gender>(profile.gender);
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(profile.activityLevel);
  const [dietProgramId, setDietProgramId] = useState<DietProgramId>(profile.dietProgramId);
  const [savedNotice, setSavedNotice] = useState(false);

  const [preferences, setPreferences] = useState('');
  const [aiMenu, setAiMenu] = useState<AIDailyMenuPlan | null>(null);
  const [menuLoading, setMenuLoading] = useState(false);
  const [menuError, setMenuError] = useState<string | null>(null);

  const [selectedRecipe, setSelectedRecipe] = useState<RecipeItem | null>(null);
  const [loggedId, setLoggedId] = useState<string | null>(null);

  const previewPlan = useMemo(() => {
    const cw = Math.max(30, Math.min(300, Number(currentWeight) || profile.currentWeightKg));
    const tw = Math.max(30, Math.min(300, Number(targetWeight) || profile.targetWeightKg));
    const h = Math.max(110, Math.min(240, Number(heightCm) || profile.heightCm));
    const a = Math.max(13, Math.min(100, Number(age) || profile.age));
    return calculateDietPlan({
      currentWeightKg: cw,
      targetWeightKg: tw,
      heightCm: h,
      age: a,
      gender,
      activityLevel,
      dietProgramId,
    });
  }, [currentWeight, targetWeight, heightCm, age, gender, activityLevel, dietProgramId, profile]);

  const handleSaveCalibration = (e: React.FormEvent) => {
    e.preventDefault();
    const cw = Number(currentWeight);
    const tw = Number(targetWeight);
    const h = Number(heightCm);
    const a = Number(age);
    if (!Number.isFinite(cw) || cw < 25 || cw > 350 || !Number.isFinite(tw) || tw < 25 || tw > 350) {
      return;
    }

    onUpdateProfile({
      ...profile,
      currentWeightKg: Number(cw.toFixed(1)),
      targetWeightKg: Number(tw.toFixed(1)),
      heightCm: Math.round(h),
      age: Math.round(a),
      gender,
      activityLevel,
      dietProgramId,
      dailyCalorieTarget: previewPlan.dailyCalorieTarget,
      proteinTargetG: previewPlan.proteinTargetG,
      carbsTargetG: previewPlan.carbsTargetG,
      fatTargetG: previewPlan.fatTargetG,
      waterTargetMl: previewPlan.waterTargetMl,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleGenerateAiMenu = async () => {
    setMenuLoading(true);
    setMenuError(null);
    try {
      const activeProg = DIET_PROGRAMS.find((p) => p.id === dietProgramId);
      const localizedProgName = t.dietPrograms[dietProgramId]?.name || activeProg?.name;
      const res = await fetch('/api/ai/meal-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: {
            ...profile,
            currentWeightKg: Number(currentWeight) || profile.currentWeightKg,
            targetWeightKg: Number(targetWeight) || profile.targetWeightKg,
            dailyCalorieTarget: previewPlan.dailyCalorieTarget,
            proteinTargetG: previewPlan.proteinTargetG,
            carbsTargetG: previewPlan.carbsTargetG,
            fatTargetG: previewPlan.fatTargetG,
          },
          dietProgramName: localizedProgName,
          preferences,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate AI daily meal plan.');
      }
      setAiMenu(data as AIDailyMenuPlan);
    } catch (err) {
      setMenuError(err instanceof Error ? err.message : 'Unable to reach AI service.');
    } finally {
      setMenuLoading(false);
    }
  };

  const handleLogRecipe = (recipe: RecipeItem) => {
    onAddMeal({
      date: todayStr,
      mealType: recipe.mealType,
      name: recipe.title,
      portion: '1 serving',
      calories: recipe.calories,
      proteinG: recipe.proteinG,
      carbsG: recipe.carbsG,
      fatG: recipe.fatG,
      fiberG: recipe.fiberG,
      source: 'recipe',
    });
    setLoggedId(recipe.id);
    setTimeout(() => setLoggedId(null), 2000);
  };

  const allRecipes = useMemo(() => {
    const map = new Map<string, RecipeItem>();
    HEALTHY_RECIPES.forEach((r) => map.set(r.id, r));
    savedRecipes.forEach((r) => {
      if (!map.has(r.id)) map.set(r.id, r);
    });
    return Array.from(map.values());
  }, [savedRecipes]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-avera-forest">
          {t.diet.title}
        </h1>
        <p className="text-sm text-[#54685B] mt-0.5">
          {t.diet.subtitle}
        </p>
      </div>

      {/* Diet Program & Target Weight Calibrator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white border border-avera-border rounded-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-avera-forest">
            {t.diet.calibratorTitle}
          </h2>

          <form onSubmit={handleSaveCalibration} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="cal-current-weight" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.diet.currentWeightLabel}
                </label>
                <input
                  id="cal-current-weight"
                  type="number"
                  step="0.1"
                  min={25}
                  max={350}
                  value={currentWeight}
                  onChange={(e) => setCurrentWeight(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg font-mono text-avera-forest"
                />
              </div>
              <div>
                <label htmlFor="cal-target-weight" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.diet.targetWeightLabel}
                </label>
                <input
                  id="cal-target-weight"
                  type="number"
                  step="0.1"
                  min={25}
                  max={350}
                  value={targetWeight}
                  onChange={(e) => setTargetWeight(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg font-mono text-avera-forest"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label htmlFor="cal-height" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.diet.heightLabel}
                </label>
                <input
                  id="cal-height"
                  type="number"
                  min={90}
                  max={250}
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  className="w-full px-2.5 py-2 text-sm bg-white border border-avera-border rounded-lg font-mono"
                />
              </div>
              <div>
                <label htmlFor="cal-age" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.diet.ageLabel}
                </label>
                <input
                  id="cal-age"
                  type="number"
                  min={13}
                  max={110}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full px-2.5 py-2 text-sm bg-white border border-avera-border rounded-lg font-mono"
                />
              </div>
              <div>
                <label htmlFor="cal-gender" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.diet.genderLabel}
                </label>
                <select
                  id="cal-gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value as Gender)}
                  className="w-full px-2.5 py-2 text-sm bg-white border border-avera-border rounded-lg"
                >
                  <option value="male">{t.genders.male}</option>
                  <option value="female">{t.genders.female}</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="cal-activity" className="block text-xs font-medium text-[#3B4F42] mb-1">
                {t.diet.activityLabel}
              </label>
              <select
                id="cal-activity"
                value={activityLevel}
                onChange={(e) => setActivityLevel(e.target.value as ActivityLevel)}
                className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg"
              >
                {(Object.keys(t.activities) as ActivityLevel[]).map((act) => (
                  <option key={act} value={act}>
                    {t.activities[act]}
                  </option>
                ))}
              </select>
            </div>

            <div className="border-t border-avera-border pt-3.5 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-[#4F6356]">
                <span>{t.diet.tdeeLabel}</span>
                <span className="font-mono tabular-nums font-medium text-avera-forest">
                  {previewPlan.tdee} {t.common.kcal}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#4F6356]">
                <span>{t.diet.programCalTarget}</span>
                <span className="font-mono tabular-nums font-semibold text-avera-sage-dark">
                  {previewPlan.dailyCalorieTarget} {t.common.kcalPerDay}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#4F6356]">
                <span>{t.diet.macroEstimate}</span>
                <span className="font-mono tabular-nums text-avera-forest">
                  {t.common.pShort} {previewPlan.proteinTargetG}g · {t.common.cShort} {previewPlan.carbsTargetG}g ·{' '}
                  {t.common.fShort} {previewPlan.fatTargetG}g
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#4F6356]">
                <span>{t.diet.etaLabel}</span>
                <span className="font-mono tabular-nums text-avera-forest">
                  {previewPlan.estimatedWeeksToGoal === 0
                    ? t.diet.atTarget
                    : `~${previewPlan.estimatedWeeksToGoal} ${t.diet.weeksSuffix} (${previewPlan.weeklyRateKg > 0 ? '+' : ''}${previewPlan.weeklyRateKg} ${t.diet.perWeek})`}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-xs font-medium text-white bg-avera-forest rounded-lg hover:bg-avera-forest-hover transition-colors"
            >
              {savedNotice ? t.diet.updatedBtn : t.diet.saveTargetBtn}
            </button>
          </form>
        </section>

        {/* Diet Programs Selector */}
        <section className="lg:col-span-7 bg-white border border-avera-border rounded-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-avera-forest">{t.diet.selectProgramTitle}</h2>
          <div className="divide-y divide-avera-border">
            {DIET_PROGRAMS.map((prog) => {
              const selected = dietProgramId === prog.id;
              const localized = t.dietPrograms[prog.id];
              return (
                <div key={prog.id} className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-avera-forest">
                        {localized?.name || prog.name}
                      </h3>
                      <span className="text-xs font-mono tabular-nums text-[#54685B]">
                        {prog.macroSplit.proteinPct}% {t.common.pShort} · {prog.macroSplit.carbsPct}% {t.common.cShort} ·{' '}
                        {prog.macroSplit.fatPct}% {t.common.fShort}
                      </span>
                    </div>
                    <p className="text-xs text-[#4F6356]">{localized?.tagline || prog.tagline}</p>
                    <p className="text-xs text-[#54685B]">
                      {t.diet.suitableFor} {localized?.recommendedFor || prog.recommendedFor}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDietProgramId(prog.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-avera-sage-dark text-white'
                        : 'bg-avera-tint text-[#3B4F42] hover:bg-[#DFECE2]'
                    }`}
                  >
                    {selected ? t.diet.selected : t.diet.choose}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* AI Daily Menu Recommendation based on Target Weight */}
      <section className="bg-white border border-avera-border rounded-xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-avera-forest inline-flex items-center gap-2">
              <UtensilsCrossed className="w-4 h-4 text-avera-sage-dark" />
              {t.diet.aiMenuTitle}
            </h2>
            <p className="text-xs text-[#54685B]">
              {t.diet.aiMenuSubtitle} {previewPlan.dailyCalorieTarget} {t.common.kcalPerDay}.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <input
              type="text"
              value={preferences}
              onChange={(e) => setPreferences(e.target.value)}
              placeholder={t.diet.preferencesPlaceholder}
              aria-label={t.diet.preferencesAria}
              className="px-3 py-2 text-xs bg-white border border-avera-border rounded-lg text-avera-forest min-w-[240px]"
            />
            <button
              type="button"
              onClick={handleGenerateAiMenu}
              disabled={menuLoading}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-white bg-avera-sage-dark rounded-lg hover:bg-avera-forest disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              {menuLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {menuLoading ? t.diet.generatingMenu : t.diet.generateMenuBtn}
            </button>
          </div>
        </div>

        {menuError && (
          <div className="p-3 bg-[#FDF2EE] border border-[#F1C5B7] rounded-lg text-xs text-avera-coral-dark">
            {menuError}
          </div>
        )}

        {aiMenu && (
          <div className="border-t border-avera-border pt-5 space-y-5">
            <p className="text-sm text-[#3B4F42]">
              <strong className="text-avera-forest">
                {t.diet.menuStrategy} ({aiMenu.targetCalories} {t.common.kcal}):
              </strong>{' '}
              {aiMenu.goalSummary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {aiMenu.meals.map((m, idx) => (
                <div key={idx} className="border border-avera-border rounded-xl p-4 flex flex-col justify-between space-y-3 bg-avera-canvas">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-avera-sage-dark">
                      {t.mealTypes[m.mealType] ?? m.mealType} · {m.calories} {t.common.kcal}
                    </p>
                    <h3 className="text-sm font-semibold text-avera-forest">{m.title}</h3>
                    <p className="text-xs text-[#54685B]">{m.portion}</p>
                    <p className="text-xs font-mono tabular-nums text-[#3B4F42]">
                      {t.common.pShort} {m.proteinG}g · {t.common.cShort} {m.carbsG}g · {t.common.fShort} {m.fatG}g
                    </p>
                    <p className="text-xs text-[#4F6356] leading-relaxed">{m.whyItFits}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onAddMeal({
                        date: todayStr,
                        mealType: m.mealType,
                        name: m.title,
                        portion: m.portion,
                        calories: m.calories,
                        proteinG: m.proteinG,
                        carbsG: m.carbsG,
                        fatG: m.fatG,
                        fiberG: 6,
                        source: 'recipe',
                      })
                    }
                    className="w-full py-1.5 px-3 text-xs font-medium text-avera-forest bg-white border border-avera-border hover:bg-avera-tint rounded-lg transition-colors"
                  >
                    {t.diet.logThisMenu}
                  </button>
                </div>
              ))}
            </div>

            {/* Generated Recipe Highlight */}
            <div className="border border-avera-border rounded-xl p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-[#54685B]">
                    {t.diet.aiRecipeTag} · {aiMenu.generatedRecipe.prepMinutes} {t.common.minutes} ·{' '}
                    {aiMenu.generatedRecipe.calories} {t.common.kcal}
                  </p>
                  <h3 className="text-base font-semibold text-avera-forest">
                    {aiMenu.generatedRecipe.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSaveRecipe({
                      id: `ai-rec-${Date.now()}`,
                      title: aiMenu.generatedRecipe.title,
                      mealType: aiMenu.generatedRecipe.mealType,
                      prepMinutes: aiMenu.generatedRecipe.prepMinutes,
                      calories: aiMenu.generatedRecipe.calories,
                      proteinG: aiMenu.generatedRecipe.proteinG,
                      carbsG: aiMenu.generatedRecipe.carbsG,
                      fatG: aiMenu.generatedRecipe.fatG,
                      fiberG: 7,
                      summary: aiMenu.generatedRecipe.summary,
                      ingredients: aiMenu.generatedRecipe.ingredients,
                      steps: aiMenu.generatedRecipe.steps,
                      dietFit: [dietProgramId],
                    });
                  }}
                  className="px-3.5 py-2 text-xs font-medium text-white bg-avera-forest rounded-lg hover:bg-avera-forest-hover transition-colors whitespace-nowrap self-start"
                >
                  {t.diet.saveToBook}
                </button>
              </div>
              <p className="text-xs text-[#4F6356]">{aiMenu.generatedRecipe.summary}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#3B4F42] pt-1">
                <div>
                  <p className="font-semibold text-avera-forest mb-1">{t.diet.ingredientsLabel}</p>
                  <ul className="list-disc list-inside space-y-0.5">
                    {aiMenu.generatedRecipe.ingredients.map((ing, i) => (
                      <li key={i}>{ing}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-avera-forest mb-1">{t.diet.stepsLabel}</p>
                  <ol className="list-decimal list-inside space-y-0.5">
                    {aiMenu.generatedRecipe.steps.map((st, i) => (
                      <li key={i}>{st}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Healthy Diet Recipe Book */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-avera-forest inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-avera-sage-dark" />
            {t.diet.recipeBookTitle}
          </h2>
          <span className="text-xs text-[#54685B]">
            {allRecipes.length} {t.diet.recipesAvailable}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {allRecipes.map((recipe) => {
            const isLogged = loggedId === recipe.id;
            return (
              <article
                key={recipe.id}
                className="bg-white border border-avera-border rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {recipe.imageUrl ? (
                    <div className="h-44 bg-avera-tint overflow-hidden">
                      <img
                        src={recipe.imageUrl}
                        alt={recipe.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-28 bg-avera-canvas border-b border-avera-border p-4 flex items-end justify-between">
                      <span className="text-xs font-medium text-avera-sage-dark">
                        {t.mealTypes[recipe.mealType]}
                      </span>
                      <span className="text-xs font-mono tabular-nums text-[#54685B]">
                        {recipe.prepMinutes} {t.common.minutes}
                      </span>
                    </div>
                  )}

                  <div className="p-5 space-y-2">
                    <p className="text-xs text-[#54685B]">
                      {t.mealTypes[recipe.mealType]} · <Clock className="w-3 h-3 inline" /> {recipe.prepMinutes}{' '}
                      {t.common.min} · {recipe.calories} {t.common.kcal}
                    </p>
                    <h3 className="text-base font-semibold text-avera-forest">{recipe.title}</h3>
                    <p className="text-xs text-[#4F6356] leading-relaxed">{recipe.summary}</p>
                    <p className="text-xs font-mono tabular-nums text-[#3B4F42] pt-1">
                      {t.common.protein} {recipe.proteinG}g · {t.common.carbs} {recipe.carbsG}g ·{' '}
                      {t.common.fat} {recipe.fatG}g
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRecipe(recipe)}
                    className="flex-1 py-2 px-3 text-xs font-medium text-[#3B4F42] bg-avera-tint hover:bg-[#DFECE2] rounded-lg transition-colors"
                  >
                    {t.diet.viewRecipeBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLogRecipe(recipe)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-medium text-white bg-avera-sage-dark hover:bg-avera-forest rounded-lg transition-colors"
                  >
                    {isLogged ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    {isLogged ? t.diet.loggedBtn : t.diet.logMealBtn}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Recipe Detail Dialog */}
      {selectedRecipe && (
        <div
          className="fixed inset-0 z-50 bg-[#1A2A20]/55 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="recipe-modal-title"
        >
          <div className="bg-white border border-avera-border rounded-xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#54685B]">
                  {t.mealTypes[selectedRecipe.mealType]} · {selectedRecipe.prepMinutes} {t.common.minutes} ·{' '}
                  {selectedRecipe.calories} {t.common.kcal}
                </p>
                <h3 id="recipe-modal-title" className="text-lg font-semibold text-avera-forest mt-0.5">
                  {selectedRecipe.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRecipe(null)}
                className="px-3 py-1 text-xs font-medium text-[#4F6356] hover:text-avera-forest bg-avera-tint rounded-lg"
              >
                {t.common.close}
              </button>
            </div>

            <p className="text-sm text-[#4F6356]">{selectedRecipe.summary}</p>
            <div className="p-3 bg-avera-canvas border border-avera-border rounded-lg text-xs font-mono tabular-nums text-avera-forest flex justify-between">
              <span>{t.common.protein} {selectedRecipe.proteinG}g</span>
              <span>{t.common.carbs} {selectedRecipe.carbsG}g</span>
              <span>{t.common.fat} {selectedRecipe.fatG}g</span>
              <span>{t.common.fiber} {selectedRecipe.fiberG}g</span>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-avera-forest">{t.diet.ingredientsLabel}</h4>
              <ul className="list-disc list-inside text-sm text-[#3B4F42] space-y-1">
                {selectedRecipe.ingredients.map((ing, i) => (
                  <li key={i}>{ing}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-avera-forest">{t.diet.recipeStepsHeading}</h4>
              <ol className="list-decimal list-inside text-sm text-[#3B4F42] space-y-1.5">
                {selectedRecipe.steps.map((st, i) => (
                  <li key={i}>{st}</li>
                ))}
              </ol>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  handleLogRecipe(selectedRecipe);
                  setSelectedRecipe(null);
                }}
                className="px-4 py-2 text-xs font-medium text-white bg-avera-sage-dark hover:bg-avera-forest rounded-lg"
              >
                {t.diet.logTodayBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
