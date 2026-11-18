import React, { useState } from 'react';
import { BookOpen, User, Menu, X, LogIn } from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import { SKILL_META, UI_TEXT } from '../i18n/translations';
import type { SkillCategory } from '../types/curriculum';
import { SkillIcon } from './SkillIcon';

const SKILL_LIST: SkillCategory[] = [
  'reading',
  'listening',
  'speaking',
  'writing',
  'vocabulary',
  'grammar',
];

export const ShellAHeader: React.FC = () => {
  const {
    uiLang,
    toggleUiLang,
    navigate,
    authUser,
    authLoading,
    signInWithGoogle,
    profile,
  } = useLearner();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const t = UI_TEXT[uiLang];

  const handleNav = (path: string) => {
    setDrawerOpen(false);
    navigate(path);
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600 shrink-0" aria-hidden="true" />
            <span>{t.brand}</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleUiLang}
              data-testid="lang-toggle"
              aria-label={
                uiLang === 'id'
                  ? 'Ganti bahasa antarmuka ke Arab (AR)'
                  : 'تبديل لغة الواجهة إلى الإندونيسية (ID)'
              }
              className="px-2 sm:px-3 py-1.5 rounded-full border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs font-bold text-slate-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className={uiLang === 'id' ? 'text-indigo-600' : 'text-slate-400'}>
                ID
              </span>
              <span className="mx-1 text-slate-300">/</span>
              <span className={uiLang === 'ar' ? 'text-indigo-600' : 'text-slate-400'}>
                AR
              </span>
            </button>

            {!authUser && (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                disabled={authLoading}
                data-testid="header-google-signin-btn"
                aria-label={uiLang === 'ar' ? 'تسجيل الدخول بحساب Google' : 'Masuk dengan Google'}
                className="px-2.5 sm:px-3 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {uiLang === 'ar' ? 'دخول Google' : 'Masuk Google'}
                </span>
                <span className="sm:hidden">
                  {uiLang === 'ar' ? 'دخول' : 'Masuk'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNav('/profile')}
              aria-label={authUser ? `Profil ${profile.name}` : 'Profil Pelajar'}
              data-testid="profile-nav-btn"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-slate-700 flex items-center justify-center overflow-hidden transition-colors shrink-0 cursor-pointer"
            >
              {authUser && profile.photoURL ? (
                <img
                  src={profile.photoURL}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka menu navigasi"
              data-testid="drawer-open-btn"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg hover:bg-gray-100 text-slate-700 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-white overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi GLC Arabic"
          data-testid="nav-drawer"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="h-16 flex items-center justify-between border-b border-gray-100">
              <button
                type="button"
                onClick={() => handleNav('/')}
                className="flex items-center gap-2.5 text-slate-900 font-bold text-lg cursor-pointer"
              >
                <BookOpen className="w-6 h-6 text-indigo-600" aria-hidden="true" />
                <span>{t.brand}</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleNav('/profile')}
                  aria-label="Profil Pelajar"
                  className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-slate-700 flex items-center justify-center cursor-pointer"
                >
                  <User className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Tutup menu"
                  data-testid="drawer-close-btn"
                  className="w-9 h-9 rounded-lg border border-gray-200 hover:bg-gray-100 text-slate-700 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <nav aria-label="Menu utama" className="py-4 space-y-1">
              <button
                type="button"
                onClick={() => handleNav('/')}
                className="w-full text-start px-3 py-3 text-base font-medium text-slate-800 hover:bg-gray-50 rounded-lg cursor-pointer"
              >
                {t.navHome}
              </button>
              <button
                type="button"
                onClick={() => handleNav('/discover')}
                className="w-full text-start px-3 py-3 text-base font-medium text-slate-800 hover:bg-gray-50 rounded-lg cursor-pointer"
              >
                {t.navDiscover}
              </button>
              <button
                type="button"
                onClick={() => handleNav('/paths')}
                className="w-full text-start px-3 py-3 text-base font-medium text-slate-800 hover:bg-gray-50 rounded-lg cursor-pointer"
              >
                {t.navPaths}
              </button>
              <button
                type="button"
                onClick={() => handleNav('/community')}
                className="w-full text-start px-3 py-3 text-base font-medium text-slate-800 hover:bg-gray-50 rounded-lg cursor-pointer"
              >
                {t.navCommunity}
              </button>

              <div className="my-4 border-t border-gray-100 pt-4">
                <div className="px-3 pb-2 text-xs font-bold tracking-wider text-slate-400 uppercase">
                  {t.navSkillsLabel}
                </div>
                <div className="space-y-1">
                  {SKILL_LIST.map((skill) => {
                    const meta = SKILL_META[skill];
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => handleNav(`/skills/${skill}`)}
                        className="w-full flex items-center gap-3 px-3 py-3 text-base font-medium text-slate-800 hover:bg-gray-50 rounded-lg cursor-pointer"
                      >
                        <SkillIcon skill={skill} size="md" />
                        <span>{uiLang === 'ar' ? meta.labelAr : meta.labelId}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};
