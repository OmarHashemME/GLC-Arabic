import React from 'react';
import { Lock, X } from 'lucide-react';
import type { Course } from '../types/curriculum';
import { useLearner } from '../context/LearnerContext';
import { CefrBadge } from './CefrBadge';

interface LevelLockedModalProps {
  course: Course | null;
  onClose: () => void;
}

export const LevelLockedModal: React.FC<LevelLockedModalProps> = ({
  course,
  onClose,
}) => {
  const { uiLang, profile, setGeneralLevel, navigate } = useLearner();

  if (!course) return null;

  const title = uiLang === 'ar' ? course.titleAr : course.titleId;

  const handleUnlockAndOpen = () => {
    setGeneralLevel(course.level);
    onClose();
    navigate(`/course/${course.id}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Kursus Terkunci"
      data-testid="level-locked-modal"
    >
      <div className="bg-white border border-gray-200 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" aria-hidden="true" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {uiLang === 'ar' ? 'المساق مقفل حالياً' : 'Kursus Terkunci'}
            </span>
            <CefrBadge level={course.level} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {uiLang === 'ar'
              ? `يتطلب هذا المساق مستوى ${course.level}، ومستواك الحالي هو ${profile.generalLevel}. يمكنك تحديث مستواك من ملفك الشخصي أو فتحه الآن.`
              : `Kursus ini dirancang untuk tingkat ${course.level}, sedangkan level Anda saat ini adalah ${profile.generalLevel}. Anda dapat menaikkan level di Profil atau langsung memperbarui level sekarang.`}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate('/profile');
            }}
            className="flex-1 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
          >
            {uiLang === 'ar' ? 'تعديل المستوى في الملف' : 'Atur Level di Profil'}
          </button>
          <button
            type="button"
            onClick={handleUnlockAndOpen}
            className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors cursor-pointer"
          >
            {uiLang === 'ar'
              ? `الترقية إلى ${course.level} والبدء`
              : `Naikkan ke ${course.level} & Buka`}
          </button>
        </div>
      </div>
    </div>
  );
};
