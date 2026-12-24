import { initializeApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import type {
  MealLog,
  RecipeItem,
  ReminderItem,
  UserProfile,
  WeightLog,
  WorkoutLog,
} from './types/nutrition';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testFirestoreConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

testFirestoreConnection();

export async function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function registerWithEmail(params: {
  email: string;
  password: string;
  displayName: string;
}): Promise<{ user: User; verificationEmailSent: boolean }> {
  const credential = await createUserWithEmailAndPassword(auth, params.email.trim(), params.password);
  await updateProfile(credential.user, { displayName: params.displayName.trim().slice(0, 80) });
  let verificationEmailSent = false;
  try {
    await sendEmailVerification(credential.user);
    verificationEmailSent = true;
  } catch {
    verificationEmailSent = false;
  }
  return { user: credential.user, verificationEmailSent };
}

export async function signInWithEmail(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

export async function resetPasswordWithEmail(email: string) {
  return sendPasswordResetEmail(auth, email.trim());
}

export async function resendVerificationEmail(user: User) {
  return sendEmailVerification(user);
}

export async function refreshAuthUser(user: User): Promise<User | null> {
  await reload(user);
  return auth.currentUser;
}

export async function signOutAccount() {
  return signOut(auth);
}

export async function ensureUserProfileDoc(uid: string, profile: UserProfile): Promise<UserProfile> {
  const userRef = doc(db, 'users', uid);
  try {
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      const data = snap.data();
      return {
        ...profile,
        uid,
        displayName: String(data.displayName ?? profile.displayName),
        email: typeof data.email === 'string' ? data.email : profile.email,
        currentWeightKg: Number(data.currentWeightKg ?? profile.currentWeightKg),
        targetWeightKg: Number(data.targetWeightKg ?? profile.targetWeightKg),
        startWeightKg: Number(data.startWeightKg ?? profile.startWeightKg),
        heightCm: Number(data.heightCm ?? profile.heightCm),
        age: Number(data.age ?? profile.age),
        gender: data.gender === 'female' ? 'female' : 'male',
        activityLevel: data.activityLevel ?? profile.activityLevel,
        dietProgramId: data.dietProgramId ?? profile.dietProgramId,
        dailyCalorieTarget: Number(data.dailyCalorieTarget ?? profile.dailyCalorieTarget),
        proteinTargetG: Number(data.proteinTargetG ?? profile.proteinTargetG),
        carbsTargetG: Number(data.carbsTargetG ?? profile.carbsTargetG),
        fatTargetG: Number(data.fatTargetG ?? profile.fatTargetG),
        waterTargetMl: Number(data.waterTargetMl ?? profile.waterTargetMl),
        preferredLanguage: data.preferredLanguage ?? profile.preferredLanguage,
      };
    }

    const payload: Record<string, unknown> = {
      uid,
      displayName: profile.displayName.slice(0, 80),
      currentWeightKg: profile.currentWeightKg,
      targetWeightKg: profile.targetWeightKg,
      startWeightKg: profile.startWeightKg,
      heightCm: profile.heightCm,
      age: Math.round(profile.age),
      gender: profile.gender,
      activityLevel: profile.activityLevel,
      dietProgramId: profile.dietProgramId,
      dailyCalorieTarget: Math.round(profile.dailyCalorieTarget),
      proteinTargetG: Math.round(profile.proteinTargetG),
      carbsTargetG: Math.round(profile.carbsTargetG),
      fatTargetG: Math.round(profile.fatTargetG),
      waterTargetMl: Math.round(profile.waterTargetMl),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (profile.email) {
      payload.email = profile.email.slice(0, 160);
    }
    if (profile.preferredLanguage) {
      payload.preferredLanguage = profile.preferredLanguage;
    }
    await setDoc(userRef, payload);
    return { ...profile, uid };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
  }
}

export async function saveUserProfileDoc(uid: string, profile: UserProfile): Promise<void> {
  const path = `users/${uid}`;
  try {
    const payload: Record<string, unknown> = {
      displayName: profile.displayName.slice(0, 80),
      currentWeightKg: profile.currentWeightKg,
      targetWeightKg: profile.targetWeightKg,
      startWeightKg: profile.startWeightKg,
      heightCm: profile.heightCm,
      age: Math.round(profile.age),
      gender: profile.gender,
      activityLevel: profile.activityLevel,
      dietProgramId: profile.dietProgramId,
      dailyCalorieTarget: Math.round(profile.dailyCalorieTarget),
      proteinTargetG: Math.round(profile.proteinTargetG),
      carbsTargetG: Math.round(profile.carbsTargetG),
      fatTargetG: Math.round(profile.fatTargetG),
      waterTargetMl: Math.round(profile.waterTargetMl),
      updatedAt: serverTimestamp(),
    };
    if (profile.email) {
      payload.email = profile.email.slice(0, 160);
    }
    if (profile.preferredLanguage) {
      payload.preferredLanguage = profile.preferredLanguage;
    }
    await updateDoc(doc(db, 'users', uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchUserCollections(uid: string): Promise<{
  meals: MealLog[];
  workouts: WorkoutLog[];
  weightLogs: WeightLog[];
  reminders: ReminderItem[];
  savedRecipes: RecipeItem[];
}> {
  const loadCol = async <T>(sub: string): Promise<T[]> => {
    const colPath = `users/${uid}/${sub}`;
    try {
      const q = query(
        collection(db, 'users', uid, sub),
        where('userId', '==', uid),
        orderBy('createdAt', 'desc'),
        limit(120),
      );
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, colPath);
    }
  };

  const [meals, workouts, weightLogs, reminders, savedRecipes] = await Promise.all([
    loadCol<MealLog>('meals'),
    loadCol<WorkoutLog>('workouts'),
    loadCol<WeightLog>('weightLogs'),
    loadCol<ReminderItem>('reminders'),
    loadCol<RecipeItem>('savedRecipes'),
  ]);

  return { meals, workouts, weightLogs, reminders, savedRecipes };
}

export async function addMealToFirestore(uid: string, meal: MealLog): Promise<void> {
  const path = `users/${uid}/meals/${meal.id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'meals', meal.id), {
      userId: uid,
      date: meal.date,
      mealType: meal.mealType,
      name: meal.name.slice(0, 120),
      portion: meal.portion.slice(0, 80),
      calories: meal.calories,
      proteinG: meal.proteinG,
      carbsG: meal.carbsG,
      fatG: meal.fatG,
      fiberG: meal.fiberG,
      source: meal.source,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteMealFromFirestore(uid: string, mealId: string): Promise<void> {
  const path = `users/${uid}/meals/${mealId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'meals', mealId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function addWorkoutToFirestore(uid: string, workout: WorkoutLog): Promise<void> {
  const path = `users/${uid}/workouts/${workout.id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'workouts', workout.id), {
      userId: uid,
      date: workout.date,
      type: workout.type,
      title: workout.title.slice(0, 120),
      durationMin: Math.round(workout.durationMin),
      caloriesBurned: Math.round(workout.caloriesBurned),
      intensity: workout.intensity,
      notes: workout.notes.slice(0, 240),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteWorkoutFromFirestore(uid: string, workoutId: string): Promise<void> {
  const path = `users/${uid}/workouts/${workoutId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'workouts', workoutId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function addWeightLogToFirestore(uid: string, log: WeightLog): Promise<void> {
  const path = `users/${uid}/weightLogs/${log.id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'weightLogs', log.id), {
      userId: uid,
      date: log.date,
      weightKg: log.weightKg,
      note: log.note.slice(0, 160),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveReminderToFirestore(uid: string, item: ReminderItem): Promise<void> {
  const path = `users/${uid}/reminders/${item.id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'reminders', item.id), {
      userId: uid,
      title: item.title.slice(0, 100),
      category: item.category,
      time: item.time,
      enabled: item.enabled,
      aiNote: item.aiNote.slice(0, 240),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateReminderToggleInFirestore(uid: string, item: ReminderItem): Promise<void> {
  const path = `users/${uid}/reminders/${item.id}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'reminders', item.id), {
      enabled: item.enabled,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteReminderFromFirestore(uid: string, reminderId: string): Promise<void> {
  const path = `users/${uid}/reminders/${reminderId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'reminders', reminderId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveRecipeToFirestore(uid: string, recipe: RecipeItem): Promise<void> {
  const path = `users/${uid}/savedRecipes/${recipe.id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'savedRecipes', recipe.id), {
      userId: uid,
      title: recipe.title.slice(0, 120),
      mealType: recipe.mealType,
      prepMinutes: Math.round(recipe.prepMinutes),
      calories: Math.round(recipe.calories),
      proteinG: Math.round(recipe.proteinG),
      carbsG: Math.round(recipe.carbsG),
      fatG: Math.round(recipe.fatG),
      summary: recipe.summary.slice(0, 280),
      ingredients: recipe.ingredients.slice(0, 25).map((s) => s.slice(0, 200)),
      steps: recipe.steps.slice(0, 25).map((s) => s.slice(0, 200)),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
