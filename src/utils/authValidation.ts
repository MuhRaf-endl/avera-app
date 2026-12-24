import type { Gender, LanguageCode } from '../types/nutrition';

export interface RegistrationValidationInput {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  currentWeightKg: number;
  targetWeightKg: number;
  heightCm: number;
  age: number;
  gender: Gender;
}

export interface LoginValidationInput {
  email: string;
  password: string;
}

export type PasswordStrength = 'weak' | 'medium' | 'strong';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function getPasswordStrength(password: string): PasswordStrength {
  if (password.length < 6) return 'weak';
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  if (score >= 3) return 'strong';
  if (score >= 1) return 'medium';
  return 'weak';
}

const VALIDATION_MESSAGES: Record<
  LanguageCode,
  {
    nameInvalid: string;
    emailInvalid: string;
    passwordShort: string;
    passwordRequired: string;
    passwordMismatch: string;
    weightInvalid: string;
    heightInvalid: string;
    ageInvalid: string;
  }
> = {
  id: {
    nameInvalid: 'Nama lengkap harus 2–80 karakter.',
    emailInvalid: 'Format alamat email tidak valid.',
    passwordShort: 'Kata sandi minimal 6 karakter.',
    passwordRequired: 'Kata sandi wajib diisi.',
    passwordMismatch: 'Konfirmasi kata sandi tidak cocok.',
    weightInvalid: 'Berat badan saat ini dan target harus antara 25–350 kg.',
    heightInvalid: 'Tinggi badan harus antara 90–250 cm.',
    ageInvalid: 'Usia harus antara 13–110 tahun.',
  },
  en: {
    nameInvalid: 'Full name must be 2–80 characters.',
    emailInvalid: 'Please enter a valid email address.',
    passwordShort: 'Password must be at least 6 characters.',
    passwordRequired: 'Password is required.',
    passwordMismatch: 'Password confirmation does not match.',
    weightInvalid: 'Current and target weight must be between 25 and 350 kg.',
    heightInvalid: 'Height must be between 90 and 250 cm.',
    ageInvalid: 'Age must be between 13 and 110 years.',
  },
  ms: {
    nameInvalid: 'Nama penuh mestilah 2–80 aksara.',
    emailInvalid: 'Sila masukkan alamat e-mel yang sah.',
    passwordShort: 'Kata laluan sekurang-kurangnya 6 aksara.',
    passwordRequired: 'Kata laluan wajib diisi.',
    passwordMismatch: 'Pengesahan kata laluan tidak sepadan.',
    weightInvalid: 'Berat semasa dan sasaran mestilah antara 25–350 kg.',
    heightInvalid: 'Tinggi mestilah antara 90–250 cm.',
    ageInvalid: 'Umur mestilah antara 13–110 tahun.',
  },
  es: {
    nameInvalid: 'El nombre completo debe tener entre 2 y 80 caracteres.',
    emailInvalid: 'Introduce una dirección de correo válida.',
    passwordShort: 'La contraseña debe tener al menos 6 caracteres.',
    passwordRequired: 'La contraseña es obligatoria.',
    passwordMismatch: 'Las contraseñas no coinciden.',
    weightInvalid: 'El peso actual y objetivo deben estar entre 25 y 350 kg.',
    heightInvalid: 'La altura debe estar entre 90 y 250 cm.',
    ageInvalid: 'La edad debe estar entre 13 y 110 años.',
  },
  ja: {
    nameInvalid: 'お名前は2〜80文字で入力してください。',
    emailInvalid: '有効なメールアドレスを入力してください。',
    passwordShort: 'パスワードは6文字以上で入力してください。',
    passwordRequired: 'パスワードを入力してください。',
    passwordMismatch: '確認用パスワードが一致しません。',
    weightInvalid: '現在体重と目標体重は25〜350kgの間で入力してください。',
    heightInvalid: '身長は90〜250cmの間で入力してください。',
    ageInvalid: '年齢は13〜110歳の間で入力してください。',
  },
};

