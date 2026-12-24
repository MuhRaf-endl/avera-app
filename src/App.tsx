import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  Activity,
  Bell,
  Camera,
  Globe,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Scale,
  UserCheck,
  UserPlus,
  Utensils,
  X,
} from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AveraLogo } from './components/AveraLogo';
import { AuthAccountModal, type AuthModalMode } from './components/AuthAccountModal';
import { OverviewPanel } from './components/OverviewPanel';
import { FoodScannerJournal } from './components/FoodScannerJournal';
import { WorkoutProgramsPanel } from './components/WorkoutProgramsPanel';
import { DietRecipesPanel } from './components/DietRecipesPanel';
import { RemindersView } from './components/RemindersView';
import { WeightAnalyticsView } from './components/WeightAnalyticsView';
import { createInitialSeedData } from './data/seedData';
import { getTranslations, LANGUAGE_OPTIONS } from './i18n/translations';
import {
  addMealToFirestore,
  addWeightLogToFirestore,
  addWorkoutToFirestore,
  auth,
  deleteMealFromFirestore,
  deleteReminderFromFirestore,
  deleteWorkoutFromFirestore,
  ensureUserProfileDoc,
  fetchUserCollections,
  saveRecipeToFirestore,
  saveReminderToFirestore,
  saveUserProfileDoc,
  signOutAccount,
  updateReminderToggleInFirestore,
} from './firebase';
import type {
  Horizon,
  LanguageCode,
  MealLog,
  RecipeItem,
  ReminderItem,
  UserProfile,
  WeightLog,
  WorkoutLog,
} from './types/nutrition';
import { aggregateHorizonMetrics, getLocalDateStr } from './utils/nutritionMath';

type TabId = 'overview' | 'scanner' | 'workouts' | 'diet' | 'reminders' | 'analytics';

const STORAGE_KEY = 'nouriva_state_v1';
const LANG_STORAGE_KEY = 'nouriva_lang_v1';
const SUPPORTED_LANGUAGES: LanguageCode[] = ['id', 'en', 'ms', 'es', 'ja'];

interface PersistedState {
  profile: UserProfile;
  meals: MealLog[];
  workouts: WorkoutLog[];
  weightLogs: WeightLog[];
  reminders: ReminderItem[];
  savedRecipes: RecipeItem[];
  waterByDate: Record<string, number>;
}

function isSupportedLanguage(val: unknown): val is LanguageCode {
  return typeof val === 'string' && SUPPORTED_LANGUAGES.includes(val as LanguageCode);
}

function loadInitialLanguage(fallbackProfileLang?: LanguageCode): LanguageCode {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isSupportedLanguage(stored)) return stored;
  } catch {
    // ignore storage errors
  }
  if (isSupportedLanguage(fallbackProfileLang)) return fallbackProfileLang;
  return 'id';
}

function loadInitialLocalState(todayStr: string): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      if (parsed && parsed.profile && Array.isArray(parsed.meals)) {
        return {
          ...parsed,
          waterByDate: parsed.waterByDate || { [todayStr]: 1500 },
        };
      }
    }
  } catch {
    // ignore corrupted local storage and re-seed
  }
  const seed = createInitialSeedData(todayStr);
  return {
    ...seed,
    waterByDate: { [todayStr]: 1500 },
  };
}

