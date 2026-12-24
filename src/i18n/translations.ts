import type {
  ActivityLevel,
  DietProgramId,
  Gender,
  Horizon,
  LanguageCode,
  MealType,
  ReminderCategory,
  WorkoutIntensity,
  WorkoutType,
} from '../types/nutrition';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  shortLabel: string;
  aiLanguageName: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'id', nativeLabel: 'Bahasa Indonesia', shortLabel: 'ID', aiLanguageName: 'Bahasa Indonesia' },
  { code: 'en', nativeLabel: 'English', shortLabel: 'EN', aiLanguageName: 'English' },
  { code: 'ms', nativeLabel: 'Bahasa Melayu', shortLabel: 'MS', aiLanguageName: 'Bahasa Melayu' },
  { code: 'es', nativeLabel: 'Español', shortLabel: 'ES', aiLanguageName: 'Spanish (Español)' },
  { code: 'ja', nativeLabel: '日本語', shortLabel: 'JA', aiLanguageName: 'Japanese (日本語)' },
];

export interface TranslationBundle {
  meta: {
    title: string;
  };
  nav: {
    overview: string;
    scanner: string;
    workouts: string;
    diet: string;
    reminders: string;
    analytics: string;
    studioLabel: string;
    openMenuAria: string;
  };
  header: {
    targetPrefix: string;
    kcalPerDay: string;
    scanFood: string;
    languageLabel: string;
    login: string;
    register: string;
    account: string;
  };
  sidebar: {
    cloudActive: string;
    cloudPendingVerification: string;
    localActive: string;
    loginOrRegister: string;
    manageAccount: string;
    signOut: string;
  };
  common: {
    kcal: string;
    kcalPerDay: string;
    kg: string;
    min: string;
    minutes: string;
    close: string;
    save: string;
    delete: string;
    date: string;
    notesOptional: string;
    actions: string;
    protein: string;
    carbs: string;
    fat: string;
    fiber: string;
    pShort: string;
    cShort: string;
    fShort: string;
    today: string;
  };
  horizons: Record<Horizon, string>;
  horizonShort: Record<Horizon, string>;
  horizonAnalytics: Record<Horizon, string>;
  mealTypes: Record<MealType, string>;
  workoutTypes: Record<WorkoutType, string>;
  intensities: Record<WorkoutIntensity, string>;
  reminderCategories: Record<ReminderCategory, string>;
  genders: Record<Gender, string>;
  activities: Record<ActivityLevel, string>;
  overview: {
    title: string;
    targetWeightLabel: string;
    currentWeightLabel: string;
    remainingToGoal: string;
    gainToGoal: string;
    goalReached: string;
    horizonAria: string;
    avgCalIn: string;
    adherence: string;
    calBurned: string;
    sessions: string;
    weightChange: string;
    hydrationToday: string;
    reduceWaterAria: string;
    calorieBudgetTitle: string;
    configureDiet: string;
    macroBalanceTitle: string;
    itemsLogged: string;
    calorieTrendTitle: string;
    weightChartTitle: string;
    logWeight: string;
    aiCoachTitle: string;
    aiCoachSubtitle: string;
    analyzing: string;
    analyzeBtn: string;
    statusOnTrack: string;
    statusAdjustIntake: string;
    statusBoostActivity: string;
    evaluationLabel: string;
    aiReminderRec: string;
    reminderAdded: string;
    addToSchedule: string;
    aiCoachPromptHint: string;
    todayMealsTitle: string;
    addOrScan: string;
    noMealsToday: string;
    todayWorkoutsTitle: string;
    logWorkout: string;
    noWorkoutsToday: string;
    chooseWorkoutPrompt: string;
    intensityPrefix: string;
  };
  charts: {
    excess: string;
    remaining: string;
    intake: string;
    kcalIn: string;
    workout: string;
    kcalBurn: string;
    target: string;
    kcalDay: string;
    noCalorieData: string;
    daySubtitle: string;
    weekSubtitle: string;
    monthSubtitle: string;
    yearSubtitle: string;
    targetLine: string;
    burnLabel: string;
    noWeightData: string;
    weightNoteDefault: string;
    calorieChartAria: string;
    weightChartAria: string;
  };
  scanner: {
    title: string;
    subtitle: string;
    scanCardTitle: string;
    scanCardTag: string;
    uploadAria: string;
    previewAlt: string;
    uploadPrompt: string;
    uploadHint: string;
    descLabel: string;
    descPlaceholder: string;
    sampleHint: string;
    mealTimeLabel: string;
    scanning: string;
    analyzeFoodBtn: string;
    scanEmptyError: string;
    aiResultKicker: string;
    portionLabel: string;
    saveToJournal: string;
    detectedLabel: string;
    dietitianTipLabel: string;
    manualTitle: string;
    foodNameLabel: string;
    foodNamePlaceholder: string;
    portionInputLabel: string;
    caloriesLabel: string;
    saveManualBtn: string;
    journalTitle: string;
    totalLabel: string;
    emptyJournal: string;
    colFood: string;
    colTime: string;
    colCalories: string;
    sourceScan: string;
    sourceRecipe: string;
    sourceManual: string;
    deleteMealAria: string;
  };
  workouts: {
    bannerTag: string;
    bannerTitle: string;
    bannerSubtitle: string;
    bannerImgAlt: string;
    logCardTitle: string;
    estimatePrefix: string;
    typeLabel: string;
    titleLabel: string;
    durationLabel: string;
    intensityLabel: string;
    notesPlaceholder: string;
    saveWorkoutBtn: string;
    titleRequiredError: string;
    durationError: string;
    programsTitle: string;
    filterAll: string;
    loadToFormBtn: string;
    historyTitle: string;
    totalSessions: string;
    colDate: string;
    colWorkout: string;
    colDuration: string;
    colBurned: string;
    deleteWorkoutAria: string;
  };
  diet: {
    title: string;
    subtitle: string;
    calibratorTitle: string;
    currentWeightLabel: string;
    targetWeightLabel: string;
    heightLabel: string;
    ageLabel: string;
    genderLabel: string;
    activityLabel: string;
    tdeeLabel: string;
    programCalTarget: string;
    macroEstimate: string;
    etaLabel: string;
    atTarget: string;
    weeksSuffix: string;
    perWeek: string;
    updatedBtn: string;
    saveTargetBtn: string;
    selectProgramTitle: string;
    suitableFor: string;
    selected: string;
    choose: string;
    aiMenuTitle: string;
    aiMenuSubtitle: string;
    preferencesPlaceholder: string;
    preferencesAria: string;
    generatingMenu: string;
    generateMenuBtn: string;
    menuStrategy: string;
    logThisMenu: string;
    aiRecipeTag: string;
    saveToBook: string;
    ingredientsLabel: string;
    stepsLabel: string;
    recipeBookTitle: string;
    recipesAvailable: string;
    viewRecipeBtn: string;
    loggedBtn: string;
    logMealBtn: string;
    recipeStepsHeading: string;
    logTodayBtn: string;
  };
  reminders: {
    title: string;
    subtitle: string;
    addTitle: string;
    titleLabel: string;
    titlePlaceholder: string;
    categoryLabel: string;
    timeLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    saveBtn: string;
    titleError: string;
    defaultNote: string;
    aiAssistantTitle: string;
    aiAssistantSubtitle: string;
    focusPlaceholder: string;
    focusAria: string;
    generating: string;
    suggestBtn: string;
    useBtn: string;
    listTitle: string;
    activeCountPrefix: string;
    activeCountMid: string;
    active: string;
    inactive: string;
    toggleAria: string;
    deleteAria: string;
  };
  analytics: {
    title: string;
    subtitle: string;
    horizonAria: string;
    logWeightTitle: string;
    weighDateLabel: string;
    weightKgLabel: string;
    notePlaceholder: string;
    saveWeightBtn: string;
    startWeight: string;
    currentWeight: string;
    targetWeight: string;
    weightTrendTitle: string;
    periodChange: string;
    summaryTitle: string;
    targetAdherence: string;
    totalProtein: string;
    totalCarbs: string;
    totalFat: string;
    totalWorkoutDuration: string;
    historyTitle: string;
    colDate: string;
    colWeight: string;
    colNote: string;
  };
  auth: {
    modalTitleLogin: string;
    modalTitleRegister: string;
    modalTitleReset: string;
    modalTitleAccount: string;
    tabLogin: string;
    tabRegister: string;
    tabReset: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    confirmPasswordLabel: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    languageSelectLabel: string;
    bodyProfileHeading: string;
    liveTargetPreview: string;
    loginSubmitBtn: string;
    registerSubmitBtn: string;
    resetSubmitBtn: string;
    googleBtn: string;
    orDivider: string;
    forgotPasswordLink: string;
    backToLoginLink: string;
    resetSentSuccess: string;
    registerSuccessCloud: string;
    registerSuccessVerify: string;
    registerSuccessLocalFallback: string;
    verifyEmailTitle: string;
    verifyEmailBody: string;
    resendVerificationBtn: string;
    verificationSentNotice: string;
    checkVerificationBtn: string;
    verifiedSuccessNotice: string;
    accountStatusCloud: string;
    accountStatusUnverified: string;
    accountStatusLocal: string;
    editProfileHeading: string;
    saveProfileBtn: string;
    profileSavedNotice: string;
    signOutBtn: string;
    continueGuestBtn: string;
    showPasswordAria: string;
    hidePasswordAria: string;
    passwordStrengthLabel: string;
    strengthWeak: string;
    strengthMedium: string;
    strengthStrong: string;
    authSetupHint: string;
  };
  weekdaysShort: string[];
  monthsShort: string[];
  dietPrograms: Record<
    DietProgramId,
    { name: string; tagline: string; recommendedFor: string }
  >;
  workoutPrograms: Record<
    string,
    { title: string; level: string; goalFocus: string; scheduleHint: string; steps: string[] }
  >;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  id: {
    meta: { title: 'Avera — Studio Nutrisi, Diet & Kebugaran AI' },
    nav: {
      overview: 'Ringkasan',
      scanner: 'Scan & Jurnal',
      workouts: 'Latihan',
      diet: 'Diet & Resep',
      reminders: 'Pengingat',
      analytics: 'Berat & Analitik',
      studioLabel: 'Studio Nutrisi',
      openMenuAria: 'Buka menu navigasi',
    },
    header: {
      targetPrefix: 'Target',
      kcalPerDay: 'kkal/hr',
      scanFood: 'Scan Makanan',
      languageLabel: 'Bahasa',
      login: 'Masuk',
      register: 'Daftar',
      account: 'Akun',
    },
    sidebar: {
      cloudActive: 'Sinkronisasi Cloud Aktif',
      cloudPendingVerification: 'Menunggu Verifikasi Email',
      localActive: 'Penyimpanan Lokal Aktif',
      loginOrRegister: 'Masuk / Daftar Akun',
      manageAccount: 'Profil & Akun',
      signOut: 'Keluar Akun',
    },
    common: {
      kcal: 'kkal',
      kcalPerDay: 'kkal / hari',
      kg: 'kg',
      min: 'mnt',
      minutes: 'menit',
      close: 'Tutup',
      save: 'Simpan',
      delete: 'Hapus',
      date: 'Tanggal',
      notesOptional: 'Catatan (opsional)',
      actions: 'Aksi',
      protein: 'Protein',
      carbs: 'Karbohidrat',
      fat: 'Lemak',
      fiber: 'Serat',
      pShort: 'P',
      cShort: 'K',
      fShort: 'L',
      today: 'Hari Ini',
    },
    horizons: { day: 'Hari Ini', week: '7 Hari', month: '30 Hari', year: '1 Tahun' },
    horizonShort: { day: '1H', week: '1M', month: '1B', year: '1T' },
    horizonAnalytics: { day: 'Hari Ini', week: '1 Minggu', month: '1 Bulan', year: '1 Tahun' },
    mealTypes: { breakfast: 'Sarapan', lunch: 'Makan Siang', dinner: 'Makan Malam', snack: 'Camilan' },
    workoutTypes: {
      jogging: 'Jogging',
      walking: 'Jalan Kaki',
      cycling: 'Bersepeda',
      strength: 'Angkat Beban',
      hiit: 'HIIT',
      swimming: 'Renang',
      yoga: 'Yoga',
    },
    intensities: { low: 'Ringan', moderate: 'Sedang', high: 'Tinggi' },
    reminderCategories: {
      meal: 'Jadwal Makan',
      workout: 'Jadwal Olahraga',
      hydration: 'Hidrasi Air',
      weighin: 'Timbang Berat',
    },
    genders: { male: 'Pria', female: 'Wanita' },
    activities: {
      sedentary: 'Sedentari (minim gerak)',
      light: 'Ringan (olahraga 1–2x/minggu)',
      moderate: 'Sedang (olahraga 3–4x/minggu)',
      active: 'Aktif (olahraga 5–6x/minggu)',
      athlete: 'Sangat Aktif / Atlet',
    },
    overview: {
      title: 'Kontrol Nutrisi & Progres Harian',
      targetWeightLabel: 'Target berat',
      currentWeightLabel: 'Saat ini',
      remainingToGoal: 'Sisa {kg} kg menuju target',
      gainToGoal: 'Tambah {kg} kg menuju target',
      goalReached: 'Target berat badan tercapai',
      horizonAria: 'Rentang waktu kontrol AI',
      avgCalIn: 'Rata-rata Kalori Masuk',
      adherence: 'Kepatuhan',
      calBurned: 'Kalori Terbakar Latihan',
      sessions: 'sesi',
      weightChange: 'Perubahan Berat Badan',
      hydrationToday: 'Hidrasi Hari Ini',
      reduceWaterAria: 'Kurangi 250 ml air',
      calorieBudgetTitle: 'Anggaran Kalori Hari Ini',
      configureDiet: 'Atur Target Diet',
      macroBalanceTitle: 'Keseimbangan Makro Harian',
      itemsLogged: 'item dicatat',
      calorieTrendTitle: 'Tren Kalori',
      weightChartTitle: 'Grafik Perkembangan Berat Badan',
      logWeight: 'Catat Berat',
      aiCoachTitle: 'Asisten Kontrol AI',
      aiCoachSubtitle: 'Evaluasi otomatis keseimbangan kalori, makro, latihan, dan arah berat badan untuk rentang waktu yang dipilih.',
      analyzing: 'Menganalisis...',
      analyzeBtn: 'Analisis Kontrol',
      statusOnTrack: 'Status: Sesuai Jalur',
      statusAdjustIntake: 'Status: Sesuaikan Asupan',
      statusBoostActivity: 'Status: Tingkatkan Aktivitas',
      evaluationLabel: 'Evaluasi',
      aiReminderRec: 'Rekomendasi Pengingat AI',
      reminderAdded: 'Pengingat Ditambahkan',
      addToSchedule: 'Tambahkan ke Jadwal Pengingat',
      aiCoachPromptHint: 'Pilih rentang waktu (Hari Ini, 7 Hari, 30 Hari, atau 1 Tahun) lalu tekan tombol analisis untuk mendapatkan evaluasi nutrisi & rekomendasi tindakan spesifik dari AI.',
      todayMealsTitle: 'Makanan Hari Ini',
      addOrScan: '+ Tambah / Scan',
      noMealsToday: 'Belum ada makanan dicatat hari ini.',
      todayWorkoutsTitle: 'Aktivitas & Latihan Hari Ini',
      logWorkout: '+ Catat Latihan',
      noWorkoutsToday: 'Belum ada sesi olahraga tercatat hari ini.',
      chooseWorkoutPrompt: 'Pilih program jogging, bersepeda, atau angkat beban',
      intensityPrefix: 'Intensitas',
    },
    charts: {
      excess: 'Kelebihan',
      remaining: 'Sisa Target',
      intake: 'Asupan',
      kcalIn: 'kkal masuk',
      workout: 'Latihan',
      kcalBurn: 'kkal bakar',
      target: 'Target',
      kcalDay: 'kkal / hari',
      noCalorieData: 'Belum ada catatan kalori pada periode ini.',
      daySubtitle: 'Distribusi kalori per waktu makan hari ini',
      weekSubtitle: 'Asupan vs pembakaran 7 hari terakhir',
      monthSubtitle: 'Rata-rata harian per 5 hari (30 hari)',
      yearSubtitle: 'Rata-rata kalori harian per bulan (12 bulan)',
      targetLine: 'Garis target',
      burnLabel: 'bakar',
      noWeightData: 'Belum ada catatan berat badan. Catat berat badan pertama Anda untuk melihat grafik.',
      weightNoteDefault: 'Catatan berat badan',
      calorieChartAria: 'Grafik keseimbangan kalori',
      weightChartAria: 'Grafik perkembangan berat badan',
    },
    scanner: {
      title: 'Pemindai Gizi AI & Jurnal Makanan',
      subtitle: 'Scan foto makanan atau deskripsikan hidangan Anda untuk menghitung kalori, protein, karbohidrat, lemak, dan serat secara instan.',
      scanCardTitle: 'Scan Makanan dengan AI',
      scanCardTag: 'Foto atau Deskripsi Teks',
      uploadAria: 'Unggah foto makanan',
      previewAlt: 'Pratinjau makanan yang akan dipindai',
      uploadPrompt: 'Unggah / Ambil Foto Makanan',
      uploadHint: 'JPG, PNG, atau kamera langsung',
      descLabel: 'Deskripsi atau catatan porsi',
      descPlaceholder: 'Contoh: Nasi merah 150g, dada ayam bakar madu, tumis brokoli, tanpa sambal goreng',
      sampleHint: 'Atau uji cepat dengan contoh foto:',
      mealTimeLabel: 'Waktu Makan:',
      scanning: 'Memindai Nutrisi...',
      analyzeFoodBtn: 'Analisis Gizi dengan AI',
      scanEmptyError: 'Unggah foto makanan, pilih contoh foto, atau tulis nama makanan yang ingin dipindai.',
      aiResultKicker: 'Hasil Pemindaian AI · Skor Gizi',
      portionLabel: 'Porsi:',
      saveToJournal: 'Simpan ke Jurnal',
      detectedLabel: 'Komponen terdeteksi:',
      dietitianTipLabel: 'Saran Ahli Gizi AI:',
      manualTitle: 'Catat Makanan Manual',
      foodNameLabel: 'Nama Makanan',
      foodNamePlaceholder: 'Misal: Nasi Goreng Ayam',
      portionInputLabel: 'Porsi',
      caloriesLabel: 'Kalori (kkal)',
      saveManualBtn: 'Simpan Makanan ke Jurnal',
      journalTitle: 'Catatan Jurnal',
      totalLabel: 'Total:',
      emptyJournal: 'Belum ada makanan dicatat pada tanggal {date}. Gunakan Pemindai AI atau form manual di atas.',
      colFood: 'Makanan',
      colTime: 'Waktu',
      colCalories: 'Kalori',
      sourceScan: 'Hasil Scan AI',
      sourceRecipe: 'Resep Diet',
      sourceManual: 'Input Manual',
      deleteMealAria: 'Hapus',
    },
    workouts: {
      bannerTag: 'Program Latihan Terstruktur',
      bannerTitle: 'Jogging, Jalan Kaki, Bersepeda & Angkat Beban',
      bannerSubtitle: 'Pilih program latihan harian atau catat sesi olahraga Anda. Pembakaran kalori dihitung otomatis berdasarkan berat badan Anda',
      bannerImgAlt: 'Pelari pagi di jalur taman',
      logCardTitle: 'Catat Sesi Latihan',
      estimatePrefix: 'Estimasi',
      typeLabel: 'Jenis Olahraga',
      titleLabel: 'Judul Sesi',
      durationLabel: 'Durasi (menit)',
      intensityLabel: 'Intensitas',
      notesPlaceholder: 'Misal: 5 km, beban 20 kg',
      saveWorkoutBtn: 'Simpan Sesi Latihan',
      titleRequiredError: 'Nama latihan wajib diisi.',
      durationError: 'Durasi latihan harus antara 1 hingga 600 menit.',
      programsTitle: 'Pilihan Program Latihan',
      filterAll: 'Semua',
      loadToFormBtn: 'Muat ke Form Pencatatan',
      historyTitle: 'Riwayat Latihan Terbaru',
      totalSessions: 'total sesi',
      colDate: 'Tanggal',
      colWorkout: 'Latihan',
      colDuration: 'Durasi',
      colBurned: 'Kalori Terbakar',
      deleteWorkoutAria: 'Hapus sesi',
    },
    diet: {
      title: 'Program Diet, Menu Target Berat Badan & Resep Sehat',
      subtitle: 'Kalibrasi target berat badan Anda, pilih strategi diet, lalu biarkan AI merancang menu harian dan resep sehat yang presisi.',
      calibratorTitle: 'Kalibrasi Target Berat Badan',
      currentWeightLabel: 'Berat Saat Ini (kg)',
      targetWeightLabel: 'Target Berat (kg)',
      heightLabel: 'Tinggi (cm)',
      ageLabel: 'Usia',
      genderLabel: 'Gender',
      activityLabel: 'Tingkat Aktivitas Harian',
      tdeeLabel: 'Kebutuhan Harian (TDEE)',
      programCalTarget: 'Target Kalori Program',
      macroEstimate: 'Estimasi Makro',
      etaLabel: 'Estimasi Capai Target',
      atTarget: 'Sudah di target',
      weeksSuffix: 'minggu',
      perWeek: 'kg/mg',
      updatedBtn: 'Target Diet Diperbarui',
      saveTargetBtn: 'Simpan & Terapkan Target Diet',
      selectProgramTitle: 'Pilih Program Diet',
      suitableFor: 'Cocok untuk:',
      selected: 'Dipilih',
      choose: 'Pilih',
      aiMenuTitle: 'Rekomendasi Menu Harian AI Berdasarkan Target Berat Badan',
      aiMenuSubtitle: 'Menyusun Sarapan, Makan Siang, Makan Malam, Camilan, dan 1 resep diet baru mendekati',
      preferencesPlaceholder: 'Preferensi: misal tanpa seafood / menu hemat',
      preferencesAria: 'Preferensi makanan untuk menu AI',
      generatingMenu: 'Menyusun Menu...',
      generateMenuBtn: 'Buat Menu Harian AI',
      menuStrategy: 'Strategi Menu',
      logThisMenu: '+ Catat Menu Ini',
      aiRecipeTag: 'Resep Diet Rekomendasi AI',
      saveToBook: 'Simpan ke Buku Resep',
      ingredientsLabel: 'Bahan-bahan:',
      stepsLabel: 'Cara Membuat:',
      recipeBookTitle: 'Buku Resep Makanan Sehat untuk Diet',
      recipesAvailable: 'resep tersedia',
      viewRecipeBtn: 'Lihat Resep',
      loggedBtn: 'Tercatat',
      logMealBtn: 'Catat Makan',
      recipeStepsHeading: 'Langkah Pembuatan',
      logTodayBtn: 'Catat ke Jurnal Hari Ini',
    },
    reminders: {
      title: 'Pengingat Jadwal Makan, Olahraga & Hidrasi AI',
      subtitle: 'Atur alarm pengingat harian Anda dan minta AI menyarankan jadwal optimal agar diet dan latihan tetap konsisten.',
      addTitle: 'Tambah Pengingat Baru',
      titleLabel: 'Judul Pengingat',
      titlePlaceholder: 'Misal: Jogging Sore 30 Menit',
      categoryLabel: 'Kategori',
      timeLabel: 'Jam',
      noteLabel: 'Catatan Pengingat (opsional)',
      notePlaceholder: 'Misal: Siapkan botol minum 500 ml sebelum lari',
      saveBtn: 'Simpan Pengingat',
      titleError: 'Judul pengingat wajib diisi.',
      defaultNote: 'Pengingat rutin untuk menjaga konsistensi harian.',
      aiAssistantTitle: 'Asisten Pengingat Cerdas AI',
      aiAssistantSubtitle: 'Minta AI menyusun pengingat jadwal makan, olahraga, atau hidrasi yang sesuai rutinitas Anda.',
      focusPlaceholder: 'Fokus: misal sering lupa makan siang atau jadwal kerja shift malam',
      focusAria: 'Catatan fokus pengingat AI',
      generating: 'Menyusun...',
      suggestBtn: 'Sarankan Jadwal AI',
      useBtn: '+ Pakai',
      listTitle: 'Daftar Jadwal Pengingat Harian',
      activeCountPrefix: 'aktif dari',
      activeCountMid: 'pengingat',
      active: 'Aktif',
      inactive: 'Nonaktif',
      toggleAria: 'Aktifkan pengingat',
      deleteAria: 'Hapus pengingat',
    },
    analytics: {
      title: 'Grafik Perkembangan Berat Badan & Analitik Berkala',
      subtitle: 'Pantau perubahan berat badan dan kepatuhan nutrisi dalam skala harian, mingguan, bulanan, dan tahunan.',
      horizonAria: 'Rentang waktu analitik',
      logWeightTitle: 'Catat Berat Badan Baru',
      weighDateLabel: 'Tanggal Timbang',
      weightKgLabel: 'Berat Badan (kg)',
      notePlaceholder: 'Misal: Timbang pagi sebelum makan',
      saveWeightBtn: 'Simpan Berat Badan',
      startWeight: 'Berat Awal',
      currentWeight: 'Berat Saat Ini',
      targetWeight: 'Target Berat',
      weightTrendTitle: 'Tren Berat Badan',
      periodChange: 'Perubahan periode:',
      summaryTitle: 'Ringkasan Kalori & Aktivitas',
      targetAdherence: 'Kepatuhan target:',
      totalProtein: 'Total Protein Periode',
      totalCarbs: 'Total Karbohidrat',
      totalFat: 'Total Lemak',
      totalWorkoutDuration: 'Total Durasi Olahraga',
      historyTitle: 'Riwayat Catatan Berat Badan',
      colDate: 'Tanggal',
      colWeight: 'Berat Badan',
      colNote: 'Catatan',
    },
    auth: {
      modalTitleLogin: 'Masuk ke Akun Avera',
      modalTitleRegister: 'Daftar Akun Baru',
      modalTitleReset: 'Atur Ulang Kata Sandi',
      modalTitleAccount: 'Profil & Pengaturan Akun',
      tabLogin: 'Masuk',
      tabRegister: 'Daftar Akun',
      tabReset: 'Lupa Sandi',
      emailLabel: 'Alamat Email',
      emailPlaceholder: 'nama@email.com',
      passwordLabel: 'Kata Sandi',
      passwordPlaceholder: 'Minimal 6 karakter',
      confirmPasswordLabel: 'Konfirmasi Kata Sandi',
      fullNameLabel: 'Nama Lengkap',
      fullNamePlaceholder: 'Contoh: Nadia Kusuma',
      languageSelectLabel: 'Bahasa Pilihan',
      bodyProfileHeading: 'Target Tubuh & Program Diet Awal',
      liveTargetPreview: 'Estimasi Target Kalori Harian Anda',
      loginSubmitBtn: 'Masuk ke Akun',
      registerSubmitBtn: 'Buat Akun & Mulai Program',
      resetSubmitBtn: 'Kirim Link Reset Sandi',
      googleBtn: 'Lanjutkan dengan Google',
      orDivider: 'atau gunakan email',
      forgotPasswordLink: 'Lupa kata sandi?',
      backToLoginLink: 'Kembali ke halaman masuk',
      resetSentSuccess: 'Tautan reset kata sandi telah dikirim ke email Anda. Periksa kotak masuk atau folder spam.',
      registerSuccessCloud: 'Pendaftaran berhasil! Akun dan target diet Anda sudah aktif.',
      registerSuccessVerify: 'Akun berhasil dibuat! Email verifikasi telah dikirim. Verifikasi email Anda untuk mengaktifkan sinkronisasi cloud.',
      registerSuccessLocalFallback: 'Profil & target diet Anda berhasil didaftarkan secara lokal. Untuk login email cloud, aktifkan penyedia Email/Password di Firebase Console atau masuk dengan Google.',
      verifyEmailTitle: 'Verifikasi Email Diperlukan untuk Cloud Sync',
      verifyEmailBody: 'Data Anda saat ini aman tersimpan di perangkat. Klik tautan di email Anda lalu muat ulang status untuk menyinkronkan ke cloud.',
      resendVerificationBtn: 'Kirim Ulang Verifikasi',
      verificationSentNotice: 'Email verifikasi telah dikirim ulang.',
      checkVerificationBtn: 'Saya Sudah Verifikasi',
      verifiedSuccessNotice: 'Email terverifikasi! Sinkronisasi cloud kini aktif.',
      accountStatusCloud: 'Terhubung ke Cloud (Email Terverifikasi)',
      accountStatusUnverified: 'Akun Cloud Terdaftar (Menunggu Verifikasi Email)',
      accountStatusLocal: 'Profil Lokal (Belum Login Cloud)',
      editProfileHeading: 'Informasi Profil & Bahasa',
      saveProfileBtn: 'Simpan Perubahan Profil',
      profileSavedNotice: 'Profil dan preferensi bahasa diperbarui.',
      signOutBtn: 'Keluar Akun',
      continueGuestBtn: 'Lanjutkan Tanpa Login (Mode Lokal)',
      showPasswordAria: 'Tampilkan kata sandi',
      hidePasswordAria: 'Sembunyikan kata sandi',
      passwordStrengthLabel: 'Kekuatan sandi:',
      strengthWeak: 'Lemah',
      strengthMedium: 'Sedang',
      strengthStrong: 'Kuat',
      authSetupHint: 'Catatan: Login Google aktif langsung. Untuk pendaftaran Email/Kata Sandi di Firebase, pastikan penyedia Email/Password diaktifkan di Firebase Console.',
    },
    weekdaysShort: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
    dietPrograms: {
      balanced_cut: {
        name: 'Defisit Seimbang',
        tagline: 'Penurunan berat badan stabil 0,4–0,5 kg/minggu tanpa kehilangan energi.',
        recommendedFor: 'Pemula hingga menengah yang ingin turun berat badan berkelanjutan',
      },
      high_protein: {
        name: 'Tinggi Protein & Definisi Otot',
        tagline: 'Menjaga massa otot tetap padat selama fase penurunan lemak.',
        recommendedFor: 'Pengguna yang rutin latihan beban 3–5 kali per minggu',
      },
      low_carb: {
        name: 'Rendah Karbohidrat Cerdas',
        tagline: 'Menstabilkan gula darah dengan karbohidrat kompleks terukur & lemak sehat.',
        recommendedFor: 'Pengguna yang mudah mengantuk setelah makan tinggi gula/pati',
      },
      maintenance: {
        name: 'Pemeliharaan & Vitalitas',
        tagline: 'Menjaga berat badan ideal dengan performa harian dan pencernaan optimal.',
        recommendedFor: 'Pengguna yang sudah mencapai target berat badan',
      },
      lean_bulk: {
        name: 'Surplus Bersih & Massa Otot',
        tagline: 'Menaikkan berat badan dan kekuatan otot secara terkontrol tanpa lemak berlebih.',
        recommendedFor: 'Pengguna kurus atau fokus membangun massa otot progresif',
      },
    },
    workoutPrograms: {
      'wp-jogging': {
        title: 'Jogging Zona 2 Pembakar Lemak',
        level: 'Pemula–Menengah',
        goalFocus: 'Daya tahan jantung & pembakaran lemak stabil',
        scheduleHint: 'Selasa, Kamis, Sabtu · 06:15',
        steps: [
          '5 menit jalan cepat untuk pemanasan sendi pergelangan kaki & lutut.',
          '25 menit jogging ritme santai (masih bisa berbicara kalimat pendek).',
          '5 menit jalan pendinginan dan peregangan betis.',
        ],
      },
      'wp-walking': {
        title: 'Jalan Kaki Cepat 8.000 Langkah',
        level: 'Semua Level',
        goalFocus: 'Meningkatkan NEAT harian tanpa kelelahan sendi',
        scheduleHint: 'Setiap Hari · Sore 17:00',
        steps: [
          'Jaga postur tegak dengan ayunan lengan aktif.',
          'Pertahankan kecepatan 5–5,5 km/jam selama 35 menit inti.',
          'Akhiri dengan 5 menit jalan lambat & hidrasi.',
        ],
      },
      'wp-cycling': {
        title: 'Bersepeda Interval Kardio',
        level: 'Menengah',
        goalFocus: 'Kekuatan tungkai & kapasitas VO2 max',
        scheduleHint: 'Rabu & Minggu · 07:00',
        steps: [
          '8 menit kayuhan ringan untuk menaikkan suhu otot.',
          '6 putaran: 2 menit kayuhan cepat + 2 menit kayuhan pemulihan.',
          '8 menit kayuhan ringan pendinginan.',
        ],
      },
      'wp-strength': {
        title: 'Angkat Beban Full-Body Dasar',
        level: 'Pemula–Mahir',
        goalFocus: 'Menjaga & membentuk massa otot saat program diet',
        scheduleHint: 'Senin, Rabu, Jumat · 18:00',
        steps: [
          'Goblet Squat / Barbell Squat 3 set × 10 repetisi.',
          'Dumbbell Bench Press / Push-up 3 set × 10 repetisi.',
          'Lat Pulldown / Dumbbell Row 3 set × 12 repetisi + Plank 3 × 45 detik.',
        ],
      },
      'wp-hiit': {
        title: 'HIIT Metabolik 20 Menit',
        level: 'Menengah–Mahir',
        goalFocus: 'Efisiensi pembakaran kalori saat jadwal padat',
        scheduleHint: 'Jumat Pagi · 06:30',
        steps: [
          '3 menit mobilitas dinamis seluruh tubuh.',
          '4 sirkuit: Jumping Jack, Mountain Climber, Squat Jump, Burpee ringan (35 dtk kerja / 25 dtk istirahat).',
          '3 menit pernapasan dalam & peregangan.',
        ],
      },
      'wp-swimming': {
        title: 'Renang Gaya Bebas Pemulihan Aktif',
        level: 'Semua Level',
        goalFocus: 'Latihan seluruh tubuh bebas benturan sendi',
        scheduleHint: 'Sabtu Sore · 16:00',
        steps: [
          '200 meter pemanasan gaya bebas santai.',
          '6 × 100 meter tempo stabil dengan jeda 30 detik.',
          '100 meter gaya dada pelan untuk pendinginan.',
        ],
      },
    },
  },

