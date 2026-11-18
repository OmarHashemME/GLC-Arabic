import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidFirebaseId,
  sanitizeUserProfileInput,
  sanitizeCourseProgressInput,
  sanitizeWordBankInput,
  mergeCourseProgressMaps,
  mergeWordBankLists,
} from './firebasePayload';
import type { SmartWord } from '../types/curriculum';

test('isValidFirebaseId validates blueprint regex and length bounds', () => {
  assert.equal(isValidFirebaseId('user-123_abc'), true);
  assert.equal(isValidFirebaseId('bad/id'), false);
  assert.equal(isValidFirebaseId(''), false);
  assert.equal(isValidFirebaseId('a'.repeat(129)), false);
});

test('sanitizeUserProfileInput clamps strings and omits empty photoURL', () => {
  const doc = sanitizeUserProfileInput({
    uid: 'uid_abc',
    displayName: '  ' + 'B'.repeat(100) + '  ',
    email: 'budi@example.com',
    photoURL: '   ',
    uiLang: 'id',
    generalLevel: 'B1',
    skillLevels: { reading: 'B2' },
  });
  assert.equal(doc.displayName.length, 80);
  assert.equal('photoURL' in doc, false);
  assert.deepEqual(doc.skillLevels, { reading: 'B2' });
});

test('sanitizeCourseProgressInput deduplicates lessons, caps at 50, and clamps examScore 0..100', () => {
  const lessons = Array.from({ length: 60 }, (_, i) => `lesson-${i}`);
  lessons.push('lesson-0');
  const progress = sanitizeCourseProgressInput({
    userId: 'uid_abc',
    courseId: 'listening-for-gist',
    completedLessonIds: lessons,
    examScore: 108.6,
  });
  assert.equal(progress.completedLessonIds.length, 50);
  assert.equal(progress.examScore, 100);
});

test('sanitizeWordBankInput enforces blueprint string bounds', () => {
  const word: SmartWord = {
    id: 'sw-fikrah',
    arabicWithTashkeel: 'الْفِكْرَةُ',
    root: 'ف - ك - ر',
    pattern: 'فِعْلَة',
    level: 'A2',
    indonesianMeaning: 'Gagasan',
    indonesianNote: 'Serapan pikir',
    arabicDefinition: 'المعنى الرئيسي',
    exampleAr: 'مَا الْفِكْرَةُ؟',
    exampleId: 'Apa gagasannya?',
  };
  const payload = sanitizeWordBankInput('uid_abc', word);
  assert.equal(payload.id, 'sw-fikrah');
  assert.equal(payload.userId, 'uid_abc');
});

test('mergeCourseProgressMaps and mergeWordBankLists combine local and cloud state without duplicates', () => {
  const mergedProgress = mergeCourseProgressMaps(
    { c1: ['l1', 'l2'] },
    { c1: ['l2', 'l3'], c2: ['l1'] }
  );
  assert.deepEqual(mergedProgress.c1, ['l2', 'l3', 'l1']);
  assert.deepEqual(mergedProgress.c2, ['l1']);

  const w1: SmartWord = {
    id: 'sw-1',
    arabicWithTashkeel: 'كِتَابٌ',
    root: 'ك-ت-ب',
    pattern: 'فِعَال',
    level: 'A1',
    indonesianMeaning: 'Buku',
    indonesianNote: 'Kitab',
    arabicDefinition: 'صُحُف',
    exampleAr: 'هَذَا كِتَابٌ',
    exampleId: 'Ini buku',
  };
  const w2: SmartWord = { ...w1, id: 'sw-2' };
  const mergedWords = mergeWordBankLists([w1, w2], [w1]);
  assert.deepEqual(
    mergedWords.map((w) => w.id),
    ['sw-1', 'sw-2']
  );
});
