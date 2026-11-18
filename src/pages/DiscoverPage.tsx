import React, { useMemo, useState } from 'react';
import { Search, List, LayoutGrid, BookOpen, Eye, EyeOff } from 'lucide-react';
import { ARTICLES, COURSES } from '../data';
import { useLearner } from '../context/LearnerContext';
import { SKILL_META, UI_TEXT } from '../i18n/translations';
import type {
  CEFRLevel,
  Course,
  DurationBucket,
  SkillCategory,
} from '../types/curriculum';
import { filterCourses } from '../utils/arabicText';
import { CourseCard } from '../components/CourseCard';
import { LevelLockedModal } from '../components/LevelLockedModal';
import { CefrBadge } from '../components/CefrBadge';
import { SmartArabicText } from '../components/SmartArabicText';

const SKILL_FILTERS: Array<SkillCategory | 'all'> = [
  'all',
  'reading',
  'listening',
  'speaking',
  'writing',
  'vocabulary',
  'grammar',
];

const LEVEL_OPTIONS: Array<CEFRLevel | 'all'> = [
  'all',
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
];

export const DiscoverPage: React.FC = () => {
  const { uiLang, profile } = useLearner();
  const t = UI_TEXT[uiLang];

  const [query, setQuery] = useState('');
  const [skill, setSkill] = useState<SkillCategory | 'all'>('all');
  const [level, setLevel] = useState<CEFRLevel | 'all'>('all');
  const [durationBucket, setDurationBucket] = useState<DurationBucket>('all');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [lockedCourse, setLockedCourse] = useState<Course | null>(null);
  const [openArticleId, setOpenArticleId] = useState<string | null>(
    ARTICLES[0]?.id ?? null
  );
  const [showArticleTashkeel, setShowArticleTashkeel] = useState(true);

  const filteredCourses = useMemo(
    () => filterCourses(COURSES, { query, skill, level, durationBucket }),
    [query, skill, level, durationBucket]
  );

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((art) => {
      if (skill !== 'all' && art.skill !== skill) return false;
      if (level !== 'all' && art.level !== level) return false;
      if (!q) return true;
      return (
        art.titleId.toLowerCase().includes(q) ||
        art.titleAr.toLowerCase().includes(q) ||
        art.summaryId.toLowerCase().includes(q)
      );
    });
  }, [query, skill, level]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900">
          {t.discoverTitle}
        </h1>
        <p className="text-sm sm:text-base text-slate-500">
          {t.discoverSubtitlePrefix} ({profile.generalLevel}).
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <label htmlFor="discover-search" className="sr-only">
            {t.searchPlaceholder}
          </label>
          <Search
            className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="discover-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full ps-10 pe-4 py-2.5 text-sm bg-white border border-gray-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-5 space-y-1">
            <label
              htmlFor="duration-filter"
              className="block text-xs font-semibold text-slate-600"
            >
              {t.durationLabel}
            </label>
            <select
              id="duration-filter"
              value={durationBucket}
              onChange={(e) =>
                setDurationBucket(e.target.value as DurationBucket)
              }
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-xl text-slate-800 focus:outline-none focus:border-indigo-500"
            >
              <option value="all">{t.anyDuration}</option>
              <option value="short">{t.shortDuration}</option>
              <option value="medium">{t.mediumDuration}</option>
              <option value="long">{t.longDuration}</option>
            </select>
          </div>

          <div className="sm:col-span-5 space-y-1">
            <label
              htmlFor="level-filter"
              className="block text-xs font-semibold text-slate-600"
            >
              {t.levelLabel}
            </label>
            <select
              id="level-filter"
              value={level}
              onChange={(e) => setLevel(e.target.value as CEFRLevel | 'all')}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-xl text-slate-800 focus:outline-none focus:border-indigo-500"
            >
              {LEVEL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'all' ? t.allLevels : opt}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2 flex justify-end">
            <div
              role="group"
              aria-label="Mode tampilan"
              className="inline-flex items-center p-1 bg-white border border-gray-200 rounded-xl"
            >
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="Tampilan daftar"
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-gray-100 text-slate-900'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <List className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Tampilan grid"
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-gray-100 text-slate-900'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <div className="text-xs font-bold text-slate-700">{t.filterBySkill}</div>
          <div className="flex flex-wrap gap-2">
            {SKILL_FILTERS.map((sk) => {
              const active = skill === sk;
              const label =
                sk === 'all'
                  ? t.allCourses
                  : uiLang === 'ar'
                  ? SKILL_META[sk].labelAr
                  : SKILL_META[sk].labelId;
              return (
                <button
                  key={sk}
                  type="button"
                  onClick={() => setSkill(sk)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-gray-200 hover:border-indigo-300'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">
          {t.coursesHeading}
        </h2>

        {filteredCourses.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-8 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-800">
              {uiLang === 'ar'
                ? 'لا توجد مساقات مطابقة للبحث.'
                : 'Belum ada kursus yang cocok dengan filter Anda.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSkill('all');
                setLevel('all');
                setDurationBucket('all');
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg cursor-pointer"
            >
              {uiLang === 'ar' ? 'إعادة ضبط الفلاتر' : 'Reset Filter'}
            </button>
          </div>
        ) : (
          <div
            data-testid="discover-courses-list"
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 gap-4'
                : 'flex flex-col gap-3.5'
            }
          >
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onLockedClick={setLockedCourse}
              />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-slate-900">
            {t.articlesHeading}
          </h2>
          <button
            type="button"
            onClick={() => setShowArticleTashkeel((prev) => !prev)}
            className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
          >
            {showArticleTashkeel ? (
              <Eye className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
            ) : (
              <EyeOff className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            )}
            <span>
              التشكيل: {showArticleTashkeel ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>

        <div className="space-y-4">
          {filteredArticles.map((article) => {
            const isOpen = openArticleId === article.id;
            return (
              <article
                key={article.id}
                className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenArticleId(isOpen ? null : article.id)
                  }
                  className="w-full text-start p-5 flex items-start justify-between gap-4 hover:bg-gray-50/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <BookOpen className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <h3 className="text-base font-bold text-slate-900">
                        {uiLang === 'ar' ? article.titleAr : article.titleId}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {article.readMinutes} menit baca · Ketuk kata bergaris untuk terjemahan &amp; akar kata
                      </p>
                      <p className="text-sm text-slate-600">
                        {article.summaryId}
                      </p>
                    </div>
                  </div>
                  <CefrBadge level={article.level} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 pt-3 border-t border-gray-100 space-y-5 bg-gray-50/40">
                    {article.paragraphs.map((para, idx) => (
                      <div
                        key={idx}
                        className="bg-white border border-gray-100 rounded-xl p-4 space-y-2.5"
                      >
                        <SmartArabicText
                          text={para.arabic}
                          smartWords={article.smartWords}
                          showTashkeel={showArticleTashkeel}
                        />
                        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed pt-2 border-t border-gray-100">
                          {para.indonesian}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <LevelLockedModal
        course={lockedCourse}
        onClose={() => setLockedCourse(null)}
      />
    </div>
  );
};
