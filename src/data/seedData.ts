import type {
  DietProgramInfo,
  MealLog,
  RecipeItem,
  ReminderItem,
  UserProfile,
  WeightLog,
  WorkoutLog,
  WorkoutProgramInfo,
} from '../types/nutrition';
import { calculateDietPlan, getLocalDateStr, shiftDateStr } from '../utils/nutritionMath';

export const GENERATED_ASSETS = {
  salmonBowl: '/src/assets/images/meal_grilled_salmon_quinoa_1796958075694.jpg',
  chickenTempehBowl: '/src/assets/images/meal_chicken_tempeh_bowl_1796958075406.jpg',
  oatBerryBowl: '/src/assets/images/meal_oat_berry_bowl_1796958076630.jpg',
  morningJogBanner: '/src/assets/images/workout_morning_jog_1796958079307.jpg',
};

export const DIET_PROGRAMS: DietProgramInfo[] = [
  {
    id: 'balanced_cut',
    name: 'Defisit Seimbang',
    tagline: 'Penurunan berat badan stabil 0,4–0,5 kg/minggu tanpa kehilangan energi.',
    calorieOffset: -450,
    macroSplit: { proteinPct: 30, carbsPct: 40, fatPct: 30 },
    recommendedFor: 'Pemula hingga menengah yang ingin turun berat badan berkelanjutan',
    guidelines: [
      'Pertahankan defisit 400–500 kkal di bawah TDEE.',
      'Konsumsi 25–35 g serat harian dari sayur, buah, dan biji-bijian.',
      'Prioritaskan protein di setiap sesi makan utama untuk menjaga rasa kenyang.',
    ],
  },
  {
    id: 'high_protein',
    name: 'Tinggi Protein & Definisi Otot',
    tagline: 'Menjaga massa otot tetap padat selama fase penurunan lemak.',
    calorieOffset: -400,
    macroSplit: { proteinPct: 38, carbsPct: 35, fatPct: 27 },
    recommendedFor: 'Pengguna yang rutin latihan beban 3–5 kali per minggu',
    guidelines: [
      'Target protein ~1,8–2,2 g per kg berat badan.',
      'Kombinasikan latihan kekuatan 3x/minggu dengan jalan kaki harian.',
      'Distribusikan protein merata 30–40 g per waktu makan.',
    ],
  },
  {
    id: 'low_carb',
    name: 'Rendah Karbohidrat Cerdas',
    tagline: 'Menstabilkan gula darah dengan karbohidrat kompleks terukur & lemak sehat.',
    calorieOffset: -450,
    macroSplit: { proteinPct: 35, carbsPct: 20, fatPct: 45 },
    recommendedFor: 'Pengguna yang mudah mengantuk setelah makan tinggi gula/pati',
    guidelines: [
      'Ganti nasi putih berlebih dengan sayuran hijau, alpukat, kacang, dan ikan.',
      'Batasi minuman manis dan camilan tepung olahan.',
      'Jaga hidrasi minimal 2,5 liter air per hari.',
    ],
  },
  {
    id: 'maintenance',
    name: 'Pemeliharaan & Vitalitas',
    tagline: 'Menjaga berat badan ideal dengan performa harian dan pencernaan optimal.',
    calorieOffset: 0,
    macroSplit: { proteinPct: 28, carbsPct: 44, fatPct: 28 },
    recommendedFor: 'Pengguna yang sudah mencapai target berat badan',
    guidelines: [
      'Asupan kalori seimbang dengan total pengeluaran energi harian.',
      'Pola makan fleksibel 80% makanan utuh dan 20% favorit pribadi.',
      'Evaluasi berat badan mingguan agar tetap dalam rentang ±1 kg.',
    ],
  },
  {
    id: 'lean_bulk',
    name: 'Surplus Bersih & Massa Otot',
    tagline: 'Menaikkan berat badan dan kekuatan otot secara terkontrol tanpa lemak berlebih.',
    calorieOffset: 250,
    macroSplit: { proteinPct: 30, carbsPct: 46, fatPct: 24 },
    recommendedFor: 'Pengguna kurus atau fokus membangun massa otot progresif',
    guidelines: [
      'Surplus ringan +250 kkal/hari untuk kenaikan 0,2–0,3 kg/minggu.',
      'Latihan angkat beban progresif 4x/minggu.',
      'Tambah karbohidrat kompleks sebelum dan sesudah latihan.',
    ],
  },
];

