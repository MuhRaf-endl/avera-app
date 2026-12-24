import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getPasswordStrength,
  isValidEmail,
  localizeAuthError,
  validateLoginInput,
  validateRegistrationInput,
} from './authValidation';

test('isValidEmail validates common email formats accurately', () => {
  assert.equal(isValidEmail('nadia@nouriva.app'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail('user@domain'), false);
});

test('getPasswordStrength classifies weak, medium, and strong passwords', () => {
  assert.equal(getPasswordStrength('12345'), 'weak');
  assert.equal(getPasswordStrength('abcdef'), 'weak');
  assert.equal(getPasswordStrength('Abcdefgh'), 'medium');
  assert.equal(getPasswordStrength('Nouriva!2026'), 'strong');
});

test('validateRegistrationInput rejects invalid inputs and accepts valid registration', () => {
  const emptyFail = validateRegistrationInput(
    {
      fullName: '',
      email: 'bad',
      password: '123',
      confirmPassword: '456',
      currentWeightKg: 70,
      targetWeightKg: 65,
      heightCm: 170,
      age: 26,
      gender: 'female',
    },
    'en',
  );
  assert.equal(emptyFail.ok, false);

  const mismatchFail = validateRegistrationInput(
    {
      fullName: 'Nadia Kusuma',
      email: 'nadia@example.com',
      password: 'Password123',
      confirmPassword: 'Password124',
      currentWeightKg: 70,
      targetWeightKg: 65,
      heightCm: 170,
      age: 26,
      gender: 'female',
    },
    'id',
  );
  assert.equal(mismatchFail.ok, false);
  assert.ok(mismatchFail.error?.includes('cocok'));

  const valid = validateRegistrationInput(
    {
      fullName: 'Nadia Kusuma',
      email: 'nadia@example.com',
      password: 'Password123',
      confirmPassword: 'Password123',
      currentWeightKg: 68,
      targetWeightKg: 60,
      heightCm: 165,
      age: 26,
      gender: 'female',
    },
    'en',
  );
  assert.equal(valid.ok, true);
});

test('validateLoginInput and localizeAuthError support multiple languages', () => {
  assert.equal(validateLoginInput({ email: 'bad', password: '123' }, 'ja').ok, false);
  assert.equal(validateLoginInput({ email: 'a@b.com', password: '' }, 'es').ok, false);
  assert.equal(validateLoginInput({ email: 'a@b.com', password: 'secret' }, 'ms').ok, true);

  const enMsg = localizeAuthError({ code: 'auth/email-already-in-use' }, 'en');
  const idMsg = localizeAuthError({ code: 'auth/email-already-in-use' }, 'id');
  const jaMsg = localizeAuthError({ code: 'auth/email-already-in-use' }, 'ja');
  assert.ok(enMsg.includes('already registered'));
  assert.ok(idMsg.includes('sudah terdaftar'));
  assert.ok(jaMsg.includes('既に登録'));
});
