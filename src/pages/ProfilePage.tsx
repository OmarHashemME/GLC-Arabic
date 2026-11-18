import React, { useState } from 'react';
import {
  User,
  ChevronDown,
  ChevronUp,
  Volume2,
  Trash2,
  BookOpen,
  LogIn,
  LogOut,
} from 'lucide-react';
import { COURSES } from '../data';
import { useLearner } from '../context/LearnerContext';
import { SKILL_META, UI_TEXT } from '../i18n/translations';
import type { CEFRLevel, SkillCategory } from '../types/curriculum';
import { calculateCourseProgress } from '../utils/arabicText';
import { CefrBadge } from '../components/CefrBadge';
import { SkillIcon } from '../components/SkillIcon';
import { PlacementTestModal } from '../components/PlacementTestModal';

const CEFR_LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const ALL_SKILLS: SkillCategory[] = [
  'reading',
  'listening',
  'speaking',
  'writing',
  'vocabulary',
  'grammar',
];

export const ProfilePage: React.FC = () => {
  const {
    uiLang,
    profile,
    setGeneralLevel,
    setSkillLevel,
    courseProgress,
    wordBank,
    removeFromWordBank,
    speakArabic,
    navigate,
    authUser,
    authLoading,
    authError,
    signInWithGoogle,
    signOutGoogle,
    clearAuthError,
  } = useLearner();
  const t = UI_TEXT[uiLang];

  const [editingLevels, setEditingLevels] = useState(false);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [placementOpen, setPlacementOpen] = useState(false);

  const enrolledCourses = COURSES.filter(
    (c) => (courseProgress[c.id]?.length ?? 0) > 0 || c.id === 'arabic-indonesian-cognates'
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="space-y-4 pb-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center overflow-hidden shrink-0">
              {authUser && profile.photoURL ? (
                <img
                  src={profile.photoURL}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-7 h-7" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {t.welcomeBack}, {profile.name}!
              </h1>
              <p className="text-sm text-slate-500 truncate">{profile.email}</p>
            </div>
          </div>

          {authUser ? (
            <button
              type="button"
              onClick={() => void signOutGoogle()}
              data-testid="google-signout-btn"
              className="px-4 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-sm font-semibold text-slate-700 inline-flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>{uiLang === 'ar' ? 'تسجيل الخروج' : 'Keluar Akun'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              disabled={authLoading}
              data-testid="profile-google-signin-btn"
              className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>
                {authLoading
                  ? uiLang === 'ar'
                    ? 'جاري تسجيل الدخول...'
                    : 'Memproses...'
                  : uiLang === 'ar'
                    ? 'تسجيل الدخول بحساب Google'
                    : 'Masuk dengan Google'}
              </span>
            </button>
          )}
        </div>

        {!authUser && (
          <p className="text-xs text-slate-600 bg-indigo-50/70 border border-indigo-100 rounded-xl px-4 py-3">
            {uiLang === 'ar'
              ? 'سجّل الدخول بحساب Google لحفظ تقدمك وبنك الكلمات ومستوى CEFR تلقائياً عبر الأجهزة.'
              : 'Masuk dengan akun Google untuk menyimpan progres kursus, nilai ujian, level CEFR, dan Bank Kata Anda ke cloud secara otomatis.'}
          </p>
        )}

        {authError && (
          <div
            role="alert"
            className="px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center justify-between gap-3"
          >
            <span>{authError}</span>
            <button
              type="button"
              onClick={clearAuthError}
              className="font-semibold underline shrink-0 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}
      </div>

      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold text-slate-900">
            {t.proficiencyLevel}
          </h2>
          <button
            type="button"
            onClick={() => setEditingLevels((prev) => !prev)}
            data-testid="edit-levels-btn"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
          >
            {editingLevels
              ? uiLang === 'ar'
                ? 'إغلاق التعديل'
                : 'Selesai Edit'
              : t.editLevels}
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="p-6 space-y-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">
                {t.generalProficiency}
              </h3>
              <p className="text-sm text-slate-500">{t.generalProfDesc}</p>
            </div>

            {editingLevels ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {CEFR_LEVELS.map((lvl) => {
                  const active = profile.generalLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setGeneralLevel(lvl)}
                      data-testid={`set-level-${lvl}`}
                      className={`px-4 py-2 rounded-lg text-sm font-bold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white text-slate-700 border-gray-200 hover:border-indigo-300'
                      }`}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div>
                <span
                  data-testid="profile-current-level"
                  className="inline-flex items-center px-5 py-2 rounded-full bg-indigo-50 text-indigo-700 text-base font-extrabold tabular-nums"
                >
                  {profile.generalLevel}
                </span>
              </div>
            )}
          </div>

          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-indigo-900 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
              AR
            </div>
            <div className="text-sm text-slate-700">
              <span>{t.placementBannerText} </span>
              <button
                type="button"
                onClick={() => setPlacementOpen(true)}
                data-testid="open-placement-btn"
                className="font-semibold text-indigo-600 hover:underline cursor-pointer"
              >
                {t.placementBannerAction}
              </button>
              <span>.</span>
            </div>
          </div>

          <div className="border-t border-gray-200">
            <button
              type="button"
              onClick={() => setAdvancedOpen((prev) => !prev)}
              aria-expanded={advancedOpen}
              className="w-full px-6 py-4 flex items-center justify-between gap-3 text-sm font-semibold text-slate-800 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <span>{t.advancedSkillAccordion}</span>
              {advancedOpen ? (
                <ChevronUp className="w-4 h-4 text-slate-400" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" aria-hidden="true" />
              )}
            </button>

            {advancedOpen && (
              <div className="px-6 pb-6 pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-gray-100">
                {ALL_SKILLS.map((sk) => {
                  const currentSkillLvl =
                    profile.skillLevels[sk] ?? profile.generalLevel;
                  return (
                    <div
                      key={sk}
                      className="p-3 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2">
                        <SkillIcon skill={sk} size="sm" />
                        <span className="text-sm font-semibold text-slate-800">
                          {uiLang === 'ar'
                            ? SKILL_META[sk].labelAr
                            : SKILL_META[sk].labelId}
                        </span>
                      </div>
                      <select
                        aria-label={`Level ${SKILL_META[sk].labelId}`}
                        value={currentSkillLvl}
                        onChange={(e) =>
                          setSkillLevel(sk, e.target.value as CEFRLevel)
                        }
                        className="px-2.5 py-1 text-xs font-bold bg-white border border-gray-200 rounded-lg text-slate-800"
                      >
                        {CEFR_LEVELS.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">
          {t.yourCourses}
        </h2>
        <div className="space-y-3.5">
          {enrolledCourses.map((course) => {
            const prog = calculateCourseProgress(
              course,
              courseProgress[course.id] ?? []
            );
            return (
              <div
                key={course.id}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-4"
              >
                <div className="flex items-start gap-3.5">
                  <SkillIcon skill={course.skill} size="md" tintedBox />
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-900">
                        {uiLang === 'ar' ? course.titleAr : course.titleId}
                      </h3>
                      <CefrBadge level={course.level} />
                    </div>
                    <p className="text-sm text-slate-600">
                      {uiLang === 'ar'
                        ? course.shortDescAr
                        : course.shortDescId}
                    </p>
                    <div className="text-xs font-semibold text-slate-500 pt-1 tabular-nums">
                      {prog.completed} / {prog.total} pelajaran selesai ({prog.percent}%)
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(`/course/${course.id}`)}
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {t.continueCourse}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-slate-900">
            {t.savedWordBank}
          </h2>
          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            {wordBank.length} kata
          </span>
        </div>

        {wordBank.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center space-y-2">
            <BookOpen
              className="w-8 h-8 text-slate-300 mx-auto"
              aria-hidden="true"
            />
            <p className="text-sm font-semibold text-slate-800">
              Bank Kata Anda masih kosong
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Ketuk kata Arab yang bergaris bawah di dalam pelajaran atau artikel, lalu tekan «Simpan ke Bank Kata» untuk mengumpulkannya di sini.
            </p>
          </div>
        ) : (
          <div
            data-testid="word-bank-list"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
          >
            {wordBank.map((word) => (
              <div
                key={word.id}
                className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div
                      dir="rtl"
                      className="font-arabic-reading text-xl font-bold text-slate-900"
                    >
                      {word.arabicWithTashkeel}
                    </div>
                    <div className="text-sm font-bold text-indigo-700">
                      {word.indonesianMeaning}
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <CefrBadge level={word.level} />
                    <button
                      type="button"
                      onClick={() => speakArabic(word.arabicWithTashkeel)}
                      aria-label={`Dengarkan ${word.arabicWithTashkeel}`}
                      className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromWordBank(word.id)}
                      aria-label={`Hapus ${word.arabicWithTashkeel}`}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div
                  dir="rtl"
                  className="text-xs font-arabic-ui text-slate-500 flex items-center justify-between"
                >
                  <span>الجذر: {word.root}</span>
                  <span>الوزن: {word.pattern}</span>
                </div>
                <p className="text-xs text-slate-600">{word.indonesianNote}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <PlacementTestModal
        open={placementOpen}
        onClose={() => setPlacementOpen(false)}
      />
    </div>
  );
};