export function validateRegistrationInput(
  input: RegistrationValidationInput,
  lang: LanguageCode = 'id',
): { ok: boolean; error?: string } {
  const msg = VALIDATION_MESSAGES[lang] ?? VALIDATION_MESSAGES.id;
  const name = input.fullName.trim();
  if (name.length < 2 || name.length > 80) {
    return { ok: false, error: msg.nameInvalid };
  }
  if (!isValidEmail(input.email)) {
    return { ok: false, error: msg.emailInvalid };
  }
  if (input.password.length < 6) {
    return { ok: false, error: msg.passwordShort };
  }
  if (input.password !== input.confirmPassword) {
    return { ok: false, error: msg.passwordMismatch };
  }
  if (
    !Number.isFinite(input.currentWeightKg) ||
    input.currentWeightKg < 25 ||
    input.currentWeightKg > 350 ||
    !Number.isFinite(input.targetWeightKg) ||
    input.targetWeightKg < 25 ||
    input.targetWeightKg > 350
  ) {
    return { ok: false, error: msg.weightInvalid };
  }
  if (!Number.isFinite(input.heightCm) || input.heightCm < 90 || input.heightCm > 250) {
    return { ok: false, error: msg.heightInvalid };
  }
  if (!Number.isFinite(input.age) || input.age < 13 || input.age > 110) {
    return { ok: false, error: msg.ageInvalid };
  }
  return { ok: true };
}

export function validateLoginInput(
  input: LoginValidationInput,
  lang: LanguageCode = 'id',
): { ok: boolean; error?: string } {
  const msg = VALIDATION_MESSAGES[lang] ?? VALIDATION_MESSAGES.id;
  if (!isValidEmail(input.email)) {
    return { ok: false, error: msg.emailInvalid };
  }
  if (!input.password) {
    return { ok: false, error: msg.passwordRequired };
  }
  return { ok: true };
}