export const WORKOUT_PROGRAMS: WorkoutProgramInfo[] = [
  {
    id: 'wp-jogging',
    type: 'jogging',
    title: 'Jogging Zona 2 Pembakar Lemak',
    level: 'Pemula–Menengah',
    durationMin: 35,
    intensity: 'moderate',
    goalFocus: 'Daya tahan jantung & pembakaran lemak stabil',
    scheduleHint: 'Selasa, Kamis, Sabtu · 06:15',
    steps: [
      '5 menit jalan cepat untuk pemanasan sendi pergelangan kaki & lutut.',
      '25 menit jogging ritme santai (masih bisa berbicara kalimat pendek).',
      '5 menit jalan pendinginan dan peregangan betis.',
    ],
  },
  {
    id: 'wp-walking',
    type: 'walking',
    title: 'Jalan Kaki Cepat 8.000 Langkah',
    level: 'Semua Level',
    durationMin: 45,
    intensity: 'low',
    goalFocus: 'Meningkatkan NEAT harian tanpa kelelahan sendi',
    scheduleHint: 'Setiap Hari · Sore 17:00',
    steps: [
      'Jaga postur tegak dengan ayunan lengan aktif.',
      'Pertahankan kecepatan 5–5,5 km/jam selama 35 menit inti.',
      'Akhiri dengan 5 menit jalan lambat & hidrasi.',
    ],
  },
  {
    id: 'wp-cycling',
    type: 'cycling',
    title: 'Bersepeda Interval Kardio',
    level: 'Menengah',
    durationMin: 40,
    intensity: 'high',
    goalFocus: 'Kekuatan tungkai & kapasitas VO2 max',
    scheduleHint: 'Rabu & Minggu · 07:00',
    steps: [
      '8 menit kayuhan ringan untuk menaikkan suhu otot.',
      '6 putaran: 2 menit kayuhan cepat + 2 menit kayuhan pemulihan.',
      '8 menit kayuhan ringan pendinginan.',
    ],
  },
  {
    id: 'wp-strength',
    type: 'strength',
    title: 'Angkat Beban Full-Body Dasar',
    level: 'Pemula–Mahir',
    durationMin: 50,
    intensity: 'moderate',
    goalFocus: 'Menjaga & membentuk massa otot saat program diet',
    scheduleHint: 'Senin, Rabu, Jumat · 18:00',
    steps: [
      'Goblet Squat / Barbell Squat 3 set × 10 repetisi.',
      'Dumbbell Bench Press / Push-up 3 set × 10 repetisi.',
      'Lat Pulldown / Dumbbell Row 3 set × 12 repetisi + Plank 3 × 45 detik.',
    ],
  },
  {
    id: 'wp-hiit',
    type: 'hiit',
    title: 'HIIT Metabolik 20 Menit',
    level: 'Menengah–Mahir',
    durationMin: 20,
    intensity: 'high',
    goalFocus: 'Efisiensi pembakaran kalori saat jadwal padat',
    scheduleHint: 'Jumat Pagi · 06:30',
    steps: [
      '3 menit mobilitas dinamis seluruh tubuh.',
      '4 sirkuit: Jumping Jack, Mountain Climber, Squat Jump, Burpee ringan (35 dtk kerja / 25 dtk istirahat).',
      '3 menit pernapasan dalam & peregangan.',
    ],
  },
  {
    id: 'wp-swimming',
    type: 'swimming',
    title: 'Renang Gaya Bebas Pemulihan Aktif',
    level: 'Semua Level',
    durationMin: 40,
    intensity: 'moderate',
    goalFocus: 'Latihan seluruh tubuh bebas benturan sendi',
    scheduleHint: 'Sabtu Sore · 16:00',
    steps: [
      '200 meter pemanasan gaya bebas santai.',
      '6 × 100 meter tempo stabil dengan jeda 30 detik.',
      '100 meter gaya dada pelan untuk pendinginan.',
    ],
  },
];

