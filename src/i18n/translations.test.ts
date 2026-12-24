import test from 'node:test';
import assert from 'node:assert/strict';
import { LANGUAGE_OPTIONS, TRANSLATIONS, getTranslations } from './translations';

function collectKeys(obj: unknown, prefix = ''): string[] {
  if (typeof obj === 'string') return [prefix];
  if (Array.isArray(obj)) return [prefix];
  if (obj && typeof obj === 'object') {
    const keys: string[] = [];
    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
      keys.push(...collectKeys(v, prefix ? `${prefix}.${k}` : k));
    }
    return keys.sort();
  }
  return [];
}

test('all configured languages have identical translation key coverage and non-empty strings', () => {
  const baseKeys = collectKeys(TRANSLATIONS.id);
  for (const langOpt of LANGUAGE_OPTIONS) {
    const bundle = getTranslations(langOpt.code);
    const keys = collectKeys(bundle);
    assert.deepEqual(
      keys,
      baseKeys,
      `Language "${langOpt.code}" must match base translation keys`,
    );
    assert.equal(bundle.weekdaysShort.length, 7);
    assert.equal(bundle.monthsShort.length, 12);
    assert.ok(bundle.auth.registerSubmitBtn.length > 0);
  }
});
