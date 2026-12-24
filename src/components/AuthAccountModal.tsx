import React, { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  Loader2,
  LogIn,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { DIET_PROGRAMS } from '../data/seedData';
import { AveraLogo } from './AveraLogo';
import { getTranslations, LANGUAGE_OPTIONS } from '../i18n/translations';
import {
  refreshAuthUser,
  registerWithEmail,
  resendVerificationEmail,
  resetPasswordWithEmail,
  signInWithEmail,
  signInWithGoogle,
} from '../firebase';
import type {
  ActivityLevel,
  DietProgramId,
  Gender,
  LanguageCode,
  UserProfile,
} from '../types/nutrition';
import {
  getPasswordStrength,
  isValidEmail,
  localizeAuthError,
  validateLoginInput,
  validateRegistrationInput,
} from '../utils/authValidation';
import { calculateDietPlan } from '../utils/nutritionMath';

export type AuthModalMode = 'login' | 'register' | 'reset' | 'account';

interface AuthAccountModalProps {
  open: boolean;
  initialMode: AuthModalMode;
  language: LanguageCode;
  profile: UserProfile;
  firebaseUser: User | null;
  onClose: () => void;
  onLanguageChange: (lang: LanguageCode) => void;
  onApplyRegisteredProfile: (nextProfile: UserProfile, meta: { isLocalFallback?: boolean }) => void;
  onUpdateProfile: (nextProfile: UserProfile) => void;
  onSignOut: () => Promise<void>;
  onUserRefreshed: (user: User | null) => void;
}

export function AuthAccountModal({
  open,
  initialMode,
  language,
  profile,
  firebaseUser,
  onClose,
  onLanguageChange,
  onApplyRegisteredProfile,
  onUpdateProfile,
  onSignOut,
  onUserRefreshed,
}: AuthAccountModalProps) {
  const t = getTranslations(language);
  const [mode, setMode] = useState<AuthModalMode>(initialMode);

  // Login form state
  const [loginEmail, setLoginEmail] = useState(profile.email ?? '');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPwd, setShowLoginPwd] = useState(false);

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showRegPwd, setShowRegPwd] = useState(false);
  const [regLang, setRegLang] = useState<LanguageCode>(language);
  const [regCurrentWeight, setRegCurrentWeight] = useState(String(profile.currentWeightKg));
  const [regTargetWeight, setRegTargetWeight] = useState(String(profile.targetWeightKg));
  const [regHeight, setRegHeight] = useState(String(profile.heightCm));
  const [regAge, setRegAge] = useState(String(profile.age));
  const [regGender, setRegGender] = useState<Gender>(profile.gender);
  const [regActivity, setRegActivity] = useState<ActivityLevel>(profile.activityLevel);
  const [regDietId, setRegDietId] = useState<DietProgramId>(profile.dietProgramId);

  // Reset form state
  const [resetEmail, setResetEmail] = useState('');

  // Account edit state
  const [editName, setEditName] = useState(profile.displayName);
  const [editCurrentWeight, setEditCurrentWeight] = useState(String(profile.currentWeightKg));
  const [editTargetWeight, setEditTargetWeight] = useState(String(profile.targetWeightKg));
  const [editDietId, setEditDietId] = useState<DietProgramId>(profile.dietProgramId);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setErrorMsg(null);
    setInfoMsg(null);
    setRegLang(language);
    setEditName(profile.displayName);
    setEditCurrentWeight(String(profile.currentWeightKg));
    setEditTargetWeight(String(profile.targetWeightKg));
    setEditDietId(profile.dietProgramId);
  }, [open, initialMode, language, profile]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const regPlanPreview = useMemo(() => {
    const cw = Math.max(25, Math.min(350, Number(regCurrentWeight) || 70));
    const tw = Math.max(25, Math.min(350, Number(regTargetWeight) || 65));
    const h = Math.max(90, Math.min(250, Number(regHeight) || 170));
    const a = Math.max(13, Math.min(110, Number(regAge) || 28));
    return calculateDietPlan({
      currentWeightKg: cw,
      targetWeightKg: tw,
      heightCm: h,
      age: a,
      gender: regGender,
      activityLevel: regActivity,
      dietProgramId: regDietId,
    });
  }, [regCurrentWeight, regTargetWeight, regHeight, regAge, regGender, regActivity, regDietId]);

  const passwordStrength = useMemo(() => getPasswordStrength(regPassword), [regPassword]);

  if (!open) return null;

  const modalTitle =
    mode === 'login'
      ? t.auth.modalTitleLogin
      : mode === 'register'
        ? t.auth.modalTitleRegister
        : mode === 'reset'
          ? t.auth.modalTitleReset
          : t.auth.modalTitleAccount;

  const handleGoogleSignIn = async () => {
    setSubmitting(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      await signInWithGoogle();
      onClose();
    } catch (err) {
      setErrorMsg(localizeAuthError(err, language));
    } finally {
      setSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    const check = validateLoginInput({ email: loginEmail, password: loginPassword }, language);
    if (!check.ok) {
      setErrorMsg(check.error ?? 'Invalid login input.');
      return;
    }

    setSubmitting(true);
    try {
      const cred = await signInWithEmail(loginEmail, loginPassword);
      if (cred.user.emailVerified) {
        onClose();
      } else {
        setMode('account');
        setInfoMsg(t.auth.verifyEmailBody);
      }
    } catch (err) {
      setErrorMsg(localizeAuthError(err, language));
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const cw = Number(regCurrentWeight);
    const tw = Number(regTargetWeight);
    const h = Number(regHeight);
    const a = Number(regAge);

    const check = validateRegistrationInput(
      {
        fullName: regName,
        email: regEmail,
        password: regPassword,
        confirmPassword: regConfirmPassword,
        currentWeightKg: cw,
        targetWeightKg: tw,
        heightCm: h,
        age: a,
        gender: regGender,
      },
      language,
    );
    if (!check.ok) {
      setErrorMsg(check.error ?? 'Invalid registration details.');
      return;
    }

    const plan = calculateDietPlan({
      currentWeightKg: cw,
      targetWeightKg: tw,
      heightCm: h,
      age: a,
      gender: regGender,
      activityLevel: regActivity,
      dietProgramId: regDietId,
    });

    const nextProfile: UserProfile = {
      uid: profile.uid,
      displayName: regName.trim().slice(0, 80),
      email: regEmail.trim().slice(0, 160),
      currentWeightKg: Number(cw.toFixed(1)),
      targetWeightKg: Number(tw.toFixed(1)),
      startWeightKg: Number(cw.toFixed(1)),
      heightCm: Math.round(h),
      age: Math.round(a),
      gender: regGender,
      activityLevel: regActivity,
      dietProgramId: regDietId,
      dailyCalorieTarget: plan.dailyCalorieTarget,
      proteinTargetG: plan.proteinTargetG,
      carbsTargetG: plan.carbsTargetG,
      fatTargetG: plan.fatTargetG,
      waterTargetMl: plan.waterTargetMl,
      preferredLanguage: regLang,
    };

    setSubmitting(true);
    try {
      const result = await registerWithEmail({
        email: regEmail,
        password: regPassword,
        displayName: regName,
      });
      onLanguageChange(regLang);
      onApplyRegisteredProfile({ ...nextProfile, uid: result.user.uid }, { isLocalFallback: false });
      setMode('account');
      setInfoMsg(result.user.emailVerified ? t.auth.registerSuccessCloud : t.auth.registerSuccessVerify);
    } catch (err) {
      const code =
        err && typeof err === 'object' && 'code' in err ? String((err as { code: unknown }).code) : '';
      if (code === 'auth/operation-not-allowed') {
        onLanguageChange(regLang);
        onApplyRegisteredProfile(nextProfile, { isLocalFallback: true });
        setMode('account');
        setInfoMsg(t.auth.registerSuccessLocalFallback);
      } else {
        setErrorMsg(localizeAuthError(err, language));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    if (!isValidEmail(resetEmail)) {
      setErrorMsg(localizeAuthError({ code: 'auth/invalid-email' }, language));
      return;
    }
    setSubmitting(true);
    try {
      await resetPasswordWithEmail(resetEmail);
      setInfoMsg(t.auth.resetSentSuccess);
    } catch (err) {
      setErrorMsg(localizeAuthError(err, language));
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendVerification = async () => {
    if (!firebaseUser) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      await resendVerificationEmail(firebaseUser);
      setInfoMsg(t.auth.verificationSentNotice);
    } catch (err) {
      setErrorMsg(localizeAuthError(err, language));
    } finally {
      setSubmitting(false);
    }
  };

  const handleCheckVerification = async () => {
    if (!firebaseUser) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const refreshed = await refreshAuthUser(firebaseUser);
      onUserRefreshed(refreshed);
      if (refreshed?.emailVerified) {
        setInfoMsg(t.auth.verifiedSuccessNotice);
      } else {
        setErrorMsg(t.auth.verifyEmailBody);
      }
    } catch (err) {
      setErrorMsg(localizeAuthError(err, language));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveAccountProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const cw = Number(editCurrentWeight);
    const tw = Number(editTargetWeight);
    if (!editName.trim() || !Number.isFinite(cw) || cw < 25 || cw > 350 || !Number.isFinite(tw) || tw < 25 || tw > 350) {
      return;
    }
    const plan = calculateDietPlan({
      currentWeightKg: cw,
      targetWeightKg: tw,
      heightCm: profile.heightCm,
      age: profile.age,
      gender: profile.gender,
      activityLevel: profile.activityLevel,
      dietProgramId: editDietId,
    });
    onUpdateProfile({
      ...profile,
      displayName: editName.trim().slice(0, 80),
      currentWeightKg: Number(cw.toFixed(1)),
      targetWeightKg: Number(tw.toFixed(1)),
      dietProgramId: editDietId,
      dailyCalorieTarget: plan.dailyCalorieTarget,
      proteinTargetG: plan.proteinTargetG,
      carbsTargetG: plan.carbsTargetG,
      fatTargetG: plan.fatTargetG,
      waterTargetMl: plan.waterTargetMl,
      preferredLanguage: language,
    });
    setInfoMsg(t.auth.profileSavedNotice);
  };

  const strengthLabel =
    passwordStrength === 'strong'
      ? t.auth.strengthStrong
      : passwordStrength === 'medium'
        ? t.auth.strengthMedium
        : t.auth.strengthWeak;

  const strengthColor =
    passwordStrength === 'strong'
      ? 'text-avera-sage-dark'
      : passwordStrength === 'medium'
        ? 'text-amber-700'
        : 'text-red-600';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1A2A20]/55 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="bg-white border border-avera-border rounded-xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-6 space-y-5">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-avera-border pb-4">
          <div className="flex items-start gap-3">
            <AveraLogo variant="icon-sage" size={38} className="mt-0.5" />
            <div className="space-y-1">
              <h2 id="auth-modal-title" className="text-lg font-semibold text-avera-forest">
                {modalTitle}
              </h2>
              <div className="flex items-center gap-2 text-xs text-[#54685B]">
                <Globe className="w-3.5 h-3.5 text-avera-sage-dark" aria-hidden="true" />
                <label htmlFor="auth-lang-switcher" className="sr-only">
                  {t.header.languageLabel}
                </label>
                <select
                  id="auth-lang-switcher"
                  value={language}
                  onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
                  className="bg-avera-canvas border border-avera-border rounded-md px-2 py-1 text-xs font-medium text-avera-forest"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.nativeLabel}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="p-1.5 text-[#54685B] hover:text-avera-forest hover:bg-avera-tint rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Tabs when in auth flow */}
        {mode !== 'account' && (
          <div
            className="grid grid-cols-3 gap-1 p-1 bg-avera-tint border border-avera-border rounded-lg"
            role="tablist"
            aria-label="Auth mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
                setInfoMsg(null);
              }}
              className={`py-1.5 px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === 'login' ? 'bg-white text-avera-forest shadow-sm' : 'text-[#4F6356] hover:text-avera-forest'
              }`}
            >
              {t.auth.tabLogin}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              onClick={() => {
                setMode('register');
                setErrorMsg(null);
                setInfoMsg(null);
              }}
              className={`py-1.5 px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === 'register' ? 'bg-white text-avera-forest shadow-sm' : 'text-[#4F6356] hover:text-avera-forest'
              }`}
            >
              {t.auth.tabRegister}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'reset'}
              onClick={() => {
                setMode('reset');
                setErrorMsg(null);
                setInfoMsg(null);
              }}
              className={`py-1.5 px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === 'reset' ? 'bg-white text-avera-forest shadow-sm' : 'text-[#4F6356] hover:text-avera-forest'
              }`}
            >
              {t.auth.tabReset}
            </button>
          </div>
        )}

        {errorMsg && (
          <div className="p-3 bg-[#FDF2EE] border border-[#F1C5B7] rounded-lg text-xs text-avera-coral-dark" role="alert">
            {errorMsg}
          </div>
        )}

        {infoMsg && (
          <div className="p-3 bg-avera-tint border border-avera-border rounded-lg text-xs text-avera-forest flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-avera-sage-dark shrink-0 mt-0.5" />
            <span>{infoMsg}</span>
          </div>
        )}

        {/* LOGIN FORM */}
        {mode === 'login' && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium text-avera-forest bg-white border border-[#C7D4CB] hover:bg-avera-canvas rounded-lg transition-colors"
            >
              <LogIn className="w-4 h-4 text-avera-sage-dark" />
              {t.auth.googleBtn}
            </button>

            <div className="relative flex items-center justify-center text-xs text-[#7F9386]">
              <span className="border-t border-avera-border w-full" />
              <span className="px-3 bg-white whitespace-nowrap">{t.auth.orDivider}</span>
              <span className="border-t border-avera-border w-full" />
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-3" noValidate>
              <div>
                <label htmlFor="login-email" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.auth.emailLabel}
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder={t.auth.emailPlaceholder}
                  className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="login-password" className="block text-xs font-medium text-[#3B4F42]">
                    {t.auth.passwordLabel}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setResetEmail(loginEmail);
                      setMode('reset');
                    }}
                    className="text-xs text-avera-sage-dark hover:underline"
                  >
                    {t.auth.forgotPasswordLink}
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showLoginPwd ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder={t.auth.passwordPlaceholder}
                    className="w-full px-3 py-2 pr-10 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPwd((v) => !v)}
                    aria-label={showLoginPwd ? t.auth.hidePasswordAria : t.auth.showPasswordAria}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7F9386] hover:text-[#3B4F42]"
                  >
                    {showLoginPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium text-white bg-avera-forest hover:bg-avera-forest-hover disabled:opacity-60 rounded-lg transition-colors"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {t.auth.loginSubmitBtn}
              </button>
            </form>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2 text-xs font-medium text-[#4F6356] hover:text-avera-forest transition-colors"
            >
              {t.auth.continueGuestBtn}
            </button>
          </div>
        )}

        {/* REGISTRATION FORM */}
        {mode === 'register' && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium text-avera-forest bg-white border border-[#C7D4CB] hover:bg-avera-canvas rounded-lg transition-colors"
            >
              <LogIn className="w-4 h-4 text-avera-sage-dark" />
              {t.auth.googleBtn}
            </button>

            <div className="relative flex items-center justify-center text-xs text-[#7F9386]">
              <span className="border-t border-avera-border w-full" />
              <span className="px-3 bg-white whitespace-nowrap">{t.auth.orDivider}</span>
              <span className="border-t border-avera-border w-full" />
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-3" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="reg-name" className="block text-xs font-medium text-[#3B4F42] mb-1">
                    {t.auth.fullNameLabel}
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder={t.auth.fullNamePlaceholder}
                    className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
                  />
                </div>
                <div>
                  <label htmlFor="reg-email" className="block text-xs font-medium text-[#3B4F42] mb-1">
                    {t.auth.emailLabel}
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    autoComplete="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder={t.auth.emailPlaceholder}
                    className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="reg-password" className="block text-xs font-medium text-[#3B4F42] mb-1">
                    {t.auth.passwordLabel}
                  </label>
                  <div className="relative">
                    <input
                      id="reg-password"
                      type={showRegPwd ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder={t.auth.passwordPlaceholder}
                      className="w-full px-3 py-2 pr-10 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPwd((v) => !v)}
                      aria-label={showRegPwd ? t.auth.hidePasswordAria : t.auth.showPasswordAria}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7F9386] hover:text-[#3B4F42]"
                    >
                      {showRegPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {regPassword.length > 0 && (
                    <p className="mt-1 text-xs text-[#54685B]">
                      {t.auth.passwordStrengthLabel}{' '}
                      <span className={`font-medium ${strengthColor}`}>{strengthLabel}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="reg-confirm" className="block text-xs font-medium text-[#3B4F42] mb-1">
                    {t.auth.confirmPasswordLabel}
                  </label>
                  <input
                    id="reg-confirm"
                    type={showRegPwd ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder={t.auth.passwordPlaceholder}
                    className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
                  />
                </div>
              </div>

              <div className="border-t border-avera-border pt-3 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-avera-forest">{t.auth.bodyProfileHeading}</p>
                  <div className="flex items-center gap-2">
                    <label htmlFor="reg-lang" className="text-xs text-[#4F6356]">
                      {t.auth.languageSelectLabel}
                    </label>
                    <select
                      id="reg-lang"
                      value={regLang}
                      onChange={(e) => setRegLang(e.target.value as LanguageCode)}
                      className="px-2 py-1 text-xs bg-white border border-avera-border rounded-md"
                    >
                      {LANGUAGE_OPTIONS.map((opt) => (
                        <option key={opt.code} value={opt.code}>
                          {opt.nativeLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div>
                    <label htmlFor="reg-cw" className="block text-xs text-[#4F6356] mb-1">
                      {t.diet.currentWeightLabel}
                    </label>
                    <input
                      id="reg-cw"
                      type="number"
                      step="0.1"
                      min={25}
                      max={350}
                      value={regCurrentWeight}
                      onChange={(e) => setRegCurrentWeight(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm bg-white border border-avera-border rounded-lg font-mono"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-tw" className="block text-xs text-[#4F6356] mb-1">
                      {t.diet.targetWeightLabel}
                    </label>
                    <input
                      id="reg-tw"
                      type="number"
                      step="0.1"
                      min={25}
                      max={350}
                      value={regTargetWeight}
                      onChange={(e) => setRegTargetWeight(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm bg-white border border-avera-border rounded-lg font-mono"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-height" className="block text-xs text-[#4F6356] mb-1">
                      {t.diet.heightLabel}
                    </label>
                    <input
                      id="reg-height"
                      type="number"
                      min={90}
                      max={250}
                      value={regHeight}
                      onChange={(e) => setRegHeight(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm bg-white border border-avera-border rounded-lg font-mono"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-age" className="block text-xs text-[#4F6356] mb-1">
                      {t.diet.ageLabel}
                    </label>
                    <input
                      id="reg-age"
                      type="number"
                      min={13}
                      max={110}
                      value={regAge}
                      onChange={(e) => setRegAge(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-sm bg-white border border-avera-border rounded-lg font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label htmlFor="reg-gender" className="block text-xs text-[#4F6356] mb-1">
                      {t.diet.genderLabel}
                    </label>
                    <select
                      id="reg-gender"
                      value={regGender}
                      onChange={(e) => setRegGender(e.target.value as Gender)}
                      className="w-full px-2.5 py-1.5 text-sm bg-white border border-avera-border rounded-lg"
                    >
                      <option value="male">{t.genders.male}</option>
                      <option value="female">{t.genders.female}</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="reg-activity" className="block text-xs text-[#4F6356] mb-1">
                      {t.diet.activityLabel}
                    </label>
                    <select
                      id="reg-activity"
                      value={regActivity}
                      onChange={(e) => setRegActivity(e.target.value as ActivityLevel)}
                      className="w-full px-2.5 py-1.5 text-sm bg-white border border-avera-border rounded-lg"
                    >
                      {(Object.keys(t.activities) as ActivityLevel[]).map((act) => (
                        <option key={act} value={act}>
                          {t.activities[act]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="reg-diet" className="block text-xs text-[#4F6356] mb-1">
                      {t.diet.selectProgramTitle}
                    </label>
                    <select
                      id="reg-diet"
                      value={regDietId}
                      onChange={(e) => setRegDietId(e.target.value as DietProgramId)}
                      className="w-full px-2.5 py-1.5 text-sm bg-white border border-avera-border rounded-lg"
                    >
                      {DIET_PROGRAMS.map((dp) => (
                        <option key={dp.id} value={dp.id}>
                          {t.dietPrograms[dp.id].name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="p-3 bg-avera-canvas border border-avera-border rounded-lg flex items-center justify-between text-xs">
                  <span className="text-[#4F6356]">{t.auth.liveTargetPreview}</span>
                  <span className="font-mono tabular-nums font-semibold text-avera-sage-dark">
                    {regPlanPreview.dailyCalorieTarget} {t.common.kcalPerDay} · {t.common.pShort}{' '}
                    {regPlanPreview.proteinTargetG}g
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium text-white bg-avera-sage-dark hover:bg-avera-forest disabled:opacity-60 rounded-lg transition-colors"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
                {t.auth.registerSubmitBtn}
              </button>
            </form>

            <p className="text-[11px] text-[#54685B] leading-relaxed">{t.auth.authSetupHint}</p>
          </div>
        )}

        {/* PASSWORD RESET FORM */}
        {mode === 'reset' && (
          <form onSubmit={handleResetSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="reset-email" className="block text-xs font-medium text-avera-forest mb-1">
                {t.auth.emailLabel}
              </label>
              <input
                id="reset-email"
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder={t.auth.emailPlaceholder}
                className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium text-white bg-avera-forest hover:bg-avera-forest-hover disabled:opacity-60 rounded-lg transition-colors"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
              {t.auth.resetSubmitBtn}
            </button>

            <button
              type="button"
              onClick={() => setMode('login')}
              className="w-full py-2 text-xs font-medium text-avera-sage-dark hover:underline"
            >
              {t.auth.backToLoginLink}
            </button>
          </form>
        )}

        {/* ACCOUNT & PROFILE VIEW */}
        {mode === 'account' && (
          <div className="space-y-5">
            <div className="p-4 bg-avera-canvas border border-avera-border rounded-xl space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-avera-forest truncate">
                    {firebaseUser?.displayName || profile.displayName}
                  </p>
                  <p className="text-xs text-[#54685B] truncate">
                    {firebaseUser?.email || profile.email || t.auth.accountStatusLocal}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-avera-sage-dark shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                  {firebaseUser
                    ? firebaseUser.emailVerified
                      ? t.auth.accountStatusCloud
                      : t.auth.accountStatusUnverified
                    : t.auth.accountStatusLocal}
                </span>
              </div>

              {firebaseUser && !firebaseUser.emailVerified && (
                <div className="pt-2 border-t border-avera-border space-y-2">
                  <p className="text-xs font-semibold text-avera-coral-dark">{t.auth.verifyEmailTitle}</p>
                  <p className="text-xs text-[#4F6356]">{t.auth.verifyEmailBody}</p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCheckVerification}
                      disabled={submitting}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-avera-sage-dark hover:bg-avera-forest rounded-lg"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      {t.auth.checkVerificationBtn}
                    </button>
                    <button
                      type="button"
                      onClick={handleResendVerification}
                      disabled={submitting}
                      className="px-3 py-1.5 text-xs font-medium text-[#3B4F42] bg-white border border-avera-border hover:bg-avera-tint rounded-lg"
                    >
                      {t.auth.resendVerificationBtn}
                    </button>
                  </div>
                </div>
              )}

              {!firebaseUser && (
                <div className="pt-2 border-t border-avera-border flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="px-3 py-1.5 text-xs font-medium text-white bg-avera-forest hover:bg-avera-forest-hover rounded-lg"
                  >
                    {t.header.login}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('register')}
                    className="px-3 py-1.5 text-xs font-medium text-avera-forest bg-avera-tint border border-avera-border hover:bg-[#DFECE2] rounded-lg"
                  >
                    {t.header.register}
                  </button>
                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    className="px-3 py-1.5 text-xs font-medium text-[#3B4F42] bg-white border border-avera-border hover:bg-avera-tint rounded-lg"
                  >
                    {t.auth.googleBtn}
                  </button>
                </div>
              )}
            </div>

            <form onSubmit={handleSaveAccountProfile} className="space-y-3">
              <h3 className="text-xs font-semibold text-avera-forest">{t.auth.editProfileHeading}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="acc-name" className="block text-xs text-[#4F6356] mb-1">
                    {t.auth.fullNameLabel}
                  </label>
                  <input
                    id="acc-name"
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="acc-lang" className="block text-xs text-[#4F6356] mb-1">
                    {t.auth.languageSelectLabel}
                  </label>
                  <select
                    id="acc-lang"
                    value={language}
                    onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
                    className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg"
                  >
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <option key={opt.code} value={opt.code}>
                        {opt.nativeLabel}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label htmlFor="acc-cw" className="block text-xs text-[#4F6356] mb-1">
                    {t.diet.currentWeightLabel}
                  </label>
                  <input
                    id="acc-cw"
                    type="number"
                    step="0.1"
                    min={25}
                    max={350}
                    value={editCurrentWeight}
                    onChange={(e) => setEditCurrentWeight(e.target.value)}
                    className="w-full px-2.5 py-2 text-sm bg-white border border-avera-border rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="acc-tw" className="block text-xs text-[#4F6356] mb-1">
                    {t.diet.targetWeightLabel}
                  </label>
                  <input
                    id="acc-tw"
                    type="number"
                    step="0.1"
                    min={25}
                    max={350}
                    value={editTargetWeight}
                    onChange={(e) => setEditTargetWeight(e.target.value)}
                    className="w-full px-2.5 py-2 text-sm bg-white border border-avera-border rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="acc-diet" className="block text-xs text-[#4F6356] mb-1">
                    {t.diet.selectProgramTitle}
                  </label>
                  <select
                    id="acc-diet"
                    value={editDietId}
                    onChange={(e) => setEditDietId(e.target.value as DietProgramId)}
                    className="w-full px-2.5 py-2 text-sm bg-white border border-avera-border rounded-lg"
                  >
                    {DIET_PROGRAMS.map((dp) => (
                      <option key={dp.id} value={dp.id}>
                        {t.dietPrograms[dp.id].name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-medium text-white bg-avera-sage-dark hover:bg-avera-forest rounded-lg transition-colors"
                >
                  {t.auth.saveProfileBtn}
                </button>
                {firebaseUser && (
                  <button
                    type="button"
                    onClick={async () => {
                      await onSignOut();
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-avera-forest bg-avera-tint hover:bg-[#DFECE2] rounded-lg transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    {t.auth.signOutBtn}
                  </button>
                )}
              </div>
            </form>

            {/* Avera Brand Identity Preview */}
            <div className="border-t border-avera-border pt-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <AveraLogo variant="mark" size={24} showWordmark />
                <div className="flex items-center gap-1.5" aria-label="Avera color palette">
                  <span className="w-4 h-4 rounded-full bg-avera-sage border border-white shadow-sm" title="#7A9D82" />
                  <span className="w-4 h-4 rounded-full bg-avera-forest border border-white shadow-sm" title="#2D4B37" />
                  <span className="w-4 h-4 rounded-full bg-avera-mint border border-avera-border shadow-sm" title="#A8F5B8" />
                  <span className="w-4 h-4 rounded-full bg-avera-coral border border-white shadow-sm" title="#E88D72" />
                </div>
              </div>
              <div className="overflow-hidden rounded-lg border border-avera-border bg-avera-canvas">
                <img
                  src="/assets/aistudio/watermarked_img_8584524142810645131_8c0b6cf7.webp"
                  alt="Avera Brand Identity"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
