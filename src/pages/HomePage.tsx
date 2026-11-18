import React, { useMemo, useState } from 'react';
import { ChevronRight, ChevronLeft, GraduationCap } from 'lucide-react';
import { COURSES } from '../data';
import { useLearner } from '../context/LearnerContext';
import { SKILL_META, UI_TEXT } from '../i18n/translations';
import type { Course, SkillCategory } from '../types/curriculum';
import { isCourseLocked } from '../utils/arabicText';
import { CefrBadge } from '../components/CefrBadge';
import { SkillIcon } from '../components/SkillIcon';
import { LevelLockedModal } from '../components/LevelLockedModal';

const ALL_SKILLS: SkillCategory[] = [
  'reading',
  'listening',
  'speaking',
  'writing',
  'vocabulary',
  'grammar',
];

export const HomePage: React.FC = () => {
  const { uiLang, profile, navigate } = useLearner();
  const [lockedCourse, setLockedCourse] = useState<Course | null>(null);
  const t = UI_TEXT[uiLang];
  const Chevron = uiLang === 'ar' ? ChevronLeft : ChevronRight;

  const recommendedCourse = useMemo(() => {
    const exactMatch = COURSES.find(
      (c) => c.level === profile.generalLevel && c.featured
    );
    if (exactMatch) return exactMatch;
    const sameLevel = COURSES.find((c) => c.level === profile.generalLevel);
    if (sameLevel) return sameLevel;
    const unlocked = COURSES.filter(
      (c) => !isCourseLocked(c.level, profile.generalLevel)
    );
    return unlocked[unlocked.length - 1] || COURSES[0];
  }, [profile.generalLevel]);

  const handleOpenFeatured = () => {
    if (isCourseLocked(recommendedCourse.level, profile.generalLevel)) {
      setLockedCourse(recommendedCourse);
    } else {
      navigate(`/course/${recommendedCourse.id}`);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <section className="text-center space-y-5 pt-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight headline-balance">
          <span className="block">{t.heroTitle1}</span>
          <span className="block text-indigo-600 mt-1">{t.heroTitle2}</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-500 max-w-xl mx-auto leading-relaxed">
          {t.heroSubtitlePrefix}{' '}
          <strong className="font-bold text-slate-900">
            {profile.generalLevel}
          </strong>{' '}
          {t.heroSubtitleSuffix}
        </p>
        <div className="pt-1">
          <button
            type="button"
            onClick={() => navigate('/paths')}
            className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
          >
            {t.explorePaths}
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {t.recommendedTitle}
          </h2>
          <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold whitespace-nowrap">
            {t.basedOnLevel} {profile.generalLevel}
          </span>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase">
                {t.featuredCourse}
              </span>
              <CefrBadge level={recommendedCourse.level} />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-900">
                {uiLang === 'ar'
                  ? recommendedCourse.titleAr
                  : recommendedCourse.titleId}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {uiLang === 'ar'
                  ? recommendedCourse.shortDescAr
                  : recommendedCourse.shortDescId}
              </p>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleOpenFeatured}
                data-testid="featured-start-btn"
                className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{t.startLearning}</span>
                <Chevron className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mx-6 mb-6 rounded-xl bg-indigo-50/70 py-10 flex items-center justify-center">
            <GraduationCap
              className="w-16 h-16 text-indigo-300"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          {t.practiceHubs}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {ALL_SKILLS.map((skill) => {
            const meta = SKILL_META[skill];
            return (
              <button
                key={skill}
                type="button"
                onClick={() => navigate(`/skills/${skill}`)}
                data-testid={`hub-card-${skill}`}
                className="w-full text-start bg-white border border-gray-200 hover:border-indigo-300 rounded-xl p-5 shadow-xs transition-all cursor-pointer space-y-2"
              >
                <div className="flex items-center gap-3">
                  <SkillIcon skill={skill} size="md" />
                  <h3 className="text-base font-bold text-slate-900">
                    {uiLang === 'ar' ? meta.labelAr : meta.labelId}
                  </h3>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {uiLang === 'ar' ? meta.descAr : meta.descId}
                </p>
              </button>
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
