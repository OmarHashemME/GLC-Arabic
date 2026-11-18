import type { CEFRLevel, SkillCategory, SmartWord, CommunityPost } from '../types/curriculum';
import type { UILanguage } from '../i18n/translations';

const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
const VALID_CEFR: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const VALID_SKILLS: SkillCategory[] = [
  'reading',
  'listening',
  'speaking',
  'writing',
  'vocabulary',
  'grammar',
];

export function isValidFirebaseId(id: string): boolean {
  return typeof id === 'string' && id.length >= 1 && id.length <= 128 && ID_PATTERN.test(id);
}

export function sanitizeFirebaseId(raw: string, fallbackPrefix = 'id'): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  if (cleaned.length >= 1 && ID_PATTERN.test(cleaned)) return cleaned;
  return `${fallbackPrefix}-${Date.now()}`.slice(0, 128);
}

export function clampText(value: string, maxLen: number, fallback = ''): string {
  const trimmed = (value ?? '').trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, maxLen);
}

export function sanitizeCefrLevel(level: string, fallback: CEFRLevel = 'B1'): CEFRLevel {
  return VALID_CEFR.includes(level as CEFRLevel) ? (level as CEFRLevel) : fallback;
}

export function sanitizeSkillLevels(
  skillLevels: Partial<Record<SkillCategory, CEFRLevel>> | undefined
): Partial<Record<SkillCategory, CEFRLevel>> {
  const result: Partial<Record<SkillCategory, CEFRLevel>> = {};
  if (!skillLevels) return result;
  for (const sk of VALID_SKILLS) {
    const val = skillLevels[sk];
    if (val && VALID_CEFR.includes(val)) {
      result[sk] = val;
    }
  }
  return result;
}

export function sanitizeUserProfileInput(input: {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string | null;
  uiLang: UILanguage;
  generalLevel: CEFRLevel;
  skillLevels: Partial<Record<SkillCategory, CEFRLevel>>;
}) {
  const uid = sanitizeFirebaseId(input.uid, 'user');
  const displayName = clampText(input.displayName, 80, 'Pelajar GLC');
  const email = clampText(input.email, 254, 'learner@example.com');
  const uiLang: UILanguage = input.uiLang === 'ar' ? 'ar' : 'id';
  const generalLevel = sanitizeCefrLevel(input.generalLevel, 'B1');
  const skillLevels = sanitizeSkillLevels(input.skillLevels);

  const payload: {
    uid: string;
    displayName: string;
    email: string;
    photoURL?: string;
    uiLang: UILanguage;
    generalLevel: CEFRLevel;
    skillLevels: Partial<Record<SkillCategory, CEFRLevel>>;
  } = {
    uid,
    displayName,
    email,
    uiLang,
    generalLevel,
    skillLevels,
  };

  if (input.photoURL && input.photoURL.trim().length > 0) {
    payload.photoURL = clampText(input.photoURL, 512);
  }

  return payload;
}

export function sanitizeCourseProgressInput(input: {
  userId: string;
  courseId: string;
  completedLessonIds: string[];
  examScore?: number;
}) {
  const completedLessonIds = Array.from(
    new Set(input.completedLessonIds.filter((id) => isValidFirebaseId(id)))
  ).slice(0, 50);

  const payload: {
    userId: string;
    courseId: string;
    completedLessonIds: string[];
    examScore?: number;
  } = {
    userId: sanitizeFirebaseId(input.userId, 'user'),
    courseId: sanitizeFirebaseId(input.courseId, 'course'),
    completedLessonIds,
  };

  if (
    typeof input.examScore === 'number' &&
    Number.isFinite(input.examScore)
  ) {
    payload.examScore = Math.max(0, Math.min(100, Math.round(input.examScore)));
  }

  return payload;
}

export function sanitizeWordBankInput(userId: string, word: SmartWord) {
  return {
    id: sanitizeFirebaseId(word.id, 'sw'),
    userId: sanitizeFirebaseId(userId, 'user'),
    arabicWithTashkeel: clampText(word.arabicWithTashkeel, 120, 'كَلِمَة'),
    root: clampText(word.root, 40, '-'),
    pattern: clampText(word.pattern, 40, '-'),
    level: sanitizeCefrLevel(word.level, 'A1'),
    indonesianMeaning: clampText(word.indonesianMeaning, 160, '-'),
    indonesianNote: clampText(word.indonesianNote, 500, '-'),
    arabicDefinition: clampText(word.arabicDefinition, 300, '-'),
    exampleAr: clampText(word.exampleAr, 300, '-'),
    exampleId: clampText(word.exampleId, 300, '-'),
  };
}

export function sanitizeCommunityPostInput(input: {
  id: string;
  authorId: string;
  authorName: string;
  authorLevel: CEFRLevel;
  category: CommunityPost['category'];
  title: string;
  arabicSnippet?: string;
  body: string;
}) {
  const validCategories: CommunityPost['category'][] = [
    'Grammar Q&A',
    'Vocabulary & Roots',
    'Study Tips',
  ];
  const category = validCategories.includes(input.category)
    ? input.category
    : 'Grammar Q&A';

  const payload: {
    id: string;
    authorId: string;
    authorName: string;
    authorLevel: CEFRLevel;
    category: CommunityPost['category'];
    title: string;
    arabicSnippet?: string;
    body: string;
    visibility: 'public';
  } = {
    id: sanitizeFirebaseId(input.id, 'post'),
    authorId: sanitizeFirebaseId(input.authorId, 'user'),
    authorName: clampText(input.authorName, 80, 'Pelajar GLC'),
    authorLevel: sanitizeCefrLevel(input.authorLevel, 'B1'),
    category,
    title: clampText(input.title, 160, 'Pertanyaan'),
    body: clampText(input.body, 2000, '-'),
    visibility: 'public',
  };

  if (input.arabicSnippet && input.arabicSnippet.trim().length > 0) {
    payload.arabicSnippet = clampText(input.arabicSnippet, 300);
  }

  return payload;
}

export function mergeCourseProgressMaps(
  localProgress: Record<string, string[]>,
  cloudProgress: Record<string, string[]>
): Record<string, string[]> {
  const merged: Record<string, string[]> = {};
  const allCourseIds = new Set([
    ...Object.keys(localProgress),
    ...Object.keys(cloudProgress),
  ]);
  for (const cid of allCourseIds) {
    const combined = Array.from(
      new Set([...(cloudProgress[cid] ?? []), ...(localProgress[cid] ?? [])])
    ).slice(0, 50);
    if (combined.length > 0) {
      merged[cid] = combined;
    }
  }
  return merged;
}

export function mergeWordBankLists(
  localWords: SmartWord[],
  cloudWords: SmartWord[]
): SmartWord[] {
  const seen = new Set<string>();
  const result: SmartWord[] = [];
  for (const w of [...cloudWords, ...localWords]) {
    if (!seen.has(w.id)) {
      seen.add(w.id);
      result.push(w);
    }
  }
  return result;
}
