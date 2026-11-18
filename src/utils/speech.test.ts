import test from 'node:test';
import assert from 'node:assert/strict';
import { selectArabicVoice } from './speech';

test('selectArabicVoice prioritizes ar-SA, then ar-001/ar, then other ar-* locales', () => {
  const voices = [
    { lang: 'en-US', name: 'English US' },
    { lang: 'ar-EG', name: 'Arabic Egypt' },
    { lang: 'ar-SA', name: 'Arabic Saudi' },
  ];
  assert.equal(selectArabicVoice(voices)?.name, 'Arabic Saudi');

  const withoutSa = [
    { lang: 'en-US', name: 'English US' },
    { lang: 'ar-AE', name: 'Arabic UAE' },
    { lang: 'ar-001', name: 'Arabic World' },
  ];
  assert.equal(selectArabicVoice(withoutSa)?.name, 'Arabic World');

  const regionalOnly = [
    { lang: 'id-ID', name: 'Indonesian' },
    { lang: 'ar_JO', name: 'Arabic Jordan' },
  ];
  assert.equal(selectArabicVoice(regionalOnly)?.name, 'Arabic Jordan');
});

test('selectArabicVoice returns null when no Arabic voice or empty list is given', () => {
  assert.equal(selectArabicVoice([]), null);
  assert.equal(
    selectArabicVoice([
      { lang: 'en-US', name: 'English' },
      { lang: 'id-ID', name: 'Indonesian' },
    ]),
    null
  );
});