function NourivaAppContent() {
  const todayStr = useMemo(() => getLocalDateStr(), []);
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [horizon, setHorizon] = useState<Horizon>('week');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [state, setState] = useState<PersistedState>(() => loadInitialLocalState(todayStr));
  const [language, setLanguage] = useState<LanguageCode>(() =>
    loadInitialLanguage(state.profile.preferredLanguage),
  );
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authMessage, setAuthMessage] = useState<string | null>(null);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('login');

  const t = useMemo(() => getTranslations(language), [language]);
  const isCloudSyncReady = Boolean(firebaseUser && firebaseUser.emailVerified);

  const navItems: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] =
    useMemo(
      () => [
        { id: 'overview', label: t.nav.overview, icon: LayoutDashboard },
        { id: 'scanner', label: t.nav.scanner, icon: Camera },
        { id: 'workouts', label: t.nav.workouts, icon: Activity },
        { id: 'diet', label: t.nav.diet, icon: Utensils },
        { id: 'reminders', label: t.nav.reminders, icon: Bell },
        { id: 'analytics', label: t.nav.analytics, icon: Scale },
      ],
      [t],
    );

  // Sync document language and title with active locale
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.meta.title;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language, t.meta.title]);

  // Persist local state reliably across reloads
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const syncUserFromFirestore = async (user: User) => {
    if (!user.emailVerified) return;
    try {
      const remoteProfile = await ensureUserProfileDoc(user.uid, {
        ...state.profile,
        uid: user.uid,
        displayName: user.displayName || state.profile.displayName,
        email: user.email || state.profile.email || undefined,
        preferredLanguage: language,
      });
      const collections = await fetchUserCollections(user.uid);
      setState((prev) => ({
        ...prev,
        profile: remoteProfile,
        meals: collections.meals.length ? collections.meals : prev.meals,
        workouts: collections.workouts.length ? collections.workouts : prev.workouts,
        weightLogs: collections.weightLogs.length ? collections.weightLogs : prev.weightLogs,
        reminders: collections.reminders.length ? collections.reminders : prev.reminders,
        savedRecipes: collections.savedRecipes.length ? collections.savedRecipes : prev.savedRecipes,
      }));
      if (isSupportedLanguage(remoteProfile.preferredLanguage)) {
        try {
          if (!window.localStorage.getItem(LANG_STORAGE_KEY)) {
            setLanguage(remoteProfile.preferredLanguage);
          }
        } catch {
          // ignore
        }
      }
    } catch (err) {
      setAuthMessage(err instanceof Error ? err.message : 'Cloud sync failed.');
    }
  };

  // Listen to Firebase Auth state & hydrate verified user data from Firestore
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (!user || !user.emailVerified) return;
      await syncUserFromFirestore(user);
    });
    return unsub;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const aggregate = useMemo(
    () =>
      aggregateHorizonMetrics({
        horizon,
        todayStr,
        profile: state.profile,
        meals: state.meals,
        workouts: state.workouts,
        weightLogs: state.weightLogs,
        localeLabels: {
          today: t.common.today,
          weekdaysShort: t.weekdaysShort,
          monthsShort: t.monthsShort,
          mealSlots: {
            breakfast: t.mealTypes.breakfast,
            lunch: t.mealTypes.lunch,
            dinner: t.mealTypes.dinner,
            snack: t.mealTypes.snack,
          },
        },
      }),
    [horizon, todayStr, state.profile, state.meals, state.workouts, state.weightLogs, t],
  );

  const todayMeals = useMemo(
    () => state.meals.filter((m) => m.date === todayStr),
    [state.meals, todayStr],
  );
  const todayWorkouts = useMemo(
    () => state.workouts.filter((w) => w.date === todayStr),
    [state.workouts, todayStr],
  );
  const todayWaterMl = state.waterByDate[todayStr] ?? 0;

  const handleLanguageChange = (nextLang: LanguageCode) => {
    setLanguage(nextLang);
    setState((prev) => {
      const updatedProfile: UserProfile = {
        ...prev.profile,
        preferredLanguage: nextLang,
      };
      if (firebaseUser && firebaseUser.emailVerified) {
        saveUserProfileDoc(firebaseUser.uid, updatedProfile).catch((e) => setAuthMessage(String(e)));
      }
      return { ...prev, profile: updatedProfile };
    });
  };

  const openAuthModal = (mode: AuthModalMode) => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
    setMobileMenuOpen(false);
  };

  const handleApplyRegisteredProfile = (
    nextProfile: UserProfile,
    meta: { isLocalFallback?: boolean },
  ) => {
    setState((prev) => {
      const existingTodayLog = prev.weightLogs.find((w) => w.date === todayStr);
      const nextWeightLogs = existingTodayLog
        ? prev.weightLogs.map((w) =>
            w.id === existingTodayLog.id ? { ...w, weightKg: nextProfile.currentWeightKg } : w,
          )
        : [
            ...prev.weightLogs,
            {
              id: `wl-reg-${Date.now()}`,
              date: todayStr,
              weightKg: nextProfile.currentWeightKg,
              note: t.charts.weightNoteDefault,
            },
          ];
      return {
        ...prev,
        profile: nextProfile,
        weightLogs: nextWeightLogs,
      };
    });
    if (!meta.isLocalFallback && auth.currentUser?.emailVerified) {
      saveUserProfileDoc(auth.currentUser.uid, nextProfile).catch((e) => setAuthMessage(String(e)));
    }
  };

  const handleUserRefreshed = (refreshedUser: User | null) => {
    setFirebaseUser(refreshedUser);
    if (refreshedUser && refreshedUser.emailVerified) {
      syncUserFromFirestore(refreshedUser).catch((e) => setAuthMessage(String(e)));
    }
  };

  // State mutations with seamless Firestore sync when authenticated & email-verified
  const handleAddMeal = (mealInput: Omit<MealLog, 'id'>) => {
    const newMeal: MealLog = {
      ...mealInput,
      id: `meal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setState((prev) => ({ ...prev, meals: [newMeal, ...prev.meals] }));
    if (isCloudSyncReady && firebaseUser) {
      addMealToFirestore(firebaseUser.uid, newMeal).catch((e) => setAuthMessage(String(e)));
    }
  };

  const handleDeleteMeal = (id: string) => {
    setState((prev) => ({ ...prev, meals: prev.meals.filter((m) => m.id !== id) }));
    if (isCloudSyncReady && firebaseUser) {
      deleteMealFromFirestore(firebaseUser.uid, id).catch((e) => setAuthMessage(String(e)));
    }
  };

  const handleAddWorkout = (woInput: Omit<WorkoutLog, 'id'>) => {
    const newWorkout: WorkoutLog = {
      ...woInput,
      id: `wo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setState((prev) => ({ ...prev, workouts: [newWorkout, ...prev.workouts] }));
    if (isCloudSyncReady && firebaseUser) {
      addWorkoutToFirestore(firebaseUser.uid, newWorkout).catch((e) => setAuthMessage(String(e)));
    }
  };

  const handleDeleteWorkout = (id: string) => {
    setState((prev) => ({ ...prev, workouts: prev.workouts.filter((w) => w.id !== id) }));
    if (isCloudSyncReady && firebaseUser) {
      deleteWorkoutFromFirestore(firebaseUser.uid, id).catch((e) => setAuthMessage(String(e)));
    }
  };

  const handleAddWeightLog = (entry: Omit<WeightLog, 'id'>) => {
    const newLog: WeightLog = {
      ...entry,
      id: `wl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setState((prev) => {
      const updatedProfile: UserProfile = {
        ...prev.profile,
        currentWeightKg: newLog.weightKg,
      };
      if (isCloudSyncReady && firebaseUser) {
        addWeightLogToFirestore(firebaseUser.uid, newLog).catch((e) => setAuthMessage(String(e)));
        saveUserProfileDoc(firebaseUser.uid, updatedProfile).catch((e) => setAuthMessage(String(e)));
      }
      return {
        ...prev,
        profile: updatedProfile,
        weightLogs: [...prev.weightLogs, newLog],
      };
    });
  };

  const handleUpdateProfile = (nextProfile: UserProfile) => {
    const withLang: UserProfile = {
      ...nextProfile,
      preferredLanguage: nextProfile.preferredLanguage ?? language,
    };
    setState((prev) => ({ ...prev, profile: withLang }));
    if (isCloudSyncReady && firebaseUser) {
      saveUserProfileDoc(firebaseUser.uid, withLang).catch((e) => setAuthMessage(String(e)));
    }
  };

  const handleAddReminder = (remInput: Omit<ReminderItem, 'id'>) => {
    const newRem: ReminderItem = {
      ...remInput,
      id: `rem-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setState((prev) => ({ ...prev, reminders: [...prev.reminders, newRem] }));
    if (isCloudSyncReady && firebaseUser) {
      saveReminderToFirestore(firebaseUser.uid, newRem).catch((e) => setAuthMessage(String(e)));
    }
  };

  const handleToggleReminder = (id: string) => {
    setState((prev) => {
      const nextReminders = prev.reminders.map((r) =>
        r.id === id ? { ...r, enabled: !r.enabled } : r,
      );
      const changed = nextReminders.find((r) => r.id === id);
      if (isCloudSyncReady && firebaseUser && changed) {
        updateReminderToggleInFirestore(firebaseUser.uid, changed).catch((e) =>
          setAuthMessage(String(e)),
        );
      }
      return { ...prev, reminders: nextReminders };
    });
  };

  const handleDeleteReminder = (id: string) => {
    setState((prev) => ({
      ...prev,
      reminders: prev.reminders.filter((r) => r.id !== id),
    }));
    if (isCloudSyncReady && firebaseUser) {
      deleteReminderFromFirestore(firebaseUser.uid, id).catch((e) => setAuthMessage(String(e)));
    }
  };

  const handleSaveRecipe = (recipe: RecipeItem) => {
    setState((prev) => ({
      ...prev,
      savedRecipes: [recipe, ...prev.savedRecipes.filter((r) => r.id !== recipe.id)],
    }));
    if (isCloudSyncReady && firebaseUser) {
      saveRecipeToFirestore(firebaseUser.uid, recipe).catch((e) => setAuthMessage(String(e)));
    }
  };

  const handleAddWater = (deltaMl: number) => {
    setState((prev) => {
      const current = prev.waterByDate[todayStr] ?? 0;
      const next = Math.max(0, Math.min(8000, current + deltaMl));
      return {
        ...prev,
        waterByDate: { ...prev.waterByDate, [todayStr]: next },
      };
    });
  };

  const handleSignOut = async () => {
    setAuthMessage(null);
    await signOutAccount();
  };

  const activeNav = navItems.find((n) => n.id === activeTab);
  const displayName = firebaseUser?.displayName || state.profile.displayName;
  const syncStatusText = isCloudSyncReady
    ? t.sidebar.cloudActive
    : firebaseUser
      ? t.sidebar.cloudPendingVerification
      : t.sidebar.localActive;

  return (
    <div className="min-h-screen bg-avera-canvas text-[#1F3226] flex flex-col md:flex-row">
      {/* Desktop Sidebar (256px) */}
      <aside className="hidden md:flex md:w-64 md:shrink-0 md:flex-col md:sticky md:top-0 md:h-screen bg-white border-r border-avera-border justify-between">
        <div className="p-6 space-y-8">
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('overview');
            }}
            className="block whitespace-nowrap focus:outline-none"
          >
            <AveraLogo variant="icon-sage" size={38} showWordmark subtitle="AI Nutrition & Fitness" />
          </a>

          <nav aria-label={t.nav.studioLabel} className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-avera-tint text-avera-forest'
                      : 'text-[#4F6356] hover:bg-avera-canvas hover:text-avera-forest'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-avera-sage-dark' : 'text-[#839689]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Account & Sync Footer */}
        <div className="p-5 border-t border-avera-border space-y-3">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-avera-forest truncate">{displayName}</p>
            <p className="text-xs text-[#54685B] truncate">{syncStatusText}</p>
          </div>

          {authReady && (
            firebaseUser ? (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => openAuthModal('account')}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-avera-forest bg-avera-tint hover:bg-[#DFECE2] rounded-lg transition-colors"
                >
                  <UserCheck className="w-3.5 h-3.5 text-avera-sage-dark" />
                  {t.sidebar.manageAccount}
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-1.5 text-xs font-medium text-[#4F6356] hover:text-avera-forest hover:bg-avera-canvas rounded-lg transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  {t.sidebar.signOut}
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => openAuthModal('login')}
                    className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-medium text-white bg-avera-forest hover:bg-avera-forest-hover rounded-lg transition-colors whitespace-nowrap"
                  >
                    <LogIn className="w-3.5 h-3.5 shrink-0" />
                    {t.header.login}
                  </button>
                  <button
                    type="button"
                    onClick={() => openAuthModal('register')}
                    className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-medium text-avera-forest bg-avera-tint border border-avera-border hover:bg-[#DFECE2] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <UserPlus className="w-3.5 h-3.5 shrink-0" />
                    {t.header.register}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => openAuthModal('account')}
                  className="w-full text-center py-1 text-xs font-medium text-[#54685B] hover:text-avera-forest transition-colors"
                >
                  {t.sidebar.manageAccount}
                </button>
              </div>
            )
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract: Breadcrumb left + language, account & primary action right */}
        <header className="bg-white border-b border-avera-border px-4 sm:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={t.nav.openMenuAria}
              className="md:hidden p-2 -ml-1 text-[#4F6356] hover:text-avera-forest rounded-lg shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <span className="md:hidden inline-flex items-center shrink-0">
              <AveraLogo variant="icon-sage" size={28} showWordmark />
            </span>
            <span className="hidden md:inline text-sm text-[#54685B] whitespace-nowrap truncate">
              {t.nav.studioLabel} / <strong className="font-medium text-avera-forest">{activeNav?.label}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="hidden lg:inline text-xs font-mono tabular-nums text-[#54685B] whitespace-nowrap">
              {t.header.targetPrefix} {state.profile.dailyCalorieTarget} {t.header.kcalPerDay}
            </span>

            {/* Multi-language Selector */}
            <div className="inline-flex items-center gap-1 bg-avera-canvas border border-avera-border rounded-lg px-2 py-1.5 shrink-0">
              <Globe className="w-3.5 h-3.5 text-avera-sage-dark shrink-0" aria-hidden="true" />
              <label htmlFor="header-lang-select" className="sr-only">
                {t.header.languageLabel}
              </label>
              <select
                id="header-lang-select"
                aria-label={t.header.languageLabel}
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value as LanguageCode)}
                className="bg-transparent text-xs font-medium text-avera-forest focus:outline-none max-w-[96px] sm:max-w-none cursor-pointer"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.nativeLabel}
                  </option>
                ))}
              </select>
            </div>

            {firebaseUser ? (
              <button
                type="button"
                onClick={() => openAuthModal('account')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-avera-forest bg-avera-tint hover:bg-[#DFECE2] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <UserCheck className="w-3.5 h-3.5 text-avera-sage-dark shrink-0" />
                <span className="max-w-[84px] truncate">{t.header.account}</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="hidden sm:inline-flex items-center px-3 py-1.5 text-xs font-medium text-avera-forest bg-avera-tint hover:bg-[#DFECE2] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {t.header.login}
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal('register')}
                  className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-avera-forest bg-white border border-avera-border hover:bg-avera-canvas rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {t.header.register}
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setActiveTab('scanner')}
              className="hidden sm:inline-flex px-3.5 py-1.5 text-xs font-medium text-white bg-avera-sage-dark rounded-lg hover:bg-avera-forest transition-colors whitespace-nowrap shrink-0"
            >
              {t.header.scanFood}
            </button>
          </div>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav aria-label={t.nav.studioLabel} className="md:hidden bg-white border-b border-avera-border px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg ${
                    isActive ? 'bg-avera-tint text-avera-forest' : 'text-[#4F6356]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-avera-sage-dark' : ''}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="pt-3 mt-2 border-t border-avera-border space-y-2">
              <div className="px-2">
                <p className="text-xs font-semibold text-avera-forest truncate">{displayName}</p>
                <p className="text-xs text-[#54685B] truncate">{syncStatusText}</p>
              </div>
              {firebaseUser ? (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => openAuthModal('account')}
                    className="py-2 px-3 text-xs font-medium text-avera-forest bg-avera-tint rounded-lg"
                  >
                    {t.sidebar.manageAccount}
                  </button>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="py-2 px-3 text-xs font-medium text-[#4F6356] bg-white border border-avera-border rounded-lg"
                  >
                    {t.sidebar.signOut}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => openAuthModal('login')}
                    className="py-2 px-3 text-xs font-medium text-white bg-avera-forest rounded-lg"
                  >
                    {t.header.login}
                  </button>
                  <button
                    type="button"
                    onClick={() => openAuthModal('register')}
                    className="py-2 px-3 text-xs font-medium text-avera-forest bg-avera-tint border border-avera-border rounded-lg"
                  >
                    {t.header.register}
                  </button>
                </div>
              )}
            </div>
          </nav>
        )}

        {authMessage && (
          <div className="mx-4 sm:mx-8 mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 flex items-center justify-between gap-2">
            <span>{authMessage}</span>
            <button
              type="button"
              onClick={() => setAuthMessage(null)}
              className="font-medium underline shrink-0"
            >
              {t.common.close}
            </button>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto">
          {activeTab === 'overview' && (
            <OverviewPanel
              todayStr={todayStr}
              language={language}
              horizon={horizon}
              onHorizonChange={setHorizon}
              profile={state.profile}
              aggregate={aggregate}
              todayMeals={todayMeals}
              todayWorkouts={todayWorkouts}
              weightLogs={state.weightLogs}
              waterMl={todayWaterMl}
              onAddWater={handleAddWater}
              onNavigate={setActiveTab}
              onSaveSuggestedReminder={handleAddReminder}
            />
          )}

          {activeTab === 'scanner' && (
            <FoodScannerJournal
              todayStr={todayStr}
              language={language}
              meals={state.meals}
              onAddMeal={handleAddMeal}
              onDeleteMeal={handleDeleteMeal}
            />
          )}

          {activeTab === 'workouts' && (
            <WorkoutProgramsPanel
              todayStr={todayStr}
              language={language}
              currentWeightKg={state.profile.currentWeightKg}
              workouts={state.workouts}
              onAddWorkout={handleAddWorkout}
              onDeleteWorkout={handleDeleteWorkout}
            />
          )}

          {activeTab === 'diet' && (
            <DietRecipesPanel
              todayStr={todayStr}
              language={language}
              profile={state.profile}
              savedRecipes={state.savedRecipes}
              onUpdateProfile={handleUpdateProfile}
              onAddMeal={handleAddMeal}
              onSaveRecipe={handleSaveRecipe}
            />
          )}

          {activeTab === 'reminders' && (
            <RemindersView
              language={language}
              profile={state.profile}
              reminders={state.reminders}
              onAddReminder={handleAddReminder}
              onToggleReminder={handleToggleReminder}
              onDeleteReminder={handleDeleteReminder}
            />
          )}

          {activeTab === 'analytics' && (
            <WeightAnalyticsView
              todayStr={todayStr}
              language={language}
              horizon={horizon}
              onHorizonChange={setHorizon}
              profile={state.profile}
              aggregate={aggregate}
              weightLogs={state.weightLogs}
              onAddWeightLog={handleAddWeightLog}
            />
          )}
        </main>
      </div>

      <AuthAccountModal
        open={authModalOpen}
        initialMode={authModalMode}
        language={language}
        profile={state.profile}
        firebaseUser={firebaseUser}
        onClose={() => setAuthModalOpen(false)}
        onLanguageChange={handleLanguageChange}
        onApplyRegisteredProfile={handleApplyRegisteredProfile}
        onUpdateProfile={handleUpdateProfile}
        onSignOut={handleSignOut}
        onUserRefreshed={handleUserRefreshed}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <NourivaAppContent />
    </ErrorBoundary>
  );
}