export const HEALTHY_RECIPES: RecipeItem[] = [
  {
    id: 'rec-salmon-quinoa',
    title: 'Salmon Panggang Quinoa & Edamame',
    mealType: 'lunch',
    prepMinutes: 20,
    calories: 510,
    proteinG: 39,
    carbsG: 41,
    fatG: 20,
    fiberG: 9,
    summary: 'Tinggi omega-3 dan serat kompleks untuk menjaga fokus siang tanpa kantuk.',
    ingredients: [
      '150 g fillet salmon segar',
      '100 g quinoa matang (tri-color)',
      '60 g edamame kupas kukus',
      '1/2 buah alpukat iris tipis',
      '6 buah tomat ceri & perasan lemon',
    ],
    steps: [
      'Bumbui salmon dengan sedikit garam laut, lada hitam, dan daun dill, lalu panggang 4 menit tiap sisi.',
      'Susun quinoa hangat, edamame, tomat ceri, dan irisan alpukat di dalam mangkuk.',
      'Letakkan salmon di atasnya dan beri perasan lemon segar.',
    ],
    imageUrl: GENERATED_ASSETS.salmonBowl,
    dietFit: ['balanced_cut', 'high_protein', 'maintenance'],
  },
  {
    id: 'rec-chicken-tempeh',
    title: 'Bowl Dada Ayam Herbal & Tempe Panggang',
    mealType: 'dinner',
    prepMinutes: 22,
    calories: 465,
    proteinG: 46,
    carbsG: 30,
    fatG: 17,
    fiberG: 7,
    summary: 'Perpaduan protein hewani dan nabati khas Nusantara yang sangat mengenyangkan.',
    ingredients: [
      '150 g dada ayam tanpa kulit',
      '75 g tempe potong dadu',
      '1 butir telur rebus setengah matang',
      '80 g bayam muda & pita timun segar',
      '1 sdm saus wijen panggang ringan',
    ],
    steps: [
      'Marinasi dada ayam dengan bawang putih, rosemary, dan sedikit minyak zaitun lalu panggang hingga matang.',
      'Panggang atau air-fry dadu tempe selama 10 menit hingga renyah keemasan.',
      'Tata bayam, timun, tempe, ayam, dan telur rebus lalu siram saus wijen.',
    ],
    imageUrl: GENERATED_ASSETS.chickenTempehBowl,
    dietFit: ['balanced_cut', 'high_protein', 'low_carb'],
  },
  {
    id: 'rec-oat-berry',
    title: 'Oatmeal Protein Blueberry & Chia',
    mealType: 'breakfast',
    prepMinutes: 10,
    calories: 375,
    proteinG: 23,
    carbsG: 49,
    fatG: 10,
    fiberG: 10,
    summary: 'Sarapan tinggi serat larut untuk energi pagi stabil dan kontrol nafsu makan.',
    ingredients: [
      '50 g rolled oats utuh',
      '200 ml susu kedelai/rendah lemak hangat',
      '15 g chia seed & 10 g kacang almond panggang',
      '60 g blueberry segar & 1/2 pisang iris',
    ],
    steps: [
      'Masak rolled oats bersama susu selama 4 menit hingga bertekstur lembut.',
      'Tuang ke mangkuk dan taburkan chia seed selagi hangat.',
      'Hias dengan blueberry, irisan pisang, dan almond panggang.',
    ],
    imageUrl: GENERATED_ASSETS.oatBerryBowl,
    dietFit: ['balanced_cut', 'maintenance', 'lean_bulk'],
  },
  {
    id: 'rec-pepes-ikan',
    title: 'Pepes Ikan Kembung Kemangi & Nasi Merah',
    mealType: 'lunch',
    prepMinutes: 25,
    calories: 430,
    proteinG: 34,
    carbsG: 44,
    fatG: 11,
    fiberG: 6,
    summary: 'Menu lokal rendah minyak yang kaya protein laut dan rempah aromatik.',
    ingredients: [
      '1 ekor (160 g) ikan kembung bersihkan',
      '120 g nasi merah hangat',
      '1 genggam daun kemangi, tomat, dan bumbu kuning',
      'Lalapan timun & kacang panjang kukus',
    ],
    steps: [
      'Lumuri ikan dengan bumbu halus kunyit-bawang dan daun kemangi.',
      'Bungkus daun pisang lalu kukus 20 menit hingga matang harum.',
      'Sajikan bersama nasi merah dan lalapan segar.',
    ],
    dietFit: ['balanced_cut', 'maintenance'],
  },
  {
    id: 'rec-gado-protein',
    title: 'Gado-Gado Rendah Kalori Saus Kacang Panggang',
    mealType: 'dinner',
    prepMinutes: 15,
    calories: 390,
    proteinG: 26,
    carbsG: 34,
    fatG: 16,
    fiberG: 9,
    summary: 'Versi ringan gado-gado dengan tahu tempe kukus dan saus kacang tanpa santan.',
    ingredients: [
      '100 g tahu putih & 60 g tempe kukus',
      '1 butir telur rebus',
      '150 g bayam, taoge, buncis, dan kol kukus',
      '2 sdm bumbu kacang sangrai encer dengan air jeruk limau',
    ],
    steps: [
      'Kukus sayuran sebentar agar tetap renyah dan nutrisinya terjaga.',
      'Campur bumbu kacang sangrai dengan air hangat dan perasan jeruk limau.',
      'Tata sayuran, tahu, tempe, dan telur lalu siram saus secukupnya.',
    ],
    dietFit: ['balanced_cut', 'low_carb', 'maintenance'],
  },
  {
    id: 'rec-yogurt-camilan',
    title: 'Greek Yogurt Parfait & Biji Labu',
    mealType: 'snack',
    prepMinutes: 5,
    calories: 215,
    proteinG: 19,
    carbsG: 18,
    fatG: 7,
    fiberG: 4,
    summary: 'Camilan sore praktis untuk mencegah rasa lapar berlebih menjelang makan malam.',
    ingredients: [
      '150 g Greek yogurt tawar rendah lemak',
      '1 sdt madu murni',
      '1 sdm biji labu & potongan stroberi segar',
    ],
    steps: [
      'Tuang Greek yogurt dingin ke dalam gelas saji.',
      'Tambahkan stroberi potong, biji labu, dan 1 sdt madu.',
    ],
    dietFit: ['balanced_cut', 'high_protein', 'low_carb'],
  },
];

