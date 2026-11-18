import React from 'react';
import { Lock } from 'lucide-react';
import type { Course } from '../types/curriculum';
import { useLearner } from '../context/LearnerContext';
import { isCourseLocked } from '../utils/arabicText';
import { SkillIcon } from './SkillIcon';
import { CefrBadge } from './CefrBadge';

interface CourseCardProps {
  course: Course;
  onLockedClick: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  onLockedClick,
}) => {
  const { uiLang, profile, navigate } = useLearner();
  const locked = isCourseLocked(course.level, profile.generalLevel);

  const title = uiLang === 'ar' ? course.titleAr : course.titleId;
  const shortDesc = uiLang === 'ar' ? course.shortDescAr : course.shortDescId;
  const prereq = uiLang === 'ar' ? course.prerequisitesAr : course.prerequisitesId;
  const durationLabel =
    uiLang === 'ar'
      ? `${course.durationHours} ساعات · ${course.exerciseCount} تمارين تفاعلية`
      : `${course.durationHours} hours • ${course.exerciseCount} interactive exercises`;

  const handleClick = () => {
    if (locked) {
      onLockedClick(course);
    } else {
      navigate(`/course/${course.id}`);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      data-testid={`course-card-${course.id}`}
      data-locked={locked ? 'true' : 'false'}
      className={`relative w-full text-start bg-white border border-gray-200 rounded-xl p-5 shadow-xs transition-all hover:border-indigo-300 cursor-pointer flex flex-col justify-between gap-4 ${
        locked ? 'opacity-60' : ''
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5 min-w-0">
            <SkillIcon skill={course.skill} size="md" tintedBox />
            <div className="min-w-0">
              <h3 className="text-base font-bold text-slate-900 leading-snug line-clamp-2">
                {title}
              </h3>
              <p className="text-xs text-slate-500 mt-1 tabular-nums">
                {durationLabel}
              </p>
            </div>
          </div>

          <CefrBadge level={course.level} />
        </div>

        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
          {shortDesc}
        </p>
      </div>

      <div className="pt-3 border-t border-gray-100 text-xs text-slate-500">
        {prereq}
      </div>

      {locked && (
        <div
          aria-label={`Terkunci, membutuhkan level ${course.level}`}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="w-12 h-12 rounded-full bg-slate-900/75 text-white flex items-center justify-center shadow-md">
            <Lock className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>
      )}
    </button>
  );
};
