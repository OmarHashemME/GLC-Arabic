import test from 'node:test';
import assert from 'node:assert/strict';
import {
  stripTashkeel,
  isCourseLocked,
  filterCourses,
  calculateCourseProgress,
  scorePlacementTest,
  tokenizeArabicWithSmartWords,
} from './arabicText';
import type { Course, PlacementQuestion, SmartWord } from '../types/curriculum';

test('stripTashkeel removes Arabic vowel diacritics while preserving base letters', () => {
  assert.equal(stripTashkeel('مُسْتَشْفًى'), 'مستشفى');
  assert.equal(stripTashkeel('الْعَرَبِيَّةُ الفُصْحَى'), 'العربية الفصحى');
});

test('isCourseLocked enforces CEFR progression gating', () => {
  assert.equal(isCourseLocked('A1', 'B1'), false);
  assert.equal(isCourseLocked('B1', 'B1'), false);
  assert.equal(isCourseLocked('B2', 'B1'), true);
  assert.equal(isCourseLocked('C1', 'B1'), true);
  assert.equal(isCourseLocked('C1', 'C1'), false);
});

test('tokenizeArabicWithSmartWords matches underlined vocabulary regardless of punctuation or Tashkeel toggle', () => {
  const words: SmartWord[] = [
    {
      id: 'w1',
      arabicWithTashkeel: 'مُسْتَشْفًى',
      root: 'ش - ف - ي',
      pattern: 'مُسْتَفْعَل',
      level: 'B1',
      indonesianMeaning: 'Rumah sakit',
      indonesianNote: 'Kata serapan medis dari akar syifa.',
      arabicDefinition: 'مَكَانٌ لِعِلَاجِ الْمَرْضَى',
      exampleAr: 'ذَهَبَ الطَّبِيبُ إِلَى مُسْتَشْفًى قَرِيبٍ.',
      exampleId: 'Dokter pergi ke rumah sakit terdekat.',
    },
  ];

  const withTashkeel = tokenizeArabicWithSmartWords('ذَهَبَ إِلَى مُسْتَشْفًى، ثُمَّ عَادَ.', words, true);
  const matched = withTashkeel.find((seg) => seg.word?.id === 'w1');
  assert.ok(matched);
  assert.equal(matched?.text, 'مُسْتَشْفًى،');

  const withoutTashkeel = tokenizeArabicWithSmartWords('ذَهَبَ إِلَى مُسْتَشْفًى.', words, false);
  const matchedNoTashkeel = withoutTashkeel.find((seg) => seg.word?.id === 'w1');
  assert.ok(matchedNoTashkeel);
  assert.equal(matchedNoTashkeel?.text, 'مستشفى.');
});

test('filterCourses filters by skill, CEFR level, duration bucket, and search query', () => {
  const sampleCourses: Course[] = [
    {
      id: 'c1',
      slug: 'c1',
      titleId: 'Kata Serapan Arab',
      titleAr: 'الكلمات المشتركة',
      skill: 'vocabulary',
      level: 'A1',
      durationHours: 2,
      exerciseCount: 4,
      shortDescId: 'Belajar kosakata serapan',
      shortDescAr: 'تعلم المفردات',
      overviewId: '',
      overviewAr: '',
      audienceId: '',
      prerequisitesId: 'Tidak ada prasyarat',
      prerequisitesAr: 'لا يوجد',
      modules: [],
      materials: [],
    },
    {
      id: 'c2',
      slug: 'c2',
      titleId: 'Bahasa Arab Akademik',
      titleAr: 'الكتابة الأكاديمية',
      skill: 'writing',
      level: 'C1',
      durationHours: 6,
      exerciseCount: 8,
      shortDescId: 'Menulis esai formal',
      shortDescAr: 'كتابة المقالات',
      overviewId: '',
      overviewAr: '',
      audienceId: '',
      prerequisitesId: 'Level B2',
      prerequisitesAr: 'المستوى B2',
      modules: [],
      materials: [],
    },
  ];

  assert.equal(
    filterCourses(sampleCourses, { query: 'serapan', skill: 'all', level: 'all', durationBucket: 'all' }).length,
    1
  );
  assert.equal(
    filterCourses(sampleCourses, { query: '', skill: 'writing', level: 'C1', durationBucket: 'long' }).length,
    1
  );
  assert.equal(
    filterCourses(sampleCourses, { query: '', skill: 'reading', level: 'all', durationBucket: 'all' }).length,
    0
  );
});

test('calculateCourseProgress computes percentage accurately', () => {
  const mockCourse = {
    id: 'c1',
    modules: [
      {
        id: 'm1',
        titleId: 'M1',
        titleAr: 'M1',
        lessons: [{ id: 'l1' }, { id: 'l2' }],
      },
      {
        id: 'm2',
        titleId: 'M2',
        titleAr: 'M2',
        lessons: [{ id: 'l3' }, { id: 'l4' }],
      },
    ],
  } as unknown as Course;

  assert.deepEqual(calculateCourseProgress(mockCourse, []), { completed: 0, total: 4, percent: 0 });
  assert.deepEqual(calculateCourseProgress(mockCourse, ['l1', 'l3']), { completed: 2, total: 4, percent: 50 });
  assert.deepEqual(calculateCourseProgress(mockCourse, ['l1', 'l2', 'l3', 'l4']), {
    completed: 4,
    total: 4,
    percent: 100,
  });
});

test('scorePlacementTest assigns CEFR level based on diagnostic accuracy', () => {
  const qs: PlacementQuestion[] = [
    { id: 'q1', levelWeight: 'A1', promptId: '1', options: ['a', 'b'], correctIndex: 0 },
    { id: 'q2', levelWeight: 'A2', promptId: '2', options: ['a', 'b'], correctIndex: 0 },
    { id: 'q3', levelWeight: 'B1', promptId: '3', options: ['a', 'b'], correctIndex: 0 },
    { id: 'q4', levelWeight: 'B2', promptId: '4', options: ['a', 'b'], correctIndex: 0 },
  ];

  assert.equal(scorePlacementTest({}, qs).recommendedLevel, 'A1');
  assert.equal(scorePlacementTest({ q1: 0, q2: 0 }, qs).recommendedLevel, 'A2');
  assert.equal(scorePlacementTest({ q1: 0, q2: 0, q3: 0 }, qs).recommendedLevel, 'B2');
  assert.equal(scorePlacementTest({ q1: 0, q2: 0, q3: 0, q4: 0 }, qs).recommendedLevel, 'C1');
});