  en: {
    meta: { title: 'Avera — AI Nutrition, Diet & Fitness Studio' },
    nav: {
      overview: 'Overview',
      scanner: 'Scan & Journal',
      workouts: 'Workouts',
      diet: 'Diet & Recipes',
      reminders: 'Reminders',
      analytics: 'Weight & Analytics',
      studioLabel: 'Nutrition Studio',
      openMenuAria: 'Open navigation menu',
    },
    header: {
      targetPrefix: 'Target',
      kcalPerDay: 'kcal/d',
      scanFood: 'Scan Food',
      languageLabel: 'Language',
      login: 'Sign In',
      register: 'Register',
      account: 'Account',
    },
    sidebar: {
      cloudActive: 'Cloud Sync Active',
      cloudPendingVerification: 'Awaiting Email Verification',
      localActive: 'Local Storage Active',
      loginOrRegister: 'Sign In / Register',
      manageAccount: 'Profile & Account',
      signOut: 'Sign Out',
    },
    common: {
      kcal: 'kcal',
      kcalPerDay: 'kcal / day',
      kg: 'kg',
      min: 'min',
      minutes: 'minutes',
      close: 'Close',
      save: 'Save',
      delete: 'Delete',
      date: 'Date',
      notesOptional: 'Notes (optional)',
      actions: 'Actions',
      protein: 'Protein',
      carbs: 'Carbs',
      fat: 'Fat',
      fiber: 'Fiber',
      pShort: 'P',
      cShort: 'C',
      fShort: 'F',
      today: 'Today',
    },
    horizons: { day: 'Today', week: '7 Days', month: '30 Days', year: '1 Year' },
    horizonShort: { day: '1D', week: '1W', month: '1M', year: '1Y' },
    horizonAnalytics: { day: 'Today', week: '1 Week', month: '1 Month', year: '1 Year' },
    mealTypes: { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner', snack: 'Snack' },
    workoutTypes: {
      jogging: 'Jogging',
      walking: 'Walking',
      cycling: 'Cycling',
      strength: 'Strength Training',
      hiit: 'HIIT',
      swimming: 'Swimming',
      yoga: 'Yoga',
    },
    intensities: { low: 'Light', moderate: 'Moderate', high: 'High' },
    reminderCategories: {
      meal: 'Meal Schedule',
      workout: 'Workout Schedule',
      hydration: 'Hydration',
      weighin: 'Weigh-In',
    },
    genders: { male: 'Male', female: 'Female' },
    activities: {
      sedentary: 'Sedentary (minimal movement)',
      light: 'Light (1–2 workouts/week)',
      moderate: 'Moderate (3–4 workouts/week)',
      active: 'Active (5–6 workouts/week)',
      athlete: 'Very Active / Athlete',
    },
    overview: {
      title: 'Nutrition Control & Daily Progress',
      targetWeightLabel: 'Target weight',
      currentWeightLabel: 'Current',
      remainingToGoal: '{kg} kg left to reach goal',
      gainToGoal: 'Gain {kg} kg to reach goal',
      goalReached: 'Target weight reached',
      horizonAria: 'AI control timeframe',
      avgCalIn: 'Average Calorie Intake',
      adherence: 'Adherence',
      calBurned: 'Workout Calories Burned',
      sessions: 'sessions',
      weightChange: 'Weight Change',
      hydrationToday: "Today's Hydration",
      reduceWaterAria: 'Subtract 250 ml water',
      calorieBudgetTitle: "Today's Calorie Budget",
      configureDiet: 'Configure Diet Goal',
      macroBalanceTitle: 'Daily Macro Balance',
      itemsLogged: 'items logged',
      calorieTrendTitle: 'Calorie Trend',
      weightChartTitle: 'Weight Progress Chart',
      logWeight: 'Log Weight',
      aiCoachTitle: 'AI Control Assistant',
      aiCoachSubtitle: 'Automated evaluation of calorie balance, macros, workouts, and weight trajectory for the selected period.',
      analyzing: 'Analyzing...',
      analyzeBtn: 'Run Control Analysis',
      statusOnTrack: 'Status: On Track',
      statusAdjustIntake: 'Status: Adjust Intake',
      statusBoostActivity: 'Status: Boost Activity',
      evaluationLabel: 'Evaluation',
      aiReminderRec: 'AI Reminder Recommendation',
      reminderAdded: 'Reminder Added',
      addToSchedule: 'Add to Reminder Schedule',
      aiCoachPromptHint: 'Select a timeframe (Today, 7 Days, 30 Days, or 1 Year) and press Analyze to receive specific nutrition & action guidance from AI.',
      todayMealsTitle: "Today's Meals",
      addOrScan: '+ Add / Scan',
      noMealsToday: 'No meals logged today yet.',
      todayWorkoutsTitle: "Today's Activity & Workouts",
      logWorkout: '+ Log Workout',
      noWorkoutsToday: 'No workout sessions logged today yet.',
      chooseWorkoutPrompt: 'Pick a jogging, cycling, or strength program',
      intensityPrefix: 'Intensity',
    },
    charts: {
      excess: 'Surplus',
      remaining: 'Remaining',
      intake: 'Intake',
      kcalIn: 'kcal in',
      workout: 'Workout',
      kcalBurn: 'kcal burned',
      target: 'Target',
      kcalDay: 'kcal / day',
      noCalorieData: 'No calorie records for this period yet.',
      daySubtitle: "Calorie distribution by meal time today",
      weekSubtitle: 'Intake vs burn over the last 7 days',
      monthSubtitle: 'Daily average per 5-day bucket (30 days)',
      yearSubtitle: 'Average daily calories by month (12 months)',
      targetLine: 'Target line',
      burnLabel: 'burned',
      noWeightData: 'No weight logs yet. Log your first weigh-in to view the chart.',
      weightNoteDefault: 'Weight check-in',
      calorieChartAria: 'Calorie balance chart',
      weightChartAria: 'Weight progress chart',
    },
    scanner: {
      title: 'AI Nutrition Scanner & Food Journal',
      subtitle: 'Scan a food photo or describe your meal to instantly calculate calories, protein, carbs, fat, and fiber.',
      scanCardTitle: 'Scan Food with AI',
      scanCardTag: 'Photo or Text Description',
      uploadAria: 'Upload food photo',
      previewAlt: 'Food preview to scan',
      uploadPrompt: 'Upload / Take Food Photo',
      uploadHint: 'JPG, PNG, or camera capture',
      descLabel: 'Description or portion notes',
      descPlaceholder: 'Example: 150g brown rice, grilled honey chicken breast, steamed broccoli',
      sampleHint: 'Or quick test with a sample photo:',
      mealTimeLabel: 'Meal Time:',
      scanning: 'Scanning Nutrition...',
      analyzeFoodBtn: 'Analyze Nutrition with AI',
      scanEmptyError: 'Upload a food photo, choose a sample photo, or enter a dish description first.',
      aiResultKicker: 'AI Scan Result · Nutrition Score',
      portionLabel: 'Portion:',
      saveToJournal: 'Save to Journal',
      detectedLabel: 'Detected ingredients:',
      dietitianTipLabel: 'AI Dietitian Tip:',
      manualTitle: 'Manual Food Entry',
      foodNameLabel: 'Food Name',
      foodNamePlaceholder: 'e.g. Chicken Fried Rice',
      portionInputLabel: 'Portion',
      caloriesLabel: 'Calories (kcal)',
      saveManualBtn: 'Save Meal to Journal',
      journalTitle: 'Food Journal',
      totalLabel: 'Total:',
      emptyJournal: 'No meals logged on {date}. Use the AI Scanner or manual entry form above.',
      colFood: 'Food',
      colTime: 'Meal',
      colCalories: 'Calories',
      sourceScan: 'AI Scan',
      sourceRecipe: 'Diet Recipe',
      sourceManual: 'Manual Entry',
      deleteMealAria: 'Delete',
    },
    workouts: {
      bannerTag: 'Structured Training Programs',
      bannerTitle: 'Jogging, Walking, Cycling & Strength Training',
      bannerSubtitle: 'Pick a daily workout plan or log your own session. Calories burned are calculated automatically from your body weight',
      bannerImgAlt: 'Morning runner on park path',
      logCardTitle: 'Log Workout Session',
      estimatePrefix: 'Estimated',
      typeLabel: 'Exercise Type',
      titleLabel: 'Session Title',
      durationLabel: 'Duration (minutes)',
      intensityLabel: 'Intensity',
      notesPlaceholder: 'e.g. 5 km run, 20 kg dumbbells',
      saveWorkoutBtn: 'Save Workout Session',
      titleRequiredError: 'Workout title is required.',
      durationError: 'Duration must be between 1 and 600 minutes.',
      programsTitle: 'Curated Workout Programs',
      filterAll: 'All',
      loadToFormBtn: 'Load into Logger Form',
      historyTitle: 'Recent Workout History',
      totalSessions: 'total sessions',
      colDate: 'Date',
      colWorkout: 'Workout',
      colDuration: 'Duration',
      colBurned: 'Calories Burned',
      deleteWorkoutAria: 'Delete session',
    },
    diet: {
      title: 'Diet Programs, Weight-Goal Menu & Healthy Recipes',
      subtitle: 'Calibrate your weight goal, choose a diet strategy, and let AI craft a tailored daily menu and healthy recipes.',
      calibratorTitle: 'Weight Goal Calibrator',
      currentWeightLabel: 'Current Weight (kg)',
      targetWeightLabel: 'Target Weight (kg)',
      heightLabel: 'Height (cm)',
      ageLabel: 'Age',
      genderLabel: 'Gender',
      activityLabel: 'Daily Activity Level',
      tdeeLabel: 'Daily Burn (TDEE)',
      programCalTarget: 'Program Calorie Target',
      macroEstimate: 'Macro Targets',
      etaLabel: 'Estimated Time to Goal',
      atTarget: 'Already at goal',
      weeksSuffix: 'weeks',
      perWeek: 'kg/wk',
      updatedBtn: 'Diet Target Updated',
      saveTargetBtn: 'Save & Apply Diet Target',
      selectProgramTitle: 'Choose Diet Program',
      suitableFor: 'Best for:',
      selected: 'Selected',
      choose: 'Select',
      aiMenuTitle: 'AI Daily Menu Recommendation Based on Target Weight',
      aiMenuSubtitle: 'Generates Breakfast, Lunch, Dinner, Snack, and 1 new healthy recipe close to',
      preferencesPlaceholder: 'Preferences: e.g. no seafood / budget-friendly',
      preferencesAria: 'Meal preferences for AI menu',
      generatingMenu: 'Building Menu...',
      generateMenuBtn: 'Generate AI Daily Menu',
      menuStrategy: 'Menu Strategy',
      logThisMenu: '+ Log This Meal',
      aiRecipeTag: 'AI Recommended Diet Recipe',
      saveToBook: 'Save to Recipe Book',
      ingredientsLabel: 'Ingredients:',
      stepsLabel: 'Instructions:',
      recipeBookTitle: 'Healthy Diet Recipe Book',
      recipesAvailable: 'recipes available',
      viewRecipeBtn: 'View Recipe',
      loggedBtn: 'Logged',
      logMealBtn: 'Log Meal',
      recipeStepsHeading: 'Preparation Steps',
      logTodayBtn: 'Log to Today’s Journal',
    },
    reminders: {
      title: 'AI Meal, Workout & Hydration Reminders',
      subtitle: 'Configure your daily schedule alerts and ask AI to suggest optimal reminder times for consistent habits.',
      addTitle: 'Add New Reminder',
      titleLabel: 'Reminder Title',
      titlePlaceholder: 'e.g. Evening 30-Min Jog',
      categoryLabel: 'Category',
      timeLabel: 'Time',
      noteLabel: 'Reminder Note (optional)',
      notePlaceholder: 'e.g. Prepare 500 ml water bottle before running',
      saveBtn: 'Save Reminder',
      titleError: 'Reminder title is required.',
      defaultNote: 'Routine reminder to stay consistent every day.',
      aiAssistantTitle: 'AI Smart Reminder Assistant',
      aiAssistantSubtitle: 'Ask AI to design meal, workout, or hydration reminders matched to your daily routine.',
      focusPlaceholder: 'Focus: e.g. often skip lunch or night-shift work schedule',
      focusAria: 'AI reminder focus note',
      generating: 'Planning...',
      suggestBtn: 'Suggest AI Schedule',
      useBtn: '+ Add',
      listTitle: 'Daily Reminder Schedule',
      activeCountPrefix: 'active of',
      activeCountMid: 'reminders',
      active: 'Active',
      inactive: 'Paused',
      toggleAria: 'Toggle reminder',
      deleteAria: 'Delete reminder',
    },
    analytics: {
      title: 'Weight Progress Charts & Periodic Analytics',
      subtitle: 'Track body weight trends and nutrition adherence across daily, weekly, monthly, and yearly horizons.',
      horizonAria: 'Analytics timeframe',
      logWeightTitle: 'Log New Weigh-In',
      weighDateLabel: 'Weigh-In Date',
      weightKgLabel: 'Body Weight (kg)',
      notePlaceholder: 'e.g. Morning weigh-in before breakfast',
      saveWeightBtn: 'Save Weight Entry',
      startWeight: 'Starting Weight',
      currentWeight: 'Current Weight',
      targetWeight: 'Target Weight',
      weightTrendTitle: 'Weight Trend',
      periodChange: 'Period change:',
      summaryTitle: 'Calorie & Activity Summary',
      targetAdherence: 'Target adherence:',
      totalProtein: 'Total Period Protein',
      totalCarbs: 'Total Carbs',
      totalFat: 'Total Fat',
      totalWorkoutDuration: 'Total Workout Time',
      historyTitle: 'Weight Log History',
      colDate: 'Date',
      colWeight: 'Weight',
      colNote: 'Note',
    },
    auth: {
      modalTitleLogin: 'Sign In to Avera',
      modalTitleRegister: 'Create Your Account',
      modalTitleReset: 'Reset Password',
      modalTitleAccount: 'Profile & Account Settings',
      tabLogin: 'Sign In',
      tabRegister: 'Register',
      tabReset: 'Reset Password',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'At least 6 characters',
      confirmPasswordLabel: 'Confirm Password',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g. Alex Morgan',
      languageSelectLabel: 'Preferred Language',
      bodyProfileHeading: 'Initial Body Profile & Diet Goal',
      liveTargetPreview: 'Estimated Daily Calorie Target',
      loginSubmitBtn: 'Sign In',
      registerSubmitBtn: 'Create Account & Start Plan',
      resetSubmitBtn: 'Send Reset Link',
      googleBtn: 'Continue with Google',
      orDivider: 'or use email',
      forgotPasswordLink: 'Forgot password?',
      backToLoginLink: 'Back to sign in',
      resetSentSuccess: 'Password reset link sent to your email. Check your inbox or spam folder.',
      registerSuccessCloud: 'Registration successful! Your account and diet plan are now active.',
      registerSuccessVerify: 'Account created! A verification email was sent. Verify your email to enable cloud sync.',
      registerSuccessLocalFallback: 'Profile and diet targets registered locally. To enable email/password cloud login, enable the Email/Password provider in Firebase Console or sign in with Google.',
      verifyEmailTitle: 'Email Verification Required for Cloud Sync',
      verifyEmailBody: 'Your data is safely stored on this device. Click the link in your email then refresh status to sync with the cloud.',
      resendVerificationBtn: 'Resend Verification',
      verificationSentNotice: 'Verification email resent.',
      checkVerificationBtn: "I've Verified",
      verifiedSuccessNotice: 'Email verified! Cloud sync is now active.',
      accountStatusCloud: 'Connected to Cloud (Email Verified)',
      accountStatusUnverified: 'Cloud Account Registered (Pending Verification)',
      accountStatusLocal: 'Local Profile (Not Signed Into Cloud)',
      editProfileHeading: 'Profile Info & Language',
      saveProfileBtn: 'Save Profile Changes',
      profileSavedNotice: 'Profile and language preferences updated.',
      signOutBtn: 'Sign Out',
      continueGuestBtn: 'Continue Without Sign-In (Local Mode)',
      showPasswordAria: 'Show password',
      hidePasswordAria: 'Hide password',
      passwordStrengthLabel: 'Password strength:',
      strengthWeak: 'Weak',
      strengthMedium: 'Medium',
      strengthStrong: 'Strong',
      authSetupHint: 'Note: Google Sign-In works immediately. For Email/Password cloud accounts, ensure Email/Password sign-in is enabled in Firebase Console.',
    },
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    dietPrograms: {
      balanced_cut: {
        name: 'Balanced Deficit',
        tagline: 'Steady fat loss of 0.4–0.5 kg/week without energy crashes.',
        recommendedFor: 'Beginners to intermediates seeking sustainable weight loss',
      },
      high_protein: {
        name: 'High Protein & Muscle Definition',
        tagline: 'Preserves lean muscle mass while cutting body fat.',
        recommendedFor: 'People strength training 3–5 times per week',
      },
      low_carb: {
        name: 'Smart Low-Carb',
        tagline: 'Stabilizes blood sugar with measured complex carbs & healthy fats.',
        recommendedFor: 'Anyone who feels sluggish after high-sugar or starchy meals',
      },
      maintenance: {
        name: 'Maintenance & Vitality',
        tagline: 'Maintain ideal weight with optimal daily performance and digestion.',
        recommendedFor: 'Users who have already reached their target weight',
      },
      lean_bulk: {
        name: 'Lean Surplus & Muscle Gain',
        tagline: 'Build weight and muscular strength steadily without excess fat gain.',
        recommendedFor: 'Lean individuals focused on progressive muscle building',
      },
    },
    workoutPrograms: {
      'wp-jogging': {
        title: 'Zone 2 Fat-Burn Jogging',
        level: 'Beginner–Intermediate',
        goalFocus: 'Cardiovascular endurance & steady fat oxidation',
        scheduleHint: 'Tue, Thu, Sat · 06:15',
        steps: [
          '5 min brisk walk to warm up ankle and knee joints.',
          '25 min relaxed-pace jogging (conversational effort).',
          '5 min cool-down walk and calf stretches.',
        ],
      },
      'wp-walking': {
        title: '8,000-Step Brisk Walk',
        level: 'All Levels',
        goalFocus: 'Boost daily NEAT without joint fatigue',
        scheduleHint: 'Daily · Afternoon 17:00',
        steps: [
          'Maintain upright posture with active arm swing.',
          'Hold a brisk 5–5.5 km/h pace for 35 core minutes.',
          'Finish with 5 min slow walk & hydration.',
        ],
      },
      'wp-cycling': {
        title: 'Cardio Interval Cycling',
        level: 'Intermediate',
        goalFocus: 'Leg power & VO2 max conditioning',
        scheduleHint: 'Wed & Sun · 07:00',
        steps: [
          '8 min light pedaling to warm up muscles.',
          '6 rounds: 2 min fast cadence + 2 min recovery spin.',
          '8 min easy cool-down spin.',
        ],
      },
      'wp-strength': {
        title: 'Foundational Full-Body Strength',
        level: 'Beginner–Advanced',
        goalFocus: 'Preserve & build lean muscle during a diet',
        scheduleHint: 'Mon, Wed, Fri · 18:00',
        steps: [
          'Goblet Squat / Barbell Squat: 3 sets × 10 reps.',
          'Dumbbell Bench Press / Push-ups: 3 sets × 10 reps.',
          'Lat Pulldown / Dumbbell Row: 3 sets × 12 reps + Plank 3 × 45s.',
        ],
      },
      'wp-hiit': {
        title: '20-Min Metabolic HIIT',
        level: 'Intermediate–Advanced',
        goalFocus: 'High-efficiency calorie burn on busy days',
        scheduleHint: 'Friday Morning · 06:30',
        steps: [
          '3 min full-body dynamic mobility.',
          '4 circuits: Jumping Jacks, Mountain Climbers, Squat Jumps, Light Burpees (35s work / 25s rest).',
          '3 min deep breathing & stretching.',
        ],
      },
      'wp-swimming': {
        title: 'Active Recovery Freestyle Swim',
        level: 'All Levels',
        goalFocus: 'Zero-impact full-body conditioning',
        scheduleHint: 'Saturday Afternoon · 16:00',
        steps: [
          '200m easy freestyle warm-up.',
          '6 × 100m steady pace with 30s rest.',
          '100m slow breaststroke cool-down.',
        ],
      },
    },
  },

  ms: {
    meta: { title: 'Avera — Studio Nutrisi, Diet & Kecergasan AI' },
    nav: {
      overview: 'Ringkasan',
      scanner: 'Imbas & Jurnal',
      workouts: 'Senaman',
      diet: 'Diet & Resipi',
      reminders: 'Peringatan',
      analytics: 'Berat & Analitik',
      studioLabel: 'Studio Nutrisi',
      openMenuAria: 'Buka menu navigasi',
    },
    header: {
      targetPrefix: 'Sasaran',
      kcalPerDay: 'kkal/hr',
      scanFood: 'Imbas Makanan',
      languageLabel: 'Bahasa',
      login: 'Log Masuk',
      register: 'Daftar',
      account: 'Akaun',
    },
    sidebar: {
      cloudActive: 'Penyegerakan Awan Aktif',
      cloudPendingVerification: 'Menunggu Pengesahan E-mel',
      localActive: 'Storan Tempatan Aktif',
      loginOrRegister: 'Log Masuk / Daftar',
      manageAccount: 'Profil & Akaun',
      signOut: 'Log Keluar',
    },
    common: {
      kcal: 'kkal',
      kcalPerDay: 'kkal / hari',
      kg: 'kg',
      min: 'mnt',
      minutes: 'minit',
      close: 'Tutup',
      save: 'Simpan',
      delete: 'Padam',
      date: 'Tarikh',
      notesOptional: 'Nota (pilihan)',
      actions: 'Tindakan',
      protein: 'Protein',
      carbs: 'Karbohidrat',
      fat: 'Lemak',
      fiber: 'Serat',
      pShort: 'P',
      cShort: 'K',
      fShort: 'L',
      today: 'Hari Ini',
    },
    horizons: { day: 'Hari Ini', week: '7 Hari', month: '30 Hari', year: '1 Tahun' },
    horizonShort: { day: '1H', week: '1M', month: '1B', year: '1T' },
    horizonAnalytics: { day: 'Hari Ini', week: '1 Minggu', month: '1 Bulan', year: '1 Tahun' },
    mealTypes: { breakfast: 'Sarapan', lunch: 'Makan Tengahari', dinner: 'Makan Malam', snack: 'Snek' },
    workoutTypes: {
      jogging: 'Joging',
      walking: 'Berjalan Pantas',
      cycling: 'Berbasikal',
      strength: 'Latihan Beban',
      hiit: 'HIIT',
      swimming: 'Berenang',
      yoga: 'Yoga',
    },
    intensities: { low: 'Ringan', moderate: 'Sederhana', high: 'Tinggi' },
    reminderCategories: {
      meal: 'Jadual Makan',
      workout: 'Jadual Senaman',
      hydration: 'Hidrasi Air',
      weighin: 'Timbang Berat',
    },
    genders: { male: 'Lelaki', female: 'Wanita' },
    activities: {
      sedentary: 'Sedentari (kurang bergerak)',
      light: 'Ringan (senaman 1–2x/minggu)',
      moderate: 'Sederhana (senaman 3–4x/minggu)',
      active: 'Aktif (senaman 5–6x/minggu)',
      athlete: 'Sangat Aktif / Atlet',
    },
    overview: {
      title: 'Kawalan Nutrisi & Kemajuan Harian',
      targetWeightLabel: 'Sasaran berat',
      currentWeightLabel: 'Semasa',
      remainingToGoal: 'Baki {kg} kg ke sasaran',
      gainToGoal: 'Tambah {kg} kg ke sasaran',
      goalReached: 'Sasaran berat badan dicapai',
      horizonAria: 'Tempoh kawalan AI',
      avgCalIn: 'Purata Kalori Masuk',
      adherence: 'Pematuhan',
      calBurned: 'Kalori Dibakar Senaman',
      sessions: 'sesi',
      weightChange: 'Perubahan Berat Badan',
      hydrationToday: 'Hidrasi Hari Ini',
      reduceWaterAria: 'Kurangkan 250 ml air',
      calorieBudgetTitle: 'Bajet Kalori Hari Ini',
      configureDiet: 'Tetapkan Sasaran Diet',
      macroBalanceTitle: 'Keseimbangan Makro Harian',
      itemsLogged: 'item dicatat',
      calorieTrendTitle: 'Trend Kalori',
      weightChartTitle: 'Graf Perkembangan Berat Badan',
      logWeight: 'Catat Berat',
      aiCoachTitle: 'Pembantu Kawalan AI',
      aiCoachSubtitle: 'Penilaian automatik keseimbangan kalori, makro, senaman, dan arah berat badan mengikut tempoh dipilih.',
      analyzing: 'Menganalisis...',
      analyzeBtn: 'Analisis Kawalan',
      statusOnTrack: 'Status: Mengikut Laluan',
      statusAdjustIntake: 'Status: Laras Pengambilan',
      statusBoostActivity: 'Status: Tingkat Aktiviti',
      evaluationLabel: 'Penilaian',
      aiReminderRec: 'Cadangan Peringatan AI',
      reminderAdded: 'Peringatan Ditambah',
      addToSchedule: 'Tambah ke Jadual Peringatan',
      aiCoachPromptHint: 'Pilih tempoh (Hari Ini, 7 Hari, 30 Hari, atau 1 Tahun) kemudian tekan butang analisis untuk panduan AI.',
      todayMealsTitle: 'Makanan Hari Ini',
      addOrScan: '+ Tambah / Imbas',
      noMealsToday: 'Belum ada makanan dicatat hari ini.',
      todayWorkoutsTitle: 'Aktiviti & Senaman Hari Ini',
      logWorkout: '+ Catat Senaman',
      noWorkoutsToday: 'Belum ada sesi senaman dicatat hari ini.',
      chooseWorkoutPrompt: 'Pilih program joging, berbasikal, atau latihan beban',
      intensityPrefix: 'Intensiti',
    },
    charts: {
      excess: 'Lebihan',
      remaining: 'Baki Sasaran',
      intake: 'Pengambilan',
      kcalIn: 'kkal masuk',
      workout: 'Senaman',
      kcalBurn: 'kkal dibakar',
      target: 'Sasaran',
      kcalDay: 'kkal / hari',
      noCalorieData: 'Tiada rekod kalori bagi tempoh ini.',
      daySubtitle: 'Agihan kalori mengikut waktu makan hari ini',
      weekSubtitle: 'Pengambilan vs pembakaran 7 hari terakhir',
      monthSubtitle: 'Purata harian setiap 5 hari (30 hari)',
      yearSubtitle: 'Purata kalori harian mengikut bulan (12 bulan)',
      targetLine: 'Garis sasaran',
      burnLabel: 'bakar',
      noWeightData: 'Belum ada catatan berat badan. Catat berat pertama anda untuk melihat graf.',
      weightNoteDefault: 'Catatan berat badan',
      calorieChartAria: 'Graf keseimbangan kalori',
      weightChartAria: 'Graf perkembangan berat badan',
    },
    scanner: {
      title: 'Pengimbas Nutrisi AI & Jurnal Makanan',
      subtitle: 'Imbas foto makanan atau huraikan hidangan anda untuk mengira kalori, protein, karbohidrat, lemak, dan serat serta-merta.',
      scanCardTitle: 'Imbas Makanan dengan AI',
      scanCardTag: 'Foto atau Huraian Teks',
      uploadAria: 'Muat naik foto makanan',
      previewAlt: 'Pratonton makanan untuk diimbas',
      uploadPrompt: 'Muat Naik / Ambil Foto Makanan',
      uploadHint: 'JPG, PNG, atau kamera terus',
      descLabel: 'Huraian atau nota saiz hidangan',
      descPlaceholder: 'Contoh: Nasi perang 150g, dada ayam panggang madu, brokoli kukus',
      sampleHint: 'Atau uji pantas dengan foto contoh:',
      mealTimeLabel: 'Waktu Makan:',
      scanning: 'Mengimbas Nutrisi...',
      analyzeFoodBtn: 'Analisis Nutrisi dengan AI',
      scanEmptyError: 'Muat naik foto makanan, pilih foto contoh, atau tulis nama makanan terlebih dahulu.',
      aiResultKicker: 'Hasil Imbasan AI · Skor Nutrisi',
      portionLabel: 'Saiz Hidangan:',
      saveToJournal: 'Simpan ke Jurnal',
      detectedLabel: 'Bahan dikesan:',
      dietitianTipLabel: 'Nasihat Pakar Nutrisi AI:',
      manualTitle: 'Catat Makanan Manual',
      foodNameLabel: 'Nama Makanan',
      foodNamePlaceholder: 'Contoh: Nasi Goreng Ayam',
      portionInputLabel: 'Saiz Hidangan',
      caloriesLabel: 'Kalori (kkal)',
      saveManualBtn: 'Simpan Makanan ke Jurnal',
      journalTitle: 'Catatan Jurnal',
      totalLabel: 'Jumlah:',
      emptyJournal: 'Belum ada makanan dicatat pada {date}. Gunakan Pengimbas AI atau borang manual di atas.',
      colFood: 'Makanan',
      colTime: 'Waktu',
      colCalories: 'Kalori',
      sourceScan: 'Imbasan AI',
      sourceRecipe: 'Resipi Diet',
      sourceManual: 'Input Manual',
      deleteMealAria: 'Padam',
    },
    workouts: {
      bannerTag: 'Program Latihan Berstruktur',
      bannerTitle: 'Joging, Berjalan, Berbasikal & Latihan Beban',
      bannerSubtitle: 'Pilih program senaman harian atau catat sesi anda. Pembakaran kalori dikira secara automatik berdasarkan berat badan anda',
      bannerImgAlt: 'Pelari pagi di laluan taman',
      logCardTitle: 'Catat Sesi Senaman',
      estimatePrefix: 'Anggaran',
      typeLabel: 'Jenis Senaman',
      titleLabel: 'Tajuk Sesi',
      durationLabel: 'Tempoh (minit)',
      intensityLabel: 'Intensiti',
      notesPlaceholder: 'Contoh: 5 km, beban 20 kg',
      saveWorkoutBtn: 'Simpan Sesi Senaman',
      titleRequiredError: 'Tajuk senaman wajib diisi.',
      durationError: 'Tempoh mestilah antara 1 hingga 600 minit.',
      programsTitle: 'Pilihan Program Senaman',
      filterAll: 'Semua',
      loadToFormBtn: 'Muat ke Borang Catatan',
      historyTitle: 'Sejarah Senaman Terkini',
      totalSessions: 'jumlah sesi',
      colDate: 'Tarikh',
      colWorkout: 'Senaman',
      colDuration: 'Tempoh',
      colBurned: 'Kalori Dibakar',
      deleteWorkoutAria: 'Padam sesi',
    },
    diet: {
      title: 'Program Diet, Menu Sasaran Berat & Resipi Sihat',
      subtitle: 'Laraskan sasaran berat badan anda, pilih strategi diet, dan biarkan AI merancang menu harian serta resipi sihat yang tepat.',
      calibratorTitle: 'Penentukuran Sasaran Berat Badan',
      currentWeightLabel: 'Berat Semasa (kg)',
      targetWeightLabel: 'Sasaran Berat (kg)',
      heightLabel: 'Tinggi (cm)',
      ageLabel: 'Umur',
      genderLabel: 'Jantina',
      activityLabel: 'Tahap Aktiviti Harian',
      tdeeLabel: 'Keperluan Harian (TDEE)',
      programCalTarget: 'Sasaran Kalori Program',
      macroEstimate: 'Anggaran Makro',
      etaLabel: 'Anggaran Capai Sasaran',
      atTarget: 'Sudah capai sasaran',
      weeksSuffix: 'minggu',
      perWeek: 'kg/mgg',
      updatedBtn: 'Sasaran Diet Dikemas Kini',
      saveTargetBtn: 'Simpan & Guna Sasaran Diet',
      selectProgramTitle: 'Pilih Program Diet',
      suitableFor: 'Sesuai untuk:',
      selected: 'Dipilih',
      choose: 'Pilih',
      aiMenuTitle: 'Cadangan Menu Harian AI Mengikut Sasaran Berat',
      aiMenuSubtitle: 'Menyusun Sarapan, Makan Tengahari, Makan Malam, Snek, dan 1 resipi diet baharu menghampiri',
      preferencesPlaceholder: 'Pilihan: contoh tanpa makanan laut / menu jimat',
      preferencesAria: 'Pilihan makanan untuk menu AI',
      generatingMenu: 'Menyusun Menu...',
      generateMenuBtn: 'Jana Menu Harian AI',
      menuStrategy: 'Strategi Menu',
      logThisMenu: '+ Catat Menu Ini',
      aiRecipeTag: 'Resipi Diet Cadangan AI',
      saveToBook: 'Simpan ke Buku Resipi',
      ingredientsLabel: 'Bahan-bahan:',
      stepsLabel: 'Cara Memasak:',
      recipeBookTitle: 'Buku Resipi Makanan Sihat untuk Diet',
      recipesAvailable: 'resipi tersedia',
      viewRecipeBtn: 'Lihat Resipi',
      loggedBtn: 'Tercatat',
      logMealBtn: 'Catat Makan',
      recipeStepsHeading: 'Langkah Penyediaan',
      logTodayBtn: 'Catat ke Jurnal Hari Ini',
    },
    reminders: {
      title: 'Peringatan Jadual Makan, Senaman & Hidrasi AI',
      subtitle: 'Tetapkan penggera harian anda dan minta AI mencadangkan masa peringatan optimum untuk tabiat yang konsisten.',
      addTitle: 'Tambah Peringatan Baharu',
      titleLabel: 'Tajuk Peringatan',
      titlePlaceholder: 'Contoh: Joging Petang 30 Minit',
      categoryLabel: 'Kategori',
      timeLabel: 'Masa',
      noteLabel: 'Nota Peringatan (pilihan)',
      notePlaceholder: 'Contoh: Sediakan botol air 500 ml sebelum berlari',
      saveBtn: 'Simpan Peringatan',
      titleError: 'Tajuk peringatan wajib diisi.',
      defaultNote: 'Peringatan rutin untuk kekal konsisten setiap hari.',
      aiAssistantTitle: 'Pembantu Peringatan Pintar AI',
      aiAssistantSubtitle: 'Minta AI menyusun peringatan makan, senaman, atau hidrasi yang sesuai dengan rutin anda.',
      focusPlaceholder: 'Fokus: contoh kerap lupa makan tengahari atau syif malam',
      focusAria: 'Nota fokus peringatan AI',
      generating: 'Menyusun...',
      suggestBtn: 'Cadangkan Jadual AI',
      useBtn: '+ Guna',
      listTitle: 'Senarai Jadual Peringatan Harian',
      activeCountPrefix: 'aktif daripada',
      activeCountMid: 'peringatan',
      active: 'Aktif',
      inactive: 'Dijeda',
      toggleAria: 'Aktifkan peringatan',
      deleteAria: 'Padam peringatan',
    },
    analytics: {
      title: 'Graf Perkembangan Berat Badan & Analitik Berkala',
      subtitle: 'Pantau perubahan berat badan dan pematuhan nutrisi dalam skala harian, mingguan, bulanan, dan tahunan.',
      horizonAria: 'Tempoh masa analitik',
      logWeightTitle: 'Catat Berat Badan Baharu',
      weighDateLabel: 'Tarikh Timbang',
      weightKgLabel: 'Berat Badan (kg)',
      notePlaceholder: 'Contoh: Timbang pagi sebelum makan',
      saveWeightBtn: 'Simpan Berat Badan',
      startWeight: 'Berat Awal',
      currentWeight: 'Berat Semasa',
      targetWeight: 'Sasaran Berat',
      weightTrendTitle: 'Trend Berat Badan',
      periodChange: 'Perubahan tempoh:',
      summaryTitle: 'Ringkasan Kalori & Aktiviti',
      targetAdherence: 'Pematuhan sasaran:',
      totalProtein: 'Jumlah Protein Tempoh',
      totalCarbs: 'Jumlah Karbohidrat',
      totalFat: 'Jumlah Lemak',
      totalWorkoutDuration: 'Jumlah Tempoh Senaman',
      historyTitle: 'Sejarah Catatan Berat Badan',
      colDate: 'Tarikh',
      colWeight: 'Berat Badan',
      colNote: 'Nota',
    },
    auth: {
      modalTitleLogin: 'Log Masuk ke Avera',
      modalTitleRegister: 'Daftar Akaun Baharu',
      modalTitleReset: 'Tetap Semula Kata Laluan',
      modalTitleAccount: 'Profil & Tetapan Akaun',
      tabLogin: 'Log Masuk',
      tabRegister: 'Daftar Akaun',
      tabReset: 'Lupa Kata Laluan',
      emailLabel: 'Alamat E-mel',
      emailPlaceholder: 'nama@emel.com',
      passwordLabel: 'Kata Laluan',
      passwordPlaceholder: 'Sekurang-kurangnya 6 aksara',
      confirmPasswordLabel: 'Sahkan Kata Laluan',
      fullNameLabel: 'Nama Penuh',
      fullNamePlaceholder: 'Contoh: Aiman Hakim',
      languageSelectLabel: 'Bahasa Pilihan',
      bodyProfileHeading: 'Profil Tubuh & Sasaran Diet Awal',
      liveTargetPreview: 'Anggaran Sasaran Kalori Harian Anda',
      loginSubmitBtn: 'Log Masuk',
      registerSubmitBtn: 'Cipta Akaun & Mula Program',
      resetSubmitBtn: 'Hantar Pautan Tetap Semula',
      googleBtn: 'Teruskan dengan Google',
      orDivider: 'atau guna e-mel',
      forgotPasswordLink: 'Lupa kata laluan?',
      backToLoginLink: 'Kembali ke log masuk',
      resetSentSuccess: 'Pautan tetap semula kata laluan telah dihantar ke e-mel anda.',
      registerSuccessCloud: 'Pendaftaran berjaya! Akaun dan pelan diet anda kini aktif.',
      registerSuccessVerify: 'Akaun berjaya dicipta! E-mel pengesahan telah dihantar. Sahkan e-mel anda untuk menyegerakkan ke awan.',
      registerSuccessLocalFallback: 'Profil dan sasaran diet didaftarkan secara tempatan. Untuk log masuk e-mel awan, aktifkan pembekal Email/Password di Firebase Console atau log masuk dengan Google.',
      verifyEmailTitle: 'Pengesahan E-mel Diperlukan untuk Cloud Sync',
      verifyEmailBody: 'Data anda selamat disimpan di peranti ini. Klik pautan dalam e-mel anda dan muat semula status untuk penyegerakan awan.',
      resendVerificationBtn: 'Hantar Semula Pengesahan',
      verificationSentNotice: 'E-mel pengesahan dihantar semula.',
      checkVerificationBtn: 'Saya Sudah Mengesahkan',
      verifiedSuccessNotice: 'E-mel disahkan! Penyegerakan awan kini aktif.',
      accountStatusCloud: 'Disambung ke Awan (E-mel Disahkan)',
      accountStatusUnverified: 'Akaun Awan Didaftar (Menunggu Pengesahan)',
      accountStatusLocal: 'Profil Tempatan (Belum Log Masuk Awan)',
      editProfileHeading: 'Maklumat Profil & Bahasa',
      saveProfileBtn: 'Simpan Perubahan Profil',
      profileSavedNotice: 'Profil dan pilihan bahasa dikemas kini.',
      signOutBtn: 'Log Keluar',
      continueGuestBtn: 'Teruskan Tanpa Log Masuk (Mod Tempatan)',
      showPasswordAria: 'Tunjukkan kata laluan',
      hidePasswordAria: 'Sembunyikan kata laluan',
      passwordStrengthLabel: 'Kekuatan kata laluan:',
      strengthWeak: 'Lemah',
      strengthMedium: 'Sederhana',
      strengthStrong: 'Kuat',
      authSetupHint: 'Nota: Log Masuk Google sedia digunakan. Untuk pendaftaran E-mel/Kata Laluan awan, pastikan penyedia Email/Password diaktifkan dalam Firebase Console.',
    },
    weekdaysShort: ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'],
    monthsShort: ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'],
    dietPrograms: {
      balanced_cut: {
        name: 'Defisit Seimbang',
        tagline: 'Penurunan berat badan stabil 0.4–0.5 kg/minggu tanpa keletihan.',
        recommendedFor: 'Pengguna baharu hingga pertengahan yang mahu turun berat secara mampan',
      },
      high_protein: {
        name: 'Tinggi Protein & Definisi Otot',
        tagline: 'Mengekalkan jisim otot semasa fasa pembakaran lemak.',
        recommendedFor: 'Pengguna yang kerap berlatih beban 3–5 kali seminggu',
      },
      low_carb: {
        name: 'Rendah Karbohidrat Pintar',
        tagline: 'Menstabilkan gula darah dengan karbohidrat kompleks terkawal & lemak sihat.',
        recommendedFor: 'Mereka yang mudah mengantuk selepas makanan tinggi gula/kanji',
      },
      maintenance: {
        name: 'Pengekalan & Kecergasan',
        tagline: 'Mengekalkan berat badan ideal dengan prestasi harian dan penghadaman optimum.',
        recommendedFor: 'Pengguna yang sudah mencapai sasaran berat badan',
      },
      lean_bulk: {
        name: 'Surplus Bersih & Jisim Otot',
        tagline: 'Menaikkan berat badan dan kekuatan otot secara terkawal tanpa lemak berlebihan.',
        recommendedFor: 'Individu kurus atau fokus membina otot secara progresif',
      },
    },
    workoutPrograms: {
      'wp-jogging': {
        title: 'Joging Zon 2 Pembakar Lemak',
        level: 'Permulaan–Pertengahan',
        goalFocus: 'Daya tahan jantung & pembakaran lemak stabil',
        scheduleHint: 'Selasa, Khamis, Sabtu · 06:15',
        steps: [
          '5 minit berjalan pantas untuk memanaskan sendi buku lali & lutut.',
          '25 minit joging rentak santai (masih mampu berbual pendek).',
          '5 minit berjalan perlahan & regangan betis.',
        ],
      },
      'wp-walking': {
        title: 'Berjalan Pantas 8,000 Langkah',
        level: 'Semua Tahap',
        goalFocus: 'Meningkatkan NEAT harian tanpa membebankan sendi',
        scheduleHint: 'Setiap Hari · Petang 17:00',
        steps: [
          'Kekalkan postur tegak dengan hayunan lengan aktif.',
          'Kekalkan kelajuan 5–5.5 km/j selama 35 minit teras.',
          'Akhiri dengan 5 minit berjalan perlahan & hidrasi.',
        ],
      },
      'wp-cycling': {
        title: 'Berbasikal Selang Kardio',
        level: 'Pertengahan',
        goalFocus: 'Kekuatan kaki & kapasiti VO2 max',
        scheduleHint: 'Rabu & Ahad · 07:00',
        steps: [
          '8 minit kayuhan ringan untuk memanaskan otot.',
          '6 pusingan: 2 minit kayuhan pantas + 2 minit pemulihan.',
          '8 minit kayuhan santai untuk penyejukan.',
        ],
      },
      'wp-strength': {
        title: 'Latihan Beban Seluruh Badan Asas',
        level: 'Permulaan–Mahir',
        goalFocus: 'Mengekal & membina jisim otot semasa program diet',
        scheduleHint: 'Isnin, Rabu, Jumaat · 18:00',
        steps: [
          'Goblet Squat / Barbell Squat 3 set × 10 ulangan.',
          'Dumbbell Bench Press / Tekan Tubi 3 set × 10 ulangan.',
          'Lat Pulldown / Dumbbell Row 3 set × 12 ulangan + Plank 3 × 45 saat.',
        ],
      },
      'wp-hiit': {
        title: 'HIIT Metabolik 20 Minit',
        level: 'Pertengahan–Mahir',
        goalFocus: 'Pembakaran kalori cekap ketika jadual sibuk',
        scheduleHint: 'Jumaat Pagi · 06:30',
        steps: [
          '3 minit mobiliti dinamik seluruh badan.',
          '4 litar: Jumping Jack, Mountain Climber, Squat Jump, Burpee ringan (35s kerja / 25s rehat).',
          '3 minit pernafasan dalam & regangan.',
        ],
      },
      'wp-swimming': {
        title: 'Renang Gaya Bebas Pemulihan Aktif',
        level: 'Semua Tahap',
        goalFocus: 'Senaman seluruh badan tanpa hentakan sendi',
        scheduleHint: 'Sabtu Petang · 16:00',
        steps: [
          '200 meter pemanasan gaya bebas santai.',
          '6 × 100 meter tempo stabil dengan rehat 30 saat.',
          '100 meter gaya kuak dada perlahan untuk penyejukan.',
        ],
      },
    },
  },

  es: {
    meta: { title: 'Avera — Estudio de Nutrición, Dieta y Fitness IA' },
    nav: {
      overview: 'Resumen',
      scanner: 'Escáner y Diario',
      workouts: 'Entrenos',
      diet: 'Dieta y Recetas',
      reminders: 'Recordatorios',
      analytics: 'Peso y Analítica',
      studioLabel: 'Estudio de Nutrición',
      openMenuAria: 'Abrir menú de navegación',
    },
    header: {
      targetPrefix: 'Meta',
      kcalPerDay: 'kcal/día',
      scanFood: 'Escanear Comida',
      languageLabel: 'Idioma',
      login: 'Iniciar Sesión',
      register: 'Registrarse',
      account: 'Cuenta',
    },
    sidebar: {
      cloudActive: 'Sincronización en la Nube Activa',
      cloudPendingVerification: 'Pendiente de Verificación',
      localActive: 'Almacenamiento Local Activo',
      loginOrRegister: 'Iniciar Sesión / Registro',
      manageAccount: 'Perfil y Cuenta',
      signOut: 'Cerrar Sesión',
    },
    common: {
      kcal: 'kcal',
      kcalPerDay: 'kcal / día',
      kg: 'kg',
      min: 'min',
      minutes: 'minutos',
      close: 'Cerrar',
      save: 'Guardar',
      delete: 'Eliminar',
      date: 'Fecha',
      notesOptional: 'Notas (opcional)',
      actions: 'Acciones',
      protein: 'Proteína',
      carbs: 'Carbohidratos',
      fat: 'Grasa',
      fiber: 'Fibra',
      pShort: 'P',
      cShort: 'C',
      fShort: 'G',
      today: 'Hoy',
    },
    horizons: { day: 'Hoy', week: '7 Días', month: '30 Días', year: '1 Año' },
    horizonShort: { day: '1D', week: '1S', month: '1M', year: '1A' },
    horizonAnalytics: { day: 'Hoy', week: '1 Semana', month: '1 Mes', year: '1 Año' },
    mealTypes: { breakfast: 'Desayuno', lunch: 'Almuerzo', dinner: 'Cena', snack: 'Merienda' },
    workoutTypes: {
      jogging: 'Trote',
      walking: 'Caminata',
      cycling: 'Ciclismo',
      strength: 'Fuerza',
      hiit: 'HIIT',
      swimming: 'Natación',
      yoga: 'Yoga',
    },
    intensities: { low: 'Ligera', moderate: 'Moderada', high: 'Alta' },
    reminderCategories: {
      meal: 'Horario de Comida',
      workout: 'Entrenamiento',
      hydration: 'Hidratación',
      weighin: 'Pesaje',
    },
    genders: { male: 'Hombre', female: 'Mujer' },
    activities: {
      sedentary: 'Sedentario (poco movimiento)',
      light: 'Ligero (1–2 entrenos/semana)',
      moderate: 'Moderado (3–4 entrenos/semana)',
      active: 'Activo (5–6 entrenos/semana)',
      athlete: 'Muy Activo / Atleta',
    },
    overview: {
      title: 'Control Nutricional y Progreso Diario',
      targetWeightLabel: 'Peso objetivo',
      currentWeightLabel: 'Actual',
      remainingToGoal: 'Faltan {kg} kg para la meta',
      gainToGoal: 'Sumar {kg} kg para la meta',
      goalReached: 'Meta de peso alcanzada',
      horizonAria: 'Período de control IA',
      avgCalIn: 'Calorías Promedio',
      adherence: 'Adherencia',
      calBurned: 'Calorías Quemadas',
      sessions: 'sesiones',
      weightChange: 'Cambio de Peso',
      hydrationToday: 'Hidratación de Hoy',
      reduceWaterAria: 'Restar 250 ml de agua',
      calorieBudgetTitle: 'Presupuesto Calórico de Hoy',
      configureDiet: 'Ajustar Meta de Dieta',
      macroBalanceTitle: 'Balance Diario de Macros',
      itemsLogged: 'registros',
      calorieTrendTitle: 'Tendencia Calórica',
      weightChartTitle: 'Gráfico de Evolución de Peso',
      logWeight: 'Registrar Peso',
      aiCoachTitle: 'Asistente de Control IA',
      aiCoachSubtitle: 'Evaluación automática de calorías, macros, ejercicio y evolución de peso para el período elegido.',
      analyzing: 'Analizando...',
      analyzeBtn: 'Analizar Control',
      statusOnTrack: 'Estado: En Camino',
      statusAdjustIntake: 'Estado: Ajustar Ingesta',
      statusBoostActivity: 'Estado: Aumentar Actividad',
      evaluationLabel: 'Evaluación',
      aiReminderRec: 'Recordatorio Recomendado por IA',
      reminderAdded: 'Recordatorio Añadido',
      addToSchedule: 'Añadir a la Agenda',
      aiCoachPromptHint: 'Selecciona un período (Hoy, 7 Días, 30 Días o 1 Año) y pulsa Analizar para obtener recomendaciones específicas.',
      todayMealsTitle: 'Comidas de Hoy',
      addOrScan: '+ Añadir / Escanear',
      noMealsToday: 'Aún no hay comidas registradas hoy.',
      todayWorkoutsTitle: 'Actividad y Entrenos de Hoy',
      logWorkout: '+ Registrar Entreno',
      noWorkoutsToday: 'Aún no hay sesiones registradas hoy.',
      chooseWorkoutPrompt: 'Elige un programa de trote, ciclismo o fuerza',
      intensityPrefix: 'Intensidad',
    },
    charts: {
      excess: 'Exceso',
      remaining: 'Restante',
      intake: 'Ingesta',
      kcalIn: 'kcal ing.',
      workout: 'Entreno',
      kcalBurn: 'kcal quem.',
      target: 'Meta',
      kcalDay: 'kcal / día',
      noCalorieData: 'Sin registros calóricos en este período.',
      daySubtitle: 'Distribución calórica por comida hoy',
      weekSubtitle: 'Ingesta vs quema en los últimos 7 días',
      monthSubtitle: 'Promedio diario cada 5 días (30 días)',
      yearSubtitle: 'Promedio calórico mensual (12 meses)',
      targetLine: 'Línea meta',
      burnLabel: 'quemadas',
      noWeightData: 'Sin registros de peso. Registra tu primer peso para ver el gráfico.',
      weightNoteDefault: 'Registro de peso',
      calorieChartAria: 'Gráfico de balance calórico',
      weightChartAria: 'Gráfico de evolución de peso',
    },
    scanner: {
      title: 'Escáner Nutricional IA y Diario de Comidas',
      subtitle: 'Escanea una foto o describe tu plato para calcular calorías, proteínas, carbohidratos, grasas y fibra al instante.',
      scanCardTitle: 'Escanear Comida con IA',
      scanCardTag: 'Foto o Descripción',
      uploadAria: 'Subir foto de comida',
      previewAlt: 'Vista previa de comida a escanear',
      uploadPrompt: 'Subir / Tomar Foto del Plato',
      uploadHint: 'JPG, PNG o cámara directa',
      descLabel: 'Descripción o notas de porción',
      descPlaceholder: 'Ejemplo: 150g arroz integral, pechuga de pollo a la plancha, brócoli al vapor',
      sampleHint: 'O prueba rápido con una foto de ejemplo:',
      mealTimeLabel: 'Comida:',
      scanning: 'Analizando Nutrientes...',
      analyzeFoodBtn: 'Analizar Nutrición con IA',
      scanEmptyError: 'Sube una foto, elige un ejemplo o escribe el nombre del plato primero.',
      aiResultKicker: 'Resultado del Escáner IA · Puntuación',
      portionLabel: 'Porción:',
      saveToJournal: 'Guardar en Diario',
      detectedLabel: 'Ingredientes detectados:',
      dietitianTipLabel: 'Consejo del Nutricionista IA:',
      manualTitle: 'Registro Manual de Comida',
      foodNameLabel: 'Nombre del Alimento',
      foodNamePlaceholder: 'Ej: Arroz con pollo',
      portionInputLabel: 'Porción',
      caloriesLabel: 'Calorías (kcal)',
      saveManualBtn: 'Guardar en Diario',
      journalTitle: 'Registro del Diario',
      totalLabel: 'Total:',
      emptyJournal: 'No hay comidas registradas el {date}. Usa el Escáner IA o el formulario manual.',
      colFood: 'Alimento',
      colTime: 'Comida',
      colCalories: 'Calorías',
      sourceScan: 'Escaneo IA',
      sourceRecipe: 'Receta Dieta',
      sourceManual: 'Entrada Manual',
      deleteMealAria: 'Eliminar',
    },
    workouts: {
      bannerTag: 'Programas de Entrenamiento Estructurados',
      bannerTitle: 'Trote, Caminata, Ciclismo y Fuerza',
      bannerSubtitle: 'Elige un plan diario o registra tu sesión. El gasto calórico se calcula automáticamente según tu peso',
      bannerImgAlt: 'Corredor matutino en el parque',
      logCardTitle: 'Registrar Sesión de Entreno',
      estimatePrefix: 'Estimado',
      typeLabel: 'Tipo de Ejercicio',
      titleLabel: 'Título de la Sesión',
      durationLabel: 'Duración (min)',
      intensityLabel: 'Intensidad',
      notesPlaceholder: 'Ej: 5 km, mancuernas 20 kg',
      saveWorkoutBtn: 'Guardar Sesión',
      titleRequiredError: 'El título de la sesión es obligatorio.',
      durationError: 'La duración debe estar entre 1 y 600 minutos.',
      programsTitle: 'Programas Recomendados',
      filterAll: 'Todos',
      loadToFormBtn: 'Cargar en Formulario',
      historyTitle: 'Historial Reciente de Entrenos',
      totalSessions: 'sesiones totales',
      colDate: 'Fecha',
      colWorkout: 'Entrenamiento',
      colDuration: 'Duración',
      colBurned: 'Calorías Quemadas',
      deleteWorkoutAria: 'Eliminar sesión',
    },
    diet: {
      title: 'Programas de Dieta, Menú por Meta y Recetas Saludables',
      subtitle: 'Calibra tu meta de peso, elige una estrategia de dieta y deja que la IA diseñe tu menú diario y recetas.',
      calibratorTitle: 'Calibración de Meta de Peso',
      currentWeightLabel: 'Peso Actual (kg)',
      targetWeightLabel: 'Peso Objetivo (kg)',
      heightLabel: 'Altura (cm)',
      ageLabel: 'Edad',
      genderLabel: 'Género',
      activityLabel: 'Nivel de Actividad Diaria',
      tdeeLabel: 'Gasto Diario (TDEE)',
      programCalTarget: 'Meta Calórica del Programa',
      macroEstimate: 'Objetivos de Macros',
      etaLabel: 'Tiempo Estimado a la Meta',
      atTarget: 'En la meta',
      weeksSuffix: 'semanas',
      perWeek: 'kg/sem',
      updatedBtn: 'Meta Actualizada',
      saveTargetBtn: 'Guardar y Aplicar Meta',
      selectProgramTitle: 'Elegir Programa de Dieta',
      suitableFor: 'Ideal para:',
      selected: 'Seleccionado',
      choose: 'Elegir',
      aiMenuTitle: 'Menú Diario IA Basado en tu Meta de Peso',
      aiMenuSubtitle: 'Genera Desayuno, Almuerzo, Cena, Merienda y 1 receta saludable cercana a',
      preferencesPlaceholder: 'Preferencias: ej. sin mariscos / menú económico',
      preferencesAria: 'Preferencias para el menú IA',
      generatingMenu: 'Creando Menú...',
      generateMenuBtn: 'Generar Menú Diario IA',
      menuStrategy: 'Estrategia del Menú',
      logThisMenu: '+ Registrar Comida',
      aiRecipeTag: 'Receta Recomendada por IA',
      saveToBook: 'Guardar en Recetario',
      ingredientsLabel: 'Ingredientes:',
      stepsLabel: 'Preparación:',
      recipeBookTitle: 'Recetario Saludable de Dieta',
      recipesAvailable: 'recetas disponibles',
      viewRecipeBtn: 'Ver Receta',
      loggedBtn: 'Registrado',
      logMealBtn: 'Registrar',
      recipeStepsHeading: 'Pasos de Preparación',
      logTodayBtn: 'Registrar en Diario de Hoy',
    },
    reminders: {
      title: 'Recordatorios IA de Comida, Entreno e Hidratación',
      subtitle: 'Configura tus alertas diarias y pide a la IA horarios óptimos para mantener tus hábitos.',
      addTitle: 'Nuevo Recordatorio',
      titleLabel: 'Título',
      titlePlaceholder: 'Ej: Trote de tarde 30 min',
      categoryLabel: 'Categoría',
      timeLabel: 'Hora',
      noteLabel: 'Nota (opcional)',
      notePlaceholder: 'Ej: Preparar botella de 500 ml antes de salir',
      saveBtn: 'Guardar Recordatorio',
      titleError: 'El título del recordatorio es obligatorio.',
      defaultNote: 'Recordatorio diario para mantener la constancia.',
      aiAssistantTitle: 'Asistente Inteligente de Horarios IA',
      aiAssistantSubtitle: 'Pide a la IA sugerencias de recordatorios adaptadas a tu rutina.',
      focusPlaceholder: 'Enfoque: ej. suelo olvidar el almuerzo o trabajo de noche',
      focusAria: 'Nota de enfoque para recordatorios IA',
      generating: 'Planificando...',
      suggestBtn: 'Sugerir Horarios IA',
      useBtn: '+ Usar',
      listTitle: 'Agenda Diaria de Recordatorios',
      activeCountPrefix: 'activos de',
      activeCountMid: 'recordatorios',
      active: 'Activo',
      inactive: 'Pausado',
      toggleAria: 'Activar recordatorio',
      deleteAria: 'Eliminar recordatorio',
    },
    analytics: {
      title: 'Evolución de Peso y Analítica Periódica',
      subtitle: 'Supervisa tus cambios de peso y cumplimiento nutricional por día, semana, mes y año.',
      horizonAria: 'Período de analítica',
      logWeightTitle: 'Registrar Nuevo Peso',
      weighDateLabel: 'Fecha de Pesaje',
      weightKgLabel: 'Peso Corporal (kg)',
      notePlaceholder: 'Ej: Pesaje en ayunas por la mañana',
      saveWeightBtn: 'Guardar Peso',
      startWeight: 'Peso Inicial',
      currentWeight: 'Peso Actual',
      targetWeight: 'Peso Objetivo',
      weightTrendTitle: 'Tendencia de Peso',
      periodChange: 'Cambio del período:',
      summaryTitle: 'Resumen de Calorías y Actividad',
      targetAdherence: 'Adherencia a la meta:',
      totalProtein: 'Proteína Total',
      totalCarbs: 'Carbohidratos Totales',
      totalFat: 'Grasas Totales',
      totalWorkoutDuration: 'Tiempo Total de Entreno',
      historyTitle: 'Historial de Pesajes',
      colDate: 'Fecha',
      colWeight: 'Peso',
      colNote: 'Nota',
    },
    auth: {
      modalTitleLogin: 'Iniciar Sesión en Avera',
      modalTitleRegister: 'Crear Nueva Cuenta',
      modalTitleReset: 'Restablecer Contraseña',
      modalTitleAccount: 'Perfil y Configuración de Cuenta',
      tabLogin: 'Iniciar Sesión',
      tabRegister: 'Registrarse',
      tabReset: 'Recuperar Clave',
      emailLabel: 'Correo Electrónico',
      emailPlaceholder: 'tu@correo.com',
      passwordLabel: 'Contraseña',
      passwordPlaceholder: 'Mínimo 6 caracteres',
      confirmPasswordLabel: 'Confirmar Contraseña',
      fullNameLabel: 'Nombre Completo',
      fullNamePlaceholder: 'Ej: Sofía Ramírez',
      languageSelectLabel: 'Idioma Preferido',
      bodyProfileHeading: 'Perfil Corporal y Meta Inicial',
      liveTargetPreview: 'Meta Calórica Diaria Estimada',
      loginSubmitBtn: 'Entrar a la Cuenta',
      registerSubmitBtn: 'Crear Cuenta y Comenzar',
      resetSubmitBtn: 'Enviar Enlace de Recuperación',
      googleBtn: 'Continuar con Google',
      orDivider: 'o usa tu correo',
      forgotPasswordLink: '¿Olvidaste tu contraseña?',
      backToLoginLink: 'Volver a iniciar sesión',
      resetSentSuccess: 'Enlace de restablecimiento enviado a tu correo.',
      registerSuccessCloud: '¡Registro exitoso! Tu cuenta y plan de dieta están activos.',
      registerSuccessVerify: '¡Cuenta creada! Enviamos un correo de verificación. Verifica tu correo para activar la sincronización en la nube.',
      registerSuccessLocalFallback: 'Perfil y meta registrados localmente. Para acceso por correo en la nube, habilita Email/Password en Firebase Console o inicia con Google.',
      verifyEmailTitle: 'Verificación de Correo Requerida para Cloud Sync',
      verifyEmailBody: 'Tus datos están guardados en este dispositivo. Haz clic en el enlace de tu correo y actualiza el estado para sincronizar.',
      resendVerificationBtn: 'Reenviar Verificación',
      verificationSentNotice: 'Correo de verificación reenviado.',
      checkVerificationBtn: 'Ya Verifiqué',
      verifiedSuccessNotice: '¡Correo verificado! Sincronización en la nube activa.',
      accountStatusCloud: 'Conectado a la Nube (Verificado)',
      accountStatusUnverified: 'Cuenta en la Nube (Verificación Pendiente)',
      accountStatusLocal: 'Perfil Local (Sin Sesión en la Nube)',
      editProfileHeading: 'Información del Perfil e Idioma',
      saveProfileBtn: 'Guardar Cambios',
      profileSavedNotice: 'Perfil e idioma actualizados.',
      signOutBtn: 'Cerrar Sesión',
      continueGuestBtn: 'Continuar Sin Cuenta (Modo Local)',
      showPasswordAria: 'Mostrar contraseña',
      hidePasswordAria: 'Ocultar contraseña',
      passwordStrengthLabel: 'Seguridad:',
      strengthWeak: 'Débil',
      strengthMedium: 'Media',
      strengthStrong: 'Fuerte',
      authSetupHint: 'Nota: El acceso con Google funciona de inmediato. Para cuentas con correo/contraseña en la nube, activa Email/Password en Firebase Console.',
    },
    weekdaysShort: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
    monthsShort: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    dietPrograms: {
      balanced_cut: {
        name: 'Déficit Equilibrado',
        tagline: 'Pérdida estable de 0,4–0,5 kg/semana sin fatiga.',
        recommendedFor: 'Principiantes e intermedios que buscan bajar de peso de forma sostenible',
      },
      high_protein: {
        name: 'Alto en Proteína y Definición',
        tagline: 'Preserva la masa muscular durante la fase de pérdida de grasa.',
        recommendedFor: 'Personas que entrenan fuerza 3–5 veces por semana',
      },
      low_carb: {
        name: 'Bajo en Carbohidratos Inteligente',
        tagline: 'Estabiliza la glucosa con carbohidratos complejos medidos y grasas sanas.',
        recommendedFor: 'Quienes sienten pesadez tras comidas altas en azúcar o harinas',
      },
      maintenance: {
        name: 'Mantenimiento y Vitalidad',
        tagline: 'Mantén tu peso ideal con energía diaria y digestión óptima.',
        recommendedFor: 'Usuarios que ya alcanzaron su peso objetivo',
      },
      lean_bulk: {
        name: 'Superávit Limpio y Masa Muscular',
        tagline: 'Aumenta peso y fuerza muscular de manera controlada sin exceso de grasa.',
        recommendedFor: 'Personas delgadas enfocadas en ganar músculo progresivamente',
      },
    },
    workoutPrograms: {
      'wp-jogging': {
        title: 'Trote Zona 2 Quema Grasa',
        level: 'Principiante–Intermedio',
        goalFocus: 'Resistencia cardiovascular y oxidación estable de grasa',
        scheduleHint: 'Mar, Jue, Sáb · 06:15',
        steps: [
          '5 min de caminata rápida para calentar tobillos y rodillas.',
          '25 min de trote suave (ritmo conversacional).',
          '5 min de caminata de enfriamiento y estiramiento de gemelos.',
        ],
      },
      'wp-walking': {
        title: 'Caminata Rápida 8.000 Pasos',
        level: 'Todos los Niveles',
        goalFocus: 'Aumentar el NEAT diario sin impacto articular',
        scheduleHint: 'Diario · Tarde 17:00',
        steps: [
          'Mantén la postura erguida con braceo activo.',
          'Sostén un ritmo de 5–5,5 km/h durante 35 minutos.',
          'Finaliza con 5 min de caminata suave e hidratación.',
        ],
      },
      'wp-cycling': {
        title: 'Ciclismo de Intervalos Cardio',
        level: 'Intermedio',
        goalFocus: 'Potencia en piernas y capacidad VO2 max',
        scheduleHint: 'Mié y Dom · 07:00',
        steps: [
          '8 min de pedaleo suave de calentamiento.',
          '6 rondas: 2 min ritmo rápido + 2 min recuperación.',
          '8 min de pedaleo suave para enfriar.',
        ],
      },
      'wp-strength': {
        title: 'Fuerza Base Cuerpo Completo',
        level: 'Principiante–Avanzado',
        goalFocus: 'Conservar y desarrollar masa muscular durante la dieta',
        scheduleHint: 'Lun, Mié, Vie · 18:00',
        steps: [
          'Sentadilla Goblet / Barra: 3 series × 10 repeticiones.',
          'Press de banca / Flexiones: 3 series × 10 repeticiones.',
          'Jalón al pecho / Remo con mancuerna: 3 × 12 + Plancha 3 × 45s.',
        ],
      },
      'wp-hiit': {
        title: 'HIIT Metabólico 20 Minutos',
        level: 'Intermedio–Avanzado',
        goalFocus: 'Alta quema calórica para agendas ocupadas',
        scheduleHint: 'Viernes Mañana · 06:30',
        steps: [
          '3 min de movilidad dinámica completa.',
          '4 circuitos: Jumping Jacks, Mountain Climbers, Squat Jumps, Burpees suaves (35s trabajo / 25s descanso).',
          '3 min de respiración profunda y estiramientos.',
        ],
      },
      'wp-swimming': {
        title: 'Natación Libre Recuperación Activa',
        level: 'Todos los Niveles',
        goalFocus: 'Acondicionamiento total sin impacto articular',
        scheduleHint: 'Sábado Tarde · 16:00',
        steps: [
          '200 m estilo libre suave de calentamiento.',
          '6 × 100 m a ritmo constante con 30s de pausa.',
          '100 m estilo braza lento para enfriar.',
        ],
      },
    },
  },

  ja: {
    meta: { title: 'Avera — AI栄養・ダイエット・フィットネススタジオ' },
    nav: {
      overview: '概要',
      scanner: 'スキャン・記録',
      workouts: 'ワークアウト',
      diet: '食事・レシピ',
      reminders: 'リマインダー',
      analytics: '体重・分析',
      studioLabel: '栄養スタジオ',
      openMenuAria: 'ナビゲーションを開く',
    },
    header: {
      targetPrefix: '目標',
      kcalPerDay: 'kcal/日',
      scanFood: '食事をスキャン',
      languageLabel: '言語',
      login: 'ログイン',
      register: '新規登録',
      account: 'アカウント',
    },
    sidebar: {
      cloudActive: 'クラウド同期中',
      cloudPendingVerification: 'メール認証待ち',
      localActive: 'ローカル保存中',
      loginOrRegister: 'ログイン / 新規登録',
      manageAccount: 'プロフィール・設定',
      signOut: 'ログアウト',
    },
    common: {
      kcal: 'kcal',
      kcalPerDay: 'kcal / 日',
      kg: 'kg',
      min: '分',
      minutes: '分',
      close: '閉じる',
      save: '保存',
      delete: '削除',
      date: '日付',
      notesOptional: 'メモ（任意）',
      actions: '操作',
      protein: 'タンパク質',
      carbs: '炭水化物',
      fat: '脂質',
      fiber: '食物繊維',
      pShort: 'P',
      cShort: 'C',
      fShort: 'F',
      today: '今日',
    },
    horizons: { day: '今日', week: '7日間', month: '30日間', year: '1年間' },
    horizonShort: { day: '1日', week: '1週', month: '1月', year: '1年' },
    horizonAnalytics: { day: '今日', week: '1週間', month: '1ヶ月', year: '1年間' },
    mealTypes: { breakfast: '朝食', lunch: '昼食', dinner: '夕食', snack: '間食' },
    workoutTypes: {
      jogging: 'ジョギング',
      walking: 'ウォーキング',
      cycling: 'サイクリング',
      strength: '筋トレ',
      hiit: 'HIIT',
      swimming: '水泳',
      yoga: 'ヨガ',
    },
    intensities: { low: '軽度', moderate: '中程度', high: '高強度' },
    reminderCategories: {
      meal: '食事の時間',
      workout: '運動予定',
      hydration: '水分補給',
      weighin: '体重測定',
    },
    genders: { male: '男性', female: '女性' },
    activities: {
      sedentary: '座り仕事中心（運動少なめ）',
      light: '軽い運動（週1〜2回）',
      moderate: '適度な運動（週3〜4回）',
      active: '活発（週5〜6回）',
      athlete: '非常に活発 / アスリート',
    },
    overview: {
      title: '栄養管理と毎日の進捗',
      targetWeightLabel: '目標体重',
      currentWeightLabel: '現在',
      remainingToGoal: '目標まであと {kg} kg',
      gainToGoal: '目標まで +{kg} kg',
      goalReached: '目標体重を達成しました',
      horizonAria: 'AI分析期間',
      avgCalIn: '平均摂取カロリー',
      adherence: '達成率',
      calBurned: '運動消費カロリー',
      sessions: '回',
      weightChange: '体重変化',
      hydrationToday: '本日の水分摂取',
      reduceWaterAria: '水を250ml減らす',
      calorieBudgetTitle: '本日のカロリー収支',
      configureDiet: 'ダイエット目標設定',
      macroBalanceTitle: '本日のPFCバランス',
      itemsLogged: '件記録',
      calorieTrendTitle: 'カロリー推移',
      weightChartTitle: '体重推移グラフ',
      logWeight: '体重を記録',
      aiCoachTitle: 'AIコントロールコーチ',
      aiCoachSubtitle: '選択した期間のカロリー収支、PFC、運動量、体重推移をAIが自動で評価します。',
      analyzing: '分析中...',
      analyzeBtn: 'AI分析を実行',
      statusOnTrack: '状態：順調です',
      statusAdjustIntake: '状態：摂取量を調整',
      statusBoostActivity: '状態：活動量を増やす',
      evaluationLabel: '評価期間',
      aiReminderRec: 'AIおすすめリマインダー',
      reminderAdded: 'リマインダー追加済み',
      addToSchedule: 'スケジュールに追加',
      aiCoachPromptHint: '期間（今日・7日間・30日間・1年間）を選んで分析ボタンを押すと、具体的な栄養アドバイスが表示されます。',
      todayMealsTitle: '本日の食事',
      addOrScan: '+ 追加 / スキャン',
      noMealsToday: '本日の食事記録はまだありません。',
      todayWorkoutsTitle: '本日の運動・アクティビティ',
      logWorkout: '+ 運動を記録',
      noWorkoutsToday: '本日の運動記録はまだありません。',
      chooseWorkoutPrompt: 'ジョギング、サイクリング、筋トレプログラムを選ぶ',
      intensityPrefix: '強度',
    },
    charts: {
      excess: '超過',
      remaining: '残り目標',
      intake: '摂取',
      kcalIn: 'kcal摂取',
      workout: '運動',
      kcalBurn: 'kcal消費',
      target: '目標',
      kcalDay: 'kcal / 日',
      noCalorieData: 'この期間のカロリー記録はありません。',
      daySubtitle: '本日の食事時間帯別カロリー',
      weekSubtitle: '過去7日間の摂取 vs 消費カロリー',
      monthSubtitle: '5日ごとの平均カロリー（30日間）',
      yearSubtitle: '月別1日平均カロリー（12ヶ月）',
      targetLine: '目標ライン',
      burnLabel: '消費',
      noWeightData: '体重記録がありません。最初の体重を記録するとグラフが表示されます。',
      weightNoteDefault: '体重記録',
      calorieChartAria: 'カロリーバランスグラフ',
      weightChartAria: '体重推移グラフ',
    },
    scanner: {
      title: 'AI栄養スキャナー＆食事記録',
      subtitle: '料理の写真をアップロードするか説明を入力して、カロリー・タンパク質・脂質・炭水化物・食物繊維を瞬時に計算します。',
      scanCardTitle: 'AI食事スキャン',
      scanCardTag: '写真またはテキスト',
      uploadAria: '食事写真をアップロード',
      previewAlt: 'スキャン対象の食事プレビュー',
      uploadPrompt: '食事写真をアップロード / 撮影',
      uploadHint: 'JPG、PNG、またはカメラ撮影',
      descLabel: '料理の説明・量のメモ',
      descPlaceholder: '例：玄米150g、グリルチキン胸肉、蒸しブロッコリー',
      sampleHint: 'サンプル写真で試す:',
      mealTimeLabel: '食事区分:',
      scanning: '栄養を解析中...',
      analyzeFoodBtn: 'AIで栄養を解析',
      scanEmptyError: '写真をアップロードするか、サンプル写真を選択、または料理名を入力してください。',
      aiResultKicker: 'AIスキャン結果 · 栄養スコア',
      portionLabel: '分量:',
      saveToJournal: '記録に保存',
      detectedLabel: '検出された食材:',
      dietitianTipLabel: 'AI管理栄養士のアドバイス:',
      manualTitle: '手動で食事を記録',
      foodNameLabel: '料理名',
      foodNamePlaceholder: '例：鶏むね肉と玄米ボウル',
      portionInputLabel: '分量',
      caloriesLabel: 'カロリー (kcal)',
      saveManualBtn: '食事を記録する',
      journalTitle: '食事記録一覧',
      totalLabel: '合計:',
      emptyJournal: '{date} の記録はまだありません。上のAIスキャナーまたは手動フォームから追加してください。',
      colFood: '料理',
      colTime: '区分',
      colCalories: 'カロリー',
      sourceScan: 'AIスキャン',
      sourceRecipe: 'レシピ',
      sourceManual: '手動入力',
      deleteMealAria: '削除',
    },
    workouts: {
      bannerTag: '体系的トレーニングプログラム',
      bannerTitle: 'ジョギング・ウォーキング・自転車・筋トレ',
      bannerSubtitle: '毎日のプログラムを選ぶかセッションを記録しましょう。消費カロリーは現在の体重から自動計算されます',
      bannerImgAlt: '公園のコースを走るランナー',
      logCardTitle: '運動セッションを記録',
      estimatePrefix: '推定消費',
      typeLabel: '運動の種類',
      titleLabel: 'セッション名',
      durationLabel: '時間（分）',
      intensityLabel: '強度',
      notesPlaceholder: '例：5kmラン、ダンベル20kg',
      saveWorkoutBtn: '運動を記録する',
      titleRequiredError: 'セッション名を入力してください。',
      durationError: '運動時間は1〜600分の間で入力してください。',
      programsTitle: 'おすすめトレーニングメニュー',
      filterAll: 'すべて',
      loadToFormBtn: '記録フォームに読み込む',
      historyTitle: '最近の運動履歴',
      totalSessions: '合計セッション',
      colDate: '日付',
      colWorkout: '内容',
      colDuration: '時間',
      colBurned: '消費カロリー',
      deleteWorkoutAria: '削除',
    },
    diet: {
      title: 'ダイエットプログラム・目標別メニュー＆ヘルシーレシピ',
      subtitle: '目標体重と活動レベルを設定し、AIにぴったりの1日の献立と健康レシピを提案してもらいましょう。',
      calibratorTitle: '目標体重カリブレーター',
      currentWeightLabel: '現在の体重 (kg)',
      targetWeightLabel: '目標体重 (kg)',
      heightLabel: '身長 (cm)',
      ageLabel: '年齢',
      genderLabel: '性別',
      activityLabel: '日常の活動レベル',
      tdeeLabel: '1日消費カロリー (TDEE)',
      programCalTarget: '目標摂取カロリー',
      macroEstimate: '目標PFCバランス',
      etaLabel: '目標達成の目安',
      atTarget: '目標達成済み',
      weeksSuffix: '週間',
      perWeek: 'kg/週',
      updatedBtn: '目標を更新しました',
      saveTargetBtn: '目標を保存して適用',
      selectProgramTitle: 'ダイエットプランを選択',
      suitableFor: 'おすすめ:',
      selected: '選択中',
      choose: '選択',
      aiMenuTitle: '目標体重に合わせたAI日別メニュー提案',
      aiMenuSubtitle: '朝食・昼食・夕食・間食と新規ヘルシーレシピ1品を目標値に合わせて作成:',
      preferencesPlaceholder: '好み・除外食材（例：魚介なし、節約メニュー）',
      preferencesAria: 'AIメニューの食事の好み',
      generatingMenu: '献立を作成中...',
      generateMenuBtn: 'AIメニューを作成',
      menuStrategy: '献立の方針',
      logThisMenu: '+ この食事を記録',
      aiRecipeTag: 'AIおすすめダイエットレシピ',
      saveToBook: 'レシピブックに保存',
      ingredientsLabel: '材料:',
      stepsLabel: '作り方:',
      recipeBookTitle: 'ヘルシーダイエットレシピ集',
      recipesAvailable: '件のレシピ',
      viewRecipeBtn: 'レシピを見る',
      loggedBtn: '記録済み',
      logMealBtn: '食事を記録',
      recipeStepsHeading: '調理手順',
      logTodayBtn: '今日の記録に追加',
    },
    reminders: {
      title: '食事・運動・水分補給 AIリマインダー',
      subtitle: '毎日のリマインダーを設定し、生活リズムに合った最適なタイミングをAIに提案してもらいましょう。',
      addTitle: '新しいリマインダーを追加',
      titleLabel: 'タイトル',
      titlePlaceholder: '例：夕方ジョギング30分',
      categoryLabel: 'カテゴリ',
      timeLabel: '時刻',
      noteLabel: 'メモ（任意）',
      notePlaceholder: '例：走る前に500mlの水を用意する',
      saveBtn: 'リマインダーを保存',
      titleError: 'タイトルを入力してください。',
      defaultNote: '毎日の習慣化をサポートするリマインダー。',
      aiAssistantTitle: 'AIスマートリマインダー提案',
      aiAssistantSubtitle: 'あなたの目標と予定に合わせて最適な食事・運動・水分リマインダーを作成します。',
      focusPlaceholder: '課題：例 昼食を忘れがち、夜勤シフトがある',
      focusAria: 'AIリマインダーの要望メモ',
      generating: '作成中...',
      suggestBtn: 'AIスケジュール提案',
      useBtn: '+ 追加',
      listTitle: '毎日のリマインダー一覧',
      activeCountPrefix: '件有効 / 全',
      activeCountMid: '件',
      active: '有効',
      inactive: '停止中',
      toggleAria: 'リマインダー切り替え',
      deleteAria: 'リマインダー削除',
    },
    analytics: {
      title: '体重推移グラフ＆期間別アナリティクス',
      subtitle: '日・週・月・年の単位で体重変化と栄養目標の達成度を確認できます。',
      horizonAria: '分析期間',
      logWeightTitle: '新しい体重を記録',
      weighDateLabel: '測定日',
      weightKgLabel: '体重 (kg)',
      notePlaceholder: '例：朝の空腹時に測定',
      saveWeightBtn: '体重を保存',
      startWeight: '開始時体重',
      currentWeight: '現在の体重',
      targetWeight: '目標体重',
      weightTrendTitle: '体重トレンド',
      periodChange: '期間内変化:',
      summaryTitle: 'カロリー・運動サマリー',
      targetAdherence: '目標達成率:',
      totalProtein: '期間合計タンパク質',
      totalCarbs: '期間合計炭水化物',
      totalFat: '期間合計脂質',
      totalWorkoutDuration: '合計運動時間',
      historyTitle: '体重記録履歴',
      colDate: '日付',
      colWeight: '体重',
      colNote: 'メモ',
    },
    auth: {
      modalTitleLogin: 'Avera にログイン',
      modalTitleRegister: '新規アカウント登録',
      modalTitleReset: 'パスワード再設定',
      modalTitleAccount: 'プロフィール＆アカウント設定',
      tabLogin: 'ログイン',
      tabRegister: '新規登録',
      tabReset: 'パスワード再設定',
      emailLabel: 'メールアドレス',
      emailPlaceholder: 'name@example.com',
      passwordLabel: 'パスワード',
      passwordPlaceholder: '6文字以上',
      confirmPasswordLabel: 'パスワード（確認）',
      fullNameLabel: 'お名前',
      fullNamePlaceholder: '例：佐藤 健太',
      languageSelectLabel: '表示言語',
      bodyProfileHeading: '初期プロフィール＆ダイエット目標',
      liveTargetPreview: '推定1日目標カロリー',
      loginSubmitBtn: 'ログイン',
      registerSubmitBtn: 'アカウントを作成して開始',
      resetSubmitBtn: '再設定メールを送信',
      googleBtn: 'Googleで続行',
      orDivider: 'またはメールで',
      forgotPasswordLink: 'パスワードをお忘れですか？',
      backToLoginLink: 'ログインに戻る',
      resetSentSuccess: 'パスワード再設定用メールを送信しました。受信トレイをご確認ください。',
      registerSuccessCloud: '登録が完了しました！アカウントと目標プランが有効になりました。',
      registerSuccessVerify: 'アカウントを作成しました！確認メールを送信しましたので、認証してクラウド同期を有効にしてください。',
      registerSuccessLocalFallback: 'プロフィールと目標をローカルに登録しました。クラウドのメールログインを使うには、FirebaseコンソールでEmail/Passwordを有効にするかGoogleでログインしてください。',
      verifyEmailTitle: 'クラウド同期にはメール認証が必要です',
      verifyEmailBody: 'データはこの端末に安全に保存されています。メール内のリンクをクリック後、下のボタンで状態を確認してください。',
      resendVerificationBtn: '確認メールを再送',
      verificationSentNotice: '確認メールを再送しました。',
      checkVerificationBtn: '認証を完了しました',
      verifiedSuccessNotice: 'メール認証が完了しました！クラウド同期が有効です。',
      accountStatusCloud: 'クラウド連携中（認証済み）',
      accountStatusUnverified: 'クラウド登録済み（メール認証待ち）',
      accountStatusLocal: 'ローカルプロフィール（未ログイン）',
      editProfileHeading: 'プロフィール情報と言語',
      saveProfileBtn: '変更を保存',
      profileSavedNotice: 'プロフィールと言語設定を更新しました。',
      signOutBtn: 'ログアウト',
      continueGuestBtn: 'ログインせずに続ける（ローカルモード）',
      showPasswordAria: 'パスワードを表示',
      hidePasswordAria: 'パスワードを隠す',
      passwordStrengthLabel: '強度:',
      strengthWeak: '弱い',
      strengthMedium: '普通',
      strengthStrong: '強い',
      authSetupHint: '注：Googleログインはすぐに利用できます。メール/パスワード登録にはFirebaseコンソールでの有効化が必要です。',
    },
    weekdaysShort: ['日', '月', '火', '水', '木', '金', '土'],
    monthsShort: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    dietPrograms: {
      balanced_cut: {
        name: 'バランス減量',
        tagline: 'エネルギーを落とさず週0.4〜0.5kgの安定した減量を目指します。',
        recommendedFor: '無理なく継続的に体重を落としたい初心者〜中級者',
      },
      high_protein: {
        name: '高タンパク＆ボディメイク',
        tagline: '脂肪を落としながら筋肉量をしっかり維持します。',
        recommendedFor: '週3〜5回の筋トレを行う方',
      },
      low_carb: {
        name: 'スマート低糖質',
        tagline: '複合糖質と良質な脂質で血糖値を安定させます。',
        recommendedFor: '糖質の多い食事の後に眠くなりやすい方',
      },
      maintenance: {
        name: '維持＆コンディション',
        tagline: '理想体重を保ち、日々のパフォーマンスと腸内環境を整えます。',
        recommendedFor: 'すでに目標体重に到達した方',
      },
      lean_bulk: {
        name: 'クリーン増量＆筋肥大',
        tagline: '余分な脂肪を抑えつつ計画的に体重と筋力を増やします。',
        recommendedFor: '筋肉量を段階的に増やしたい細身の方',
      },
    },
    workoutPrograms: {
      'wp-jogging': {
        title: 'ゾーン2脂肪燃焼ジョギング',
        level: '初級〜中級',
        goalFocus: '心肺持久力と安定した脂肪燃焼',
        scheduleHint: '火・木・土 · 06:15',
        steps: [
          '足首と膝のウォームアップに5分間の早歩き。',
          '会話ができるペースで25分間リラックスしてジョギング。',
          '5分間のクールダウン歩行とふくらはぎストレッチ。',
        ],
      },
      'wp-walking': {
        title: '8,000歩早歩きウォーキング',
        level: '全レベル',
        goalFocus: '関節に負担をかけずに日常の消費カロリーを向上',
        scheduleHint: '毎日 · 夕方 17:00',
        steps: [
          '背筋を伸ばし腕をしっかり振って歩く。',
          '時速5〜5.5kmのペースを35分間維持。',
          '最後の5分間はゆっくり歩き、水分補給を行う。',
        ],
      },
      'wp-cycling': {
        title: 'インターバル・サイクリング',
        level: '中級',
        goalFocus: '脚力強化とVO2 max向上',
        scheduleHint: '水・日 · 07:00',
        steps: [
          '筋肉を温めるための8分間軽いペダリング。',
          '6セット：2分間ハイペース＋2分間リカバリー。',
          '8分間のクールダウン走行。',
        ],
      },
      'wp-strength': {
        title: '基礎全身ウエイトトレーニング',
        level: '初級〜上級',
        goalFocus: '減量中の筋肉維持と基礎代謝アップ',
        scheduleHint: '月・水・金 · 18:00',
        steps: [
          'ゴブレットスクワット / バーベルスクワット 3セット×10回。',
          'ダンベルベンチプレス / 腕立て伏せ 3セット×10回。',
          'ラットプルダウン / ローイング 3セット×12回＋プランク 3×45秒。',
        ],
      },
      'wp-hiit': {
        title: '20分代謝アップHIIT',
        level: '中級〜上級',
        goalFocus: '忙しい日でも短時間で高効率なカロリー消費',
        scheduleHint: '金曜朝 · 06:30',
        steps: [
          '3分間の全身ダイナミックストレッチ。',
          '4周：ジャンピングジャック、マウンテンクライマー、スクワットジャンプ、ライトバーピー（35秒運動/25秒休憩）。',
          '3分間の深呼吸とクールダウンストレッチ。',
        ],
      },
      'wp-swimming': {
        title: 'アクティブレスト自由形スイム',
        level: '全レベル',
        goalFocus: '関節への衝撃ゼロの全身コンディショニング',
        scheduleHint: '土曜夕方 · 16:00',
        steps: [
          'リラックスした自由形で200mウォームアップ。',
          '100m×6本を一定ペースで（各30秒休憩）。',
          'ゆっくりした平泳ぎ100mでクールダウン。',
        ],
      },
    },
  },
};

export function getTranslations(lang: LanguageCode): TranslationBundle {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.id;
}

export function getLanguageOption(lang: LanguageCode): LanguageOption {
  return LANGUAGE_OPTIONS.find((l) => l.code === lang) ?? LANGUAGE_OPTIONS[0];
}
