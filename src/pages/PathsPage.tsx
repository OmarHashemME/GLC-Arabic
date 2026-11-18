import React, { useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import { COURSES, LEARNING_PATHS } from '../data';
import { useLearner } from '../context/LearnerContext';
import { UI_TEXT } from '../i18n/translations';
import { isCourseLocked } from '../utils/arabicText';
import { CefrBadge } from '../components/CefrBadge';
import { LevelLockedModal } from '../components/LevelLockedModal';
import type { Course } from '../types/curriculum';

export const PathsPage: React.FC = () => {
  const { uiLang, profile, navigate } = useLearner();
  const t = UI_TEXT[uiLang];
  const [expandedPathId, setExpandedPathId] = useState<string | null>(null);
  const [lockedCourse, setLockedCourse] = useState<Course | null>(null);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900">
          {t.pathsTitle}
        </h1>
        <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto">
          {t.pathsSubtitle}
        </p>
      </div>

      <div className="space-y-5">
        {LEARNING_PATHS.map((path) => {
          const isExpanded = expandedPathId === path.id;
          const pathCourses = path.courseIds
            .map((id) => COURSES.find((c) => c.id === id))
            .filter((c): c is Course => Boolean(c));

          return (
            <div
              key={path.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs space-y-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-indigo-600">
                    {t.pathBadge}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    {path.targetLevel}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  {uiLang === 'ar' ? path.titleAr : path.titleId}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {uiLang === 'ar' ? path.descriptionAr : path.descriptionId}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setExpandedPathId(isExpanded ? null : path.id)
                }
                className="w-full py-2.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {isExpanded
                  ? uiLang === 'ar'
                    ? 'إخفاء خطوات المسار'
                    : 'Tutup Urutan Kursus'
                  : t.viewPath}
              </button>

              {isExpanded && (
                <div className="pt-3 border-t border-gray-100 space-y-2.5">
                  {pathCourses.map((course, idx) => {
                    const locked = isCourseLocked(
                      course.level,
                      profile.generalLevel
                    );
                    return (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() =>
                          locked
                            ? setLockedCourse(course)
                            : navigate(`/course/${course.id}`)
                        }
                        className={`w-full text-start p-3.5 rounded-xl border border-gray-200 hover:border-indigo-300 bg-gray-50/70 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          locked ? 'opacity-65' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-7 h-7 rounded-full bg-white border border-gray-200 text-xs font-bold text-slate-700 flex items-center justify-center shrink-0 tabular-nums">
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-slate-900 truncate">
                              {uiLang === 'ar'
                                ? course.titleAr
                                : course.titleId}
                            </div>
                            <div className="text-xs text-slate-500 tabular-nums">
                              {course.durationHours} jam · {course.exerciseCount} latihan
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <CefrBadge level={course.level} />
                          {locked ? (
                            <Lock
                              className="w-4 h-4 text-slate-500"
                              aria-hidden="true"
                            />
                          ) : (
                            <ArrowRight
                              className="w-4 h-4 text-indigo-600"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center text-sm font-medium text-slate-500">
          {t.morePaths}
        </div>
      </div>

      <LevelLockedModal
        course={lockedCourse}
        onClose={() => setLockedCourse(null)}
      />
    </div>
  );
};
