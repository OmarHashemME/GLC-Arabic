import type {
  CEFRLevel,
  Course,
  DurationBucket,
  PlacementQuestion,
  SkillCategory,
  SmartWord,
} from '../types/curriculum';

const TASHKEEL_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;

export function stripTashkeel(text: string): string {
  return text.replace(TASHKEEL_REGEX, '');
}

const CEFR_RANK: Record<CEFRLevel, number> = {
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
  C1: 5,
  C2: 6,
};

export function cefrToRank(level: CEFRLevel): number {
  return CEFR_RANK[level] ?? 1;
}

export function isCourseLocked(courseLevel: CEFRLevel, userLevel: CEFRLevel): boolean {
  return cefrToRank(courseLevel) > cefrToRank(userLevel);
}

export interface CourseFilterParams {
  query: string;
  skill: SkillCategory | 'all';
  level: CEFRLevel | 'all';
  durationBucket: DurationBucket;
}

export function filterCourses(
  courses: Course[],
  params: CourseFilterParams
): Course[] {
  const q = params.query.trim().toLowerCase();

  return courses.filter((course) => {
    if (params.skill !== 'all' && course.skill !== params.skill) {
      return false;
    }
    if (params.level !== 'all' && course.level !== params.level) {
      return false;
    }
    if (params.durationBucket === 'short' && course.durationHours >= 3) {
      return false;
    }
    if (
      params.durationBucket === 'medium' &&
      (course.durationHours < 3 || course.durationHours > 5)
    ) {
      return false;
    }
    if (params.durationBucket === 'long' && course.durationHours <= 5) {
      return false;
    }
    if (!q) {
      return true;
    }
    const haystack = [
      course.titleId,
      course.titleAr,
      course.shortDescId,
      course.shortDescAr,
      course.skill,
      course.level,
      stripTashkeel(course.titleAr),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q) || haystack.includes(stripTashkeel(q));
  });
}

export function getCourseLessons(course: Course) {
  return course.modules.flatMap((mod) =>
    mod.lessons.map((lesson) => ({
      moduleId: mod.id,
      moduleTitleId: mod.titleId,
      moduleTitleAr: mod.titleAr,
      lesson,
    }))
  );
}

export function calculateCourseProgress(
  course: Course,
  completedLessonIds: string[]
): { completed: number; total: number; percent: number } {
  const lessons = getCourseLessons(course);
  const total = lessons.length;
  if (total === 0) {
    return { completed: 0, total: 0, percent: 0 };
  }
  const completedSet = new Set(completedLessonIds);
  const completed = lessons.filter((item) => completedSet.has(item.lesson.id)).length;
  const percent = Math.round((completed / total) * 100);
  return { completed, total, percent };
}

export function scorePlacementTest(
  answers: Record<string, number>,
  questions: PlacementQuestion[]
): { correctCount: number; total: number; recommendedLevel: CEFRLevel } {
  const total = questions.length;
  let correctCount = 0;
  for (const q of questions) {
    if (answers[q.id] === q.correctIndex) {
      correctCount++;
    }
  }
  const ratio = total > 0 ? correctCount / total : 0;
  let recommendedLevel: CEFRLevel = 'A1';
  if (ratio >= 0.9) recommendedLevel = 'C1';
  else if (ratio >= 0.75) recommendedLevel = 'B2';
  else if (ratio >= 0.55) recommendedLevel = 'B1';
  else if (ratio >= 0.35) recommendedLevel = 'A2';

  return { correctCount, total, recommendedLevel };
}

export interface ArabicTextSegment {
  text: string;
  word?: SmartWord;
}

const ARABIC_PUNCTUATION_STRIP = /[،؛؟!.,:;()«»"']/g;

export function normalizeArabicToken(token: string): string {
  return stripTashkeel(token).replace(ARABIC_PUNCTUATION_STRIP, '').trim();
}

export function tokenizeArabicWithSmartWords(
  text: string,
  smartWords: SmartWord[],
  showTashkeel: boolean = true
): ArabicTextSegment[] {
  if (!text) return [];

  const lookup = new Map<string, SmartWord>();
  for (const w of smartWords) {
    const key = normalizeArabicToken(w.arabicWithTashkeel);
    if (key && !lookup.has(key)) {
      lookup.set(key, w);
    }
  }

  const rawParts = text.split(/(\s+)/);
  return rawParts.map((part) => {
    if (!part.trim()) {
      return { text: part };
    }
    const normalized = normalizeArabicToken(part);
    const matched = lookup.get(normalized);
    const displayText = showTashkeel ? part : stripTashkeel(part);
    return matched ? { text: displayText, word: matched } : { text: displayText };
  });
}