export function createInitialSeedData(todayStr: string = getLocalDateStr()): {
  profile: UserProfile;
  meals: MealLog[];
  workouts: WorkoutLog[];
  weightLogs: WeightLog[];
  reminders: ReminderItem[];
  savedRecipes: RecipeItem[];
} {
  const baseParams = {
    currentWeightKg: 71.8,
    targetWeightKg: 65.0,
    heightCm: 173,
    age: 28,
    gender: 'male' as const,
    activityLevel: 'moderate' as const,
    dietProgramId: 'balanced_cut' as const,
  };
  const plan = calculateDietPlan(baseParams);

  const profile: UserProfile = {
    uid: 'local-demo',
    displayName: 'Rafi Pratama',
    currentWeightKg: 71.8,
    targetWeightKg: 65.0,
    startWeightKg: 78.4,
    heightCm: 173,
    age: 28,
    gender: 'male',
    activityLevel: 'moderate',
    dietProgramId: 'balanced_cut',
    dailyCalorieTarget: plan.dailyCalorieTarget,
    proteinTargetG: plan.proteinTargetG,
    carbsTargetG: plan.carbsTargetG,
    fatTargetG: plan.fatTargetG,
    waterTargetMl: plan.waterTargetMl,
  };

  // Generate realistic 12-month weight history (monthly + recent weekly/daily points)
  const weightLogs: WeightLog[] = [];
  const monthlyOffsets = [330, 300, 270, 240, 210, 180, 150, 120, 90, 60, 30, 21, 14, 7, 3, 0];
  const weightCurve = [78.4, 77.9, 77.3, 76.8, 76.1, 75.5, 74.9, 74.2, 73.6, 73.1, 72.7, 72.5, 72.3, 72.1, 71.9, 71.8];
  monthlyOffsets.forEach((daysAgo, idx) => {
    weightLogs.push({
      id: `wl-seed-${idx}`,
      date: shiftDateStr(todayStr, -daysAgo),
      weightKg: weightCurve[idx],
      note: idx === 0 ? 'Awal program diet' : idx === monthlyOffsets.length - 1 ? 'Timbang pagi rutin' : 'Progres berkala',
    });
  });

  // Today's meals (3 meals already logged so user sees live progress + room for dinner/scan)
  const meals: MealLog[] = [
    {
      id: 'meal-today-1',
      date: todayStr,
      mealType: 'breakfast',
      name: 'Oatmeal Protein Blueberry & Chia',
      portion: '1 mangkuk (320 g)',
      calories: 375,
      proteinG: 23,
      carbsG: 49,
      fatG: 10,
      fiberG: 10,
      source: 'recipe',
    },
    {
      id: 'meal-today-2',
      date: todayStr,
      mealType: 'lunch',
      name: 'Salmon Panggang Quinoa & Edamame',
      portion: '1 porsi (380 g)',
      calories: 510,
      proteinG: 39,
      carbsG: 41,
      fatG: 20,
      fiberG: 9,
      source: 'scan',
    },
    {
      id: 'meal-today-3',
      date: todayStr,
      mealType: 'snack',
      name: 'Greek Yogurt Parfait & Biji Labu',
      portion: '1 gelas (180 g)',
      calories: 215,
      proteinG: 19,
      carbsG: 18,
      fatG: 7,
      fiberG: 4,
      source: 'manual',
    },
  ];

  // Historical meals across last 30 days + monthly snapshots across the year
  const historicalTemplates = [
    { mealType: 'breakfast' as const, name: 'Telur Rebus & Roti Gandum Alpukat', cal: 410, p: 24, c: 38, f: 17, fib: 7 },
    { mealType: 'lunch' as const, name: 'Dada Ayam Bakar & Nasi Merah', cal: 590, p: 46, c: 58, f: 16, fib: 6 },
    { mealType: 'dinner' as const, name: 'Pepes Ikan Kembung & Sayur Bening', cal: 460, p: 36, c: 42, f: 14, fib: 7 },
    { mealType: 'snack' as const, name: 'Apel & Kacang Almond Panggang', cal: 210, p: 7, c: 22, f: 11, fib: 5 },
  ];

  for (let d = 1; d <= 29; d++) {
    const dateStr = shiftDateStr(todayStr, -d);
    const variance = ((d * 37) % 140) - 60;
    historicalTemplates.forEach((tpl, idx) => {
      meals.push({
        id: `meal-h-${d}-${idx}`,
        date: dateStr,
        mealType: tpl.mealType,
        name: tpl.name,
        portion: '1 porsi',
        calories: Math.max(150, tpl.cal + (idx === 1 ? variance : 0)),
        proteinG: tpl.p,
        carbsG: tpl.c,
        fatG: tpl.f,
        fiberG: tpl.fib,
        source: 'seed',
      });
    });
  }

  // Monthly anchor days for 11 prior months so Year (1T) chart has full 12-month data
  for (let m = 1; m <= 11; m++) {
    const anchorDate = shiftDateStr(todayStr, -m * 30);
    const calAdj = m * 25;
    meals.push(
      {
        id: `meal-yr-${m}-1`,
        date: anchorDate,
        mealType: 'breakfast',
        name: 'Sarapan Seimbang',
        portion: '1 porsi',
        calories: 440 + Math.round(calAdj * 0.3),
        proteinG: 24,
        carbsG: 50,
        fatG: 14,
        fiberG: 6,
        source: 'seed',
      },
      {
        id: `meal-yr-${m}-2`,
        date: anchorDate,
        mealType: 'lunch',
        name: 'Makan Siang Rumahan Terukur',
        portion: '1 porsi',
        calories: 690 + Math.round(calAdj * 0.4),
        proteinG: 42,
        carbsG: 72,
        fatG: 22,
        fiberG: 7,
        source: 'seed',
      },
      {
        id: `meal-yr-${m}-3`,
        date: anchorDate,
        mealType: 'dinner',
        name: 'Makan Malam Tinggi Protein',
        portion: '1 porsi',
        calories: 560 + Math.round(calAdj * 0.3),
        proteinG: 38,
        carbsG: 48,
        fatG: 18,
        fiberG: 6,
        source: 'seed',
      },
    );
  }

  const workouts: WorkoutLog[] = [
    {
      id: 'wo-today-1',
      date: todayStr,
      type: 'jogging',
      title: 'Jogging Pagi Zona 2',
      durationMin: 30,
      caloriesBurned: 315,
      intensity: 'moderate',
      notes: 'Ritme stabil 6:20/km di taman kota',
    },
    {
      id: 'wo-1',
      date: shiftDateStr(todayStr, -1),
      type: 'strength',
      title: 'Angkat Beban Tubuh Bagian Atas',
      durationMin: 45,
      caloriesBurned: 280,
      intensity: 'moderate',
      notes: 'Bench press & row progresif',
    },
    {
      id: 'wo-2',
      date: shiftDateStr(todayStr, -2),
      type: 'walking',
      title: 'Jalan Cepat Sore',
      durationMin: 40,
      caloriesBurned: 195,
      intensity: 'low',
      notes: '8.200 langkah harian tercapai',
    },
    {
      id: 'wo-3',
      date: shiftDateStr(todayStr, -4),
      type: 'cycling',
      title: 'Bersepeda Interval',
      durationMin: 40,
      caloriesBurned: 380,
      intensity: 'high',
      notes: '6 set interval tanjakan ringan',
    },
    {
      id: 'wo-4',
      date: shiftDateStr(todayStr, -6),
      type: 'jogging',
      title: 'Jogging Akhir Pekan',
      durationMin: 40,
      caloriesBurned: 410,
      intensity: 'moderate',
      notes: 'Jarak 6,2 km lancar',
    },
  ];

  // Add monthly workout anchors for Year view
  for (let m = 1; m <= 11; m++) {
    workouts.push({
      id: `wo-yr-${m}`,
      date: shiftDateStr(todayStr, -m * 30),
      type: m % 2 === 0 ? 'jogging' : 'cycling',
      title: m % 2 === 0 ? 'Latihan Kardio Rutin' : 'Bersepeda Terjadwal',
      durationMin: 35,
      caloriesBurned: 290 + (12 - m) * 10,
      intensity: 'moderate',
      notes: 'Catatan latihan bulanan',
    });
  }

  const reminders: ReminderItem[] = [
    {
      id: 'rem-1',
      title: 'Timbang Berat Badan Pagi',
      category: 'weighin',
      time: '06:00',
      enabled: true,
      aiNote: 'Timbang setelah ke kamar mandi sebelum sarapan agar tren grafik konsisten.',
    },
    {
      id: 'rem-2',
      title: 'Sarapan Tinggi Protein',
      category: 'meal',
      time: '07:30',
      enabled: true,
      aiNote: 'Minimal 20–25 g protein di pagi hari membantu menekan keinginan ngemil siang.',
    },
    {
      id: 'rem-3',
      title: 'Minum Air 500 ml (Sesi Siang)',
      category: 'hydration',
      time: '11:00',
      enabled: true,
      aiNote: 'Hidrasi cukup mencegah sinyal haus disalahartikan sebagai rasa lapar.',
    },
    {
      id: 'rem-4',
      title: 'Makan Siang Terukur',
      category: 'meal',
      time: '12:30',
      enabled: true,
      aiNote: 'Isi 1/2 piring dengan sayuran berserat dan 1/4 dengan sumber protein bersih.',
    },
    {
      id: 'rem-5',
      title: 'Jadwal Olahraga Sore',
      category: 'workout',
      time: '17:15',
      enabled: true,
      aiNote: 'Jogging 30 menit atau angkat beban 45 menit menjaga defisit tetap sehat.',
    },
    {
      id: 'rem-6',
      title: 'Makan Malam Ringan Sebelum 19:30',
      category: 'meal',
      time: '19:00',
      enabled: true,
      aiNote: 'Memberi jeda 3 jam sebelum tidur meningkatkan kualitas pemulihan dan tidur.',
    },
  ];

  return {
    profile,
    meals,
    workouts,
    weightLogs,
    reminders,
    savedRecipes: HEALTHY_RECIPES.slice(0, 3),
  };
}