const AUTH_ERROR_MAP: Record<LanguageCode, Record<string, string>> = {
  id: {
    'auth/email-already-in-use': 'Email ini sudah terdaftar. Silakan masuk menggunakan akun Anda.',
    'auth/invalid-credential': 'Email atau kata sandi salah. Periksa kembali dan coba lagi.',
    'auth/wrong-password': 'Kata sandi tidak sesuai.',
    'auth/user-not-found': 'Akun dengan email ini tidak ditemukan. Silakan daftar terlebih dahulu.',
    'auth/weak-password': 'Kata sandi terlalu lemah. Gunakan minimal 6 karakter.',
    'auth/invalid-email': 'Format alamat email tidak valid.',
    'auth/operation-not-allowed': 'Login Email/Password belum diaktifkan di Firebase Console proyek ini.',
    'auth/popup-closed-by-user': 'Jendela login Google ditutup sebelum proses selesai.',
    'auth/too-many-requests': 'Terlalu banyak percobaan. Silakan tunggu beberapa saat lalu coba lagi.',
    'auth/network-request-failed': 'Koneksi internet terputus. Periksa jaringan Anda.',
    default: 'Gagal memproses autentikasi. Silakan coba kembali.',
  },
  en: {
    'auth/email-already-in-use': 'This email is already registered. Please sign in instead.',
    'auth/invalid-credential': 'Invalid email or password. Please check and try again.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/user-not-found': 'No account found with this email. Please register first.',
    'auth/weak-password': 'Password is too weak. Use at least 6 characters.',
    'auth/invalid-email': 'Invalid email address format.',
    'auth/operation-not-allowed': 'Email/Password sign-in is not yet enabled in the Firebase Console for this project.',
    'auth/popup-closed-by-user': 'Google sign-in popup was closed before completing.',
    'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
    'auth/network-request-failed': 'Network connection error. Please check your internet.',
    default: 'Authentication failed. Please try again.',
  },
  ms: {
    'auth/email-already-in-use': 'E-mel ini sudah didaftarkan. Sila log masuk.',
    'auth/invalid-credential': 'E-mel atau kata laluan tidak sah. Sila semak semula.',
    'auth/wrong-password': 'Kata laluan tidak tepat.',
    'auth/user-not-found': 'Tiada akaun ditemui dengan e-mel ini. Sila daftar dahulu.',
    'auth/weak-password': 'Kata laluan terlalu lemah. Gunakan sekurang-kurangnya 6 aksara.',
    'auth/invalid-email': 'Format e-mel tidak sah.',
    'auth/operation-not-allowed': 'Log masuk Email/Password belum diaktifkan dalam Firebase Console projek ini.',
    'auth/popup-closed-by-user': 'Tetingkap log masuk Google ditutup sebelum selesai.',
    'auth/too-many-requests': 'Terlalu banyak percubaan. Sila tunggu sebentar.',
    'auth/network-request-failed': 'Masalah sambungan rangkaian. Sila semak internet anda.',
    default: 'Pengesahan gagal. Sila cuba lagi.',
  },
  es: {
    'auth/email-already-in-use': 'Este correo ya está registrado. Inicia sesión con tu cuenta.',
    'auth/invalid-credential': 'Correo o contraseña incorrectos. Verifica e inténtalo de nuevo.',
    'auth/wrong-password': 'Contraseña incorrecta.',
    'auth/user-not-found': 'No existe una cuenta con este correo. Regístrate primero.',
    'auth/weak-password': 'La contraseña es demasiado débil. Usa al menos 6 caracteres.',
    'auth/invalid-email': 'Formato de correo electrónico no válido.',
    'auth/operation-not-allowed': 'El acceso con Email/Password aún no está habilitado en Firebase Console.',
    'auth/popup-closed-by-user': 'Se cerró la ventana de Google antes de completar el inicio de sesión.',
    'auth/too-many-requests': 'Demasiados intentos. Espera un momento e inténtalo de nuevo.',
    'auth/network-request-failed': 'Error de conexión. Verifica tu acceso a internet.',
    default: 'No se pudo completar la autenticación. Inténtalo de nuevo.',
  },
  ja: {
    'auth/email-already-in-use': 'このメールアドレスは既に登録されています。ログインしてください。',
    'auth/invalid-credential': 'メールアドレスまたはパスワードが正しくありません。',
    'auth/wrong-password': 'パスワードが正しくありません。',
    'auth/user-not-found': 'このメールアドレスのアカウントが見つかりません。新規登録してください。',
    'auth/weak-password': 'パスワードが弱すぎます。6文字以上にしてください。',
    'auth/invalid-email': 'メールアドレスの形式が正しくありません。',
    'auth/operation-not-allowed': 'FirebaseコンソールでこのプロジェクトのEmail/Password認証が有効になっていません。',
    'auth/popup-closed-by-user': 'Googleログインのウィンドウが途中で閉じられました。',
    'auth/too-many-requests': '試行回数が多すぎます。しばらく待ってから再試行してください。',
    'auth/network-request-failed': 'ネットワーク接続エラーです。通信環境をご確認ください。',
    default: '認証に失敗しました。もう一度お試しください。',
  },
};

export function localizeAuthError(error: unknown, lang: LanguageCode = 'id'): string {
  const map = AUTH_ERROR_MAP[lang] ?? AUTH_ERROR_MAP.id;
  if (error && typeof error === 'object' && 'code' in error && typeof (error as { code: unknown }).code === 'string') {
    const code = (error as { code: string }).code;
    if (map[code]) return map[code];
  }
  if (error instanceof Error) {
    for (const key of Object.keys(map)) {
      if (key !== 'default' && error.message.includes(key)) {
        return map[key];
      }
    }
    return error.message || map.default;
  }
  return map.default;
}
