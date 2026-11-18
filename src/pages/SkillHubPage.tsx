import React, { useState } from 'react';
import { List, LayoutGrid } from 'lucide-react';
import { COURSES } from '../data';
import { useLearner } from '../context/LearnerContext';
import { SKILL_META, UI_TEXT } from '../i18n/translations';
import type { CEFRLevel, Course, SkillCategory } from '../types/curriculum';
import { SkillIcon } from '../components/SkillIcon';
import { CefrBadge } from '../components/CefrBadge';
import { CourseCard } from '../components/CourseCard';
import { LevelLockedModal } from '../components/LevelLockedModal';

interface SkillHubPageProps {
  skill: SkillCategory;
}

const CEFR_ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const SkillHubPage: React.FC<SkillHubPageProps> = ({ skill }) => {
  const { uiLang } = useLearner();
  const t = UI_TEXT[uiLang];
  const meta = SKILL_META[skill];
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [lockedCourse, setLockedCourse] = useState<Course | null>(null);

  const skillCourses = COURSES.filter((c) => c.skill === skill);
  const groupedByLevel = CEFR_ORDER.map((lvl) => ({
    level: lvl,
    courses: skillCourses.filter((c) => c.level === lvl),
  })).filter((group) => group.courses.length > 0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex items-start gap-4">
        <SkillIcon skill={skill} size="lg" tintedBox />
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-slate-900">
            {uiLang === 'ar' ? meta.labelAr : meta.labelId}
          </h1>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            {uiLang === 'ar' ? meta.descAr : meta.descId}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-extrabold text-slate-900">
          {t.courseProgression}
        </h2>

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

      <div className="space-y-6">
        {groupedByLevel.map((group) => (
          <section
            key={group.level}
            className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4"
          >
            <div className="flex items-center gap-3">
              <CefrBadge level={group.level} circular />
              <h3 className="text-lg font-bold text-slate-900">
                {uiLang === 'ar'
                  ? `مساقات المستوى ${group.level}`
                  : `${group.level} Level Courses`}
              </h3>
            </div>

            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 gap-4'
                  : 'flex flex-col gap-3.5'
              }
            >
              {group.courses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onLockedClick={setLockedCourse}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      <LevelLockedModal
        course={lockedCourse}
        onClose={() => setLockedCourse(null)}
      />
    </div>
  );
};
