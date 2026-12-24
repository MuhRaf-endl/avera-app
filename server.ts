import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function parseJsonSafe<T>(raw: string | undefined, fallbackMsg: string): T {
  if (!raw || !raw.trim()) {
    throw new Error(fallbackMsg);
  }
  const cleaned = raw
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  return JSON.parse(cleaned) as T;
}

function resolveAllowedSampleImage(samplePath: unknown): { base64: string; mimeType: string } | null {
  if (typeof samplePath !== 'string' || !samplePath.startsWith('/src/assets/images/')) {
    return null;
  }
  const filename = path.basename(samplePath);
  if (!/^[a-zA-Z0-9_\-.]+\.(jpg|jpeg|png|webp)$/i.test(filename)) {
    return null;
  }
  const fullPath = path.resolve(__dirname, 'src', 'assets', 'images', filename);
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  const buffer = fs.readFileSync(fullPath);
  const ext = path.extname(filename).toLowerCase();
  const mimeType = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
  return { base64: buffer.toString('base64'), mimeType };
}

function resolveResponseLanguageName(lang: unknown): string {
  switch (lang) {
    case 'en':
      return 'English';
    case 'ms':
      return 'Bahasa Melayu';
    case 'es':
      return 'Spanish (Español)';
    case 'ja':
      return 'Japanese (日本語)';
    case 'id':
    default:
      return 'Bahasa Indonesia';
  }
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '12mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, aiConfigured: Boolean(getGeminiClient()) });
  });

  // 1. AI Food Scanner (Image / Sample Photo / Text Description)
  app.post('/api/ai/scan-food', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Layanan AI Gemini belum aktif. Pastikan GEMINI_API_KEY tersedia di panel Secrets.',
      });
      return;
    }

    try {
      const { imageBase64, mimeType, description, sampleAssetPath, language } = req.body as {
        imageBase64?: string;
        mimeType?: string;
        description?: string;
        sampleAssetPath?: string;
        language?: string;
      };
      const targetLanguage = resolveResponseLanguageName(language);

      const cleanDesc = typeof description === 'string' ? description.trim().slice(0, 400) : '';
      let finalBase64 = typeof imageBase64 === 'string' ? imageBase64 : '';
      let finalMime = typeof mimeType === 'string' && mimeType.startsWith('image/') ? mimeType : 'image/jpeg';

      if (!finalBase64 && sampleAssetPath) {
        const sample = resolveAllowedSampleImage(sampleAssetPath);
        if (sample) {
          finalBase64 = sample.base64;
          finalMime = sample.mimeType;
        }
      }

      if (!finalBase64 && !cleanDesc) {
        res.status(400).json({
          error: 'Unggah foto makanan atau tulis deskripsi makanan terlebih dahulu.',
        });
        return;
      }

      const parts: Array<{ inlineData: { mimeType: string; data: string } } | { text: string }> = [];
      if (finalBase64) {
        const stripped = finalBase64.includes(',') ? finalBase64.split(',')[1] : finalBase64;
        parts.push({
          inlineData: {
            mimeType: finalMime,
            data: stripped,
          },
        });
      }

      parts.push({
        text:
          `Analyze the following food accurately in ${targetLanguage} for daily nutrition tracking. ` +
          (cleanDesc ? `User notes: "${cleanDesc}". ` : '') +
          `Provide realistic portion size, total calories (kcal), protein (g), carbs (g), fat (g), fiber (g), nutrient density score (1-10), detected ingredients, and 1 concise practical dietary tip in ${targetLanguage}.`,
      });

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: { parts },
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            `You are a clinical nutritionist and precision food analyst. Always respond strictly in ${targetLanguage}, concisely and with realistic portions.`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: `Concise dish name in ${targetLanguage}` },
              portion: { type: Type.STRING, description: `Estimated portion size in ${targetLanguage}` },
              calories: { type: Type.NUMBER, description: 'Total kalori dalam kkal' },
              proteinG: { type: Type.NUMBER, description: 'Protein dalam gram' },
              carbsG: { type: Type.NUMBER, description: 'Karbohidrat dalam gram' },
              fatG: { type: Type.NUMBER, description: 'Lemak dalam gram' },
              fiberG: { type: Type.NUMBER, description: 'Serat dalam gram' },
              healthScore: { type: Type.INTEGER, description: 'Skor kepadatan gizi 1 sampai 10' },
              ingredientsDetected: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Daftar 3-6 komponen bahan utama',
              },
              dietaryTip: { type: Type.STRING, description: 'Satu saran praktis terkait diet & keseimbangan makro' },
            },
            required: [
              'name',
              'portion',
              'calories',
              'proteinG',
              'carbsG',
              'fatG',
              'fiberG',
              'healthScore',
              'ingredientsDetected',
              'dietaryTip',
            ],
          },
        },
      });

      const parsed = parseJsonSafe(response.text, 'Respons AI tidak dapat dibaca.');
      res.json(parsed);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal memindai makanan dengan AI.';
      res.status(502).json({ error: message });
    }
  });

  // 2. AI Control Coach (Day, Week, Month, Year)
  app.post('/api/ai/coach-control', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Layanan AI Gemini belum aktif. Pastikan GEMINI_API_KEY tersedia di panel Secrets.',
      });
      return;
    }

    try {
      const { horizon, profile, metricsSummary, recentMeals, recentWorkouts, language } = req.body as {
        horizon: 'day' | 'week' | 'month' | 'year';
        profile: Record<string, unknown>;
        metricsSummary: Record<string, unknown>;
        recentMeals: unknown[];
        recentWorkouts: unknown[];
        language?: string;
      };
      const targetLanguage = resolveResponseLanguageName(language);

      const horizonMap: Record<string, string> = {
        day: 'Daily (last 24 hours)',
        week: 'Weekly (last 7 days)',
        month: 'Monthly (last 30 days)',
        year: 'Yearly (last 12 months)',
      };

      const prompt = `Evaluate diet, nutrition, workouts, and weight trend for timeframe: ${horizonMap[horizon] ?? 'Daily'}.
User Profile & Goal: ${JSON.stringify(profile)}
Metrics Summary: ${JSON.stringify(metricsSummary)}
Recent Meals: ${JSON.stringify((recentMeals ?? []).slice(0, 8))}
Recent Workouts: ${JSON.stringify((recentWorkouts ?? []).slice(0, 6))}

Provide specific, measurable, encouraging guidance strictly in ${targetLanguage} matching the timeframe ${horizonMap[horizon] ?? 'Daily'}.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            `You are Avera personal nutrition and fitness coach. Provide data-grounded evaluation without inventing numbers, strictly in ${targetLanguage}.`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              horizon: { type: Type.STRING },
              headline: { type: Type.STRING, description: 'Judul ringkas 6-12 kata tentang kondisi periode ini' },
              status: {
                type: Type.STRING,
                description: 'Salah satu dari: on_track, adjust_intake, boost_activity',
              },
              summary: { type: Type.STRING, description: 'Analisis 2-3 kalimat tentang kalori, makro, latihan, dan berat badan' },
              actionItems: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Tepat 3 langkah konkret untuk periode berikutnya',
              },
              suggestedReminder: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  category: { type: Type.STRING, description: 'meal, workout, hydration, atau weighin' },
                  time: { type: Type.STRING, description: 'Format HH:MM misal 16:30' },
                  aiNote: { type: Type.STRING },
                },
                required: ['title', 'category', 'time', 'aiNote'],
              },
            },
            required: ['horizon', 'headline', 'status', 'summary', 'actionItems', 'suggestedReminder'],
          },
        },
      });

      const parsed = parseJsonSafe<Record<string, unknown>>(response.text, 'Gagal membaca evaluasi pelatih AI.');
      res.json({ ...parsed, horizon });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menjalankan analisis AI.';
      res.status(502).json({ error: message });
    }
  });

  // 3. AI Daily Menu & Healthy Diet Recipe Generator (Based on Target Weight)
  app.post('/api/ai/meal-plan', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Layanan AI Gemini belum aktif. Pastikan GEMINI_API_KEY tersedia di panel Secrets.',
      });
      return;
    }

    try {
      const { profile, preferences, dietProgramName, language } = req.body as {
        profile: Record<string, unknown>;
        preferences?: string;
        dietProgramName?: string;
        language?: string;
      };
      const targetLanguage = resolveResponseLanguageName(language);

      const cleanPref = typeof preferences === 'string' ? preferences.trim().slice(0, 200) : '';

      const prompt = `Create a full daily meal plan (breakfast, lunch, dinner, snack) and 1 detailed healthy recipe tailored to the user's target weight and calorie budget. Respond strictly in ${targetLanguage}.
Profile & Goal: ${JSON.stringify(profile)}
Active Diet Program: ${dietProgramName ?? 'Balanced Deficit'}
User preferences/restrictions: ${cleanPref || 'Practical wholesome meals with accessible ingredients'}.

Ensure total calories across the 4 meals align closely with dailyCalorieTarget.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            `You are a registered dietitian and healthy recipe chef. Write all titles, portions, explanations, ingredients, and cooking steps strictly in ${targetLanguage}.`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              targetCalories: { type: Type.INTEGER },
              goalSummary: { type: Type.STRING, description: 'Penjelasan singkat 1-2 kalimat bagaimana menu ini mendukung target berat badan' },
              meals: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    mealType: { type: Type.STRING, description: 'breakfast, lunch, dinner, atau snack' },
                    title: { type: Type.STRING },
                    portion: { type: Type.STRING },
                    calories: { type: Type.INTEGER },
                    proteinG: { type: Type.INTEGER },
                    carbsG: { type: Type.INTEGER },
                    fatG: { type: Type.INTEGER },
                    whyItFits: { type: Type.STRING },
                  },
                  required: ['mealType', 'title', 'portion', 'calories', 'proteinG', 'carbsG', 'fatG', 'whyItFits'],
                },
              },
              generatedRecipe: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  mealType: { type: Type.STRING, description: 'breakfast, lunch, dinner, atau snack' },
                  prepMinutes: { type: Type.INTEGER },
                  calories: { type: Type.INTEGER },
                  proteinG: { type: Type.INTEGER },
                  carbsG: { type: Type.INTEGER },
                  fatG: { type: Type.INTEGER },
                  summary: { type: Type.STRING },
                  ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                  steps: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: [
                  'title',
                  'mealType',
                  'prepMinutes',
                  'calories',
                  'proteinG',
                  'carbsG',
                  'fatG',
                  'summary',
                  'ingredients',
                  'steps',
                ],
              },
            },
            required: ['targetCalories', 'goalSummary', 'meals', 'generatedRecipe'],
          },
        },
      });

      const parsed = parseJsonSafe(response.text, 'Gagal menyusun menu harian AI.');
      res.json(parsed);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal membuat rencana menu AI.';
      res.status(502).json({ error: message });
    }
  });

  // 4. AI Smart Reminders Optimizer
  app.post('/api/ai/smart-reminders', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Layanan AI Gemini belum aktif. Pastikan GEMINI_API_KEY tersedia di panel Secrets.',
      });
      return;
    }

    try {
      const { profile, existingReminders, focusNote, language } = req.body as {
        profile: Record<string, unknown>;
        existingReminders: unknown[];
        focusNote?: string;
        language?: string;
      };
      const targetLanguage = resolveResponseLanguageName(language);

      const prompt = `Design 3 high-impact meal, workout, hydration, or weigh-in reminders tailored to the user's profile and schedule. Respond strictly in ${targetLanguage}.
Profile: ${JSON.stringify(profile)}
Current Reminders: ${JSON.stringify(existingReminders)}
Additional focus: ${typeof focusNote === 'string' ? focusNote.slice(0, 200) : 'Consistent meal timing and workout habits'}`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            `You are a healthy habits coach. Provide realistic HH:MM reminder schedules with concise encouraging notes strictly in ${targetLanguage}.`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              coachTip: { type: Type.STRING },
              suggestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    category: { type: Type.STRING, description: 'meal, workout, hydration, atau weighin' },
                    time: { type: Type.STRING, description: 'Format HH:MM' },
                    aiNote: { type: Type.STRING },
                  },
                  required: ['title', 'category', 'time', 'aiNote'],
                },
              },
            },
            required: ['coachTip', 'suggestions'],
          },
        },
      });

      const parsed = parseJsonSafe(response.text, 'Gagal menyusun pengingat cerdas.');
      res.json(parsed);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal membuat pengingat AI.';
      res.status(502).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Avera server listening on http://localhost:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
