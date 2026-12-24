import React, { useState } from 'react';
import { Bell, Loader2, Plus, Sparkles, Trash2 } from 'lucide-react';
import { getTranslations } from '../i18n/translations';
import type { LanguageCode, ReminderCategory, ReminderItem, UserProfile } from '../types/nutrition';

interface RemindersViewProps {
  language: LanguageCode;
  profile: UserProfile;
  reminders: ReminderItem[];
  onAddReminder: (item: Omit<ReminderItem, 'id'>) => void;
  onToggleReminder: (id: string) => void;
  onDeleteReminder: (id: string) => void;
}

const CATEGORY_ORDER: ReminderCategory[] = ['meal', 'workout', 'hydration', 'weighin'];

export function RemindersView({
  language,
  profile,
  reminders,
  onAddReminder,
  onToggleReminder,
  onDeleteReminder,
}: RemindersViewProps) {
  const t = getTranslations(language);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ReminderCategory>('meal');
  const [time, setTime] = useState('12:30');
  const [aiNote, setAiNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const [focusNote, setFocusNote] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiCoachTip, setAiCoachTip] = useState<string | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<Omit<ReminderItem, 'id' | 'enabled'>[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError(t.reminders.titleError);
      return;
    }
    setFormError(null);
    onAddReminder({
      title: title.trim().slice(0, 100),
      category,
      time,
      enabled: true,
      aiNote: aiNote.trim() || t.reminders.defaultNote,
    });
    setTitle('');
    setAiNote('');
  };

  const handleGenerateAiReminders = async () => {
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch('/api/ai/smart-reminders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile,
          existingReminders: reminders,
          focusNote,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate AI smart reminders.');
      }
      setAiCoachTip(data.coachTip);
      setAiSuggestions(data.suggestions ?? []);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Unable to reach AI service.');
    } finally {
      setAiLoading(false);
    }
  };

  const sortedReminders = [...reminders].sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-avera-forest">
          {t.reminders.title}
        </h1>
        <p className="text-sm text-[#54685B] mt-0.5">
          {t.reminders.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Manual Reminder Form */}
        <section className="lg:col-span-5 bg-white border border-avera-border rounded-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-avera-forest inline-flex items-center gap-2">
            <Plus className="w-4 h-4 text-avera-sage-dark" />
            {t.reminders.addTitle}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label htmlFor="rem-title" className="block text-xs font-medium text-[#3B4F42] mb-1">
                {t.reminders.titleLabel}
              </label>
              <input
                id="rem-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.reminders.titlePlaceholder}
                className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="rem-cat" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.reminders.categoryLabel}
                </label>
                <select
                  id="rem-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ReminderCategory)}
                  className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg"
                >
                  {CATEGORY_ORDER.map((cat) => (
                    <option key={cat} value={cat}>
                      {t.reminderCategories[cat]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="rem-time" className="block text-xs font-medium text-[#3B4F42] mb-1">
                  {t.reminders.timeLabel}
                </label>
                <input
                  id="rem-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg font-mono"
                />
              </div>
            </div>

            <div>
              <label htmlFor="rem-note" className="block text-xs font-medium text-[#3B4F42] mb-1">
                {t.reminders.noteLabel}
              </label>
              <input
                id="rem-note"
                type="text"
                value={aiNote}
                onChange={(e) => setAiNote(e.target.value)}
                placeholder={t.reminders.notePlaceholder}
                className="w-full px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
              />
            </div>

            {formError && <p className="text-xs text-red-600">{formError}</p>}

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-xs font-medium text-white bg-avera-forest rounded-lg hover:bg-avera-forest-hover transition-colors"
            >
              {t.reminders.saveBtn}
            </button>
          </form>
        </section>

        {/* AI Smart Reminder Generator */}
        <section className="lg:col-span-7 bg-white border border-avera-border rounded-xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-avera-forest inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-avera-sage-dark" />
                {t.reminders.aiAssistantTitle}
              </h2>
              <p className="text-xs text-[#54685B] mt-0.5">
                {t.reminders.aiAssistantSubtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={focusNote}
              onChange={(e) => setFocusNote(e.target.value)}
              placeholder={t.reminders.focusPlaceholder}
              aria-label={t.reminders.focusAria}
              className="flex-1 px-3 py-2 text-sm bg-white border border-avera-border rounded-lg text-avera-forest"
            />
            <button
              type="button"
              onClick={handleGenerateAiReminders}
              disabled={aiLoading}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-white bg-avera-sage-dark rounded-lg hover:bg-avera-forest disabled:opacity-60 transition-colors whitespace-nowrap"
            >
              {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {aiLoading ? t.reminders.generating : t.reminders.suggestBtn}
            </button>
          </div>

          {aiError && (
            <div className="p-3 bg-[#FDF2EE] border border-[#F1C5B7] rounded-lg text-xs text-avera-coral-dark">
              {aiError}
            </div>
          )}

          {aiCoachTip && (
            <div className="space-y-3 border-t border-avera-border pt-4">
              <p className="text-xs text-[#3B4F42]">{aiCoachTip}</p>
              <div className="divide-y divide-avera-border">
                {aiSuggestions.map((s, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-avera-forest">
                        <span className="font-mono tabular-nums text-avera-sage-dark mr-2">{s.time}</span>
                        {s.title}
                      </p>
                      <p className="text-xs text-[#54685B]">{s.aiNote}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onAddReminder({
                          title: s.title,
                          category: s.category,
                          time: s.time,
                          enabled: true,
                          aiNote: s.aiNote,
                        })
                      }
                      className="px-3 py-1.5 text-xs font-medium text-avera-forest bg-avera-tint border border-avera-border rounded-lg hover:bg-[#DFECE2] whitespace-nowrap shrink-0"
                    >
                      {t.reminders.useBtn}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Active Reminders Schedule */}
      <section className="bg-white border border-avera-border rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-avera-forest inline-flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#3B4F42]" />
            {t.reminders.listTitle}
          </h2>
          <span className="text-xs font-mono tabular-nums text-[#54685B]">
            {reminders.filter((r) => r.enabled).length} {t.reminders.activeCountPrefix} {reminders.length}{' '}
            {t.reminders.activeCountMid}
          </span>
        </div>

        <div className="divide-y divide-avera-border">
          {sortedReminders.map((rem) => (
            <div key={rem.id} className="py-3.5 flex items-center justify-between gap-4">
              <div className="flex items-start gap-4 min-w-0">
                <span className="text-base font-semibold font-mono tabular-nums text-avera-forest pt-0.5 shrink-0">
                  {rem.time}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-avera-forest">{rem.title}</p>
                  <p className="text-xs text-[#54685B]">
                    {t.reminderCategories[rem.category]} · {rem.aiNote}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  role="switch"
                  aria-checked={rem.enabled}
                  aria-label={`${t.reminders.toggleAria} ${rem.title}`}
                  onClick={() => onToggleReminder(rem.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    rem.enabled
                      ? 'bg-avera-sage-dark text-white'
                      : 'bg-avera-tint text-[#4F6356] hover:bg-[#DFECE2]'
                  }`}
                >
                  {rem.enabled ? t.reminders.active : t.reminders.inactive}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteReminder(rem.id)}
                  aria-label={`${t.reminders.deleteAria} ${rem.title}`}
                  className="p-1.5 text-[#7F9386] hover:text-red-600 rounded-md transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
