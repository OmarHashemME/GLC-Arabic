import React from 'react';
import { BookOpen, Globe, MessageCircle, Share2 } from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import { SKILL_META, UI_TEXT } from '../i18n/translations';
import type { SkillCategory } from '../types/curriculum';

const SKILLS_LEFT: SkillCategory[] = ['reading', 'listening', 'speaking'];
const SKILLS_RIGHT: SkillCategory[] = ['writing', 'vocabulary', 'grammar'];

export const ShellAFooter: React.FC = () => {
  const { uiLang, navigate } = useLearner();
  const t = UI_TEXT[uiLang];

  return (
    <footer className="bg-slate-900 text-slate-200 mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 text-white font-bold text-lg cursor-pointer"
            >
              <BookOpen className="w-6 h-6 text-indigo-400" aria-hidden="true" />
              <span>{t.brand}</span>
            </button>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t.footerTagline}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              {t.footerExplore}
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/discover')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  {t.navDiscover}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/paths')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  {t.navPaths}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/community')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  {t.navCommunity}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              {t.footerSkills}
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {[...SKILLS_LEFT, ...SKILLS_RIGHT].map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => navigate(`/skills/${skill}`)}
                  className="text-start text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  {uiLang === 'ar'
                    ? SKILL_META[skill].labelAr
                    : SKILL_META[skill].labelId}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{t.copyright}</p>
          <div className="flex items-center gap-4 text-slate-400">
            <button
              type="button"
              onClick={() => navigate('/discover')}
              aria-label="Eksplorasi Kurikulum"
              className="hover:text-white transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/community')}
              aria-label="Diskusi Komunitas"
              className="hover:text-white transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/paths')}
              aria-label="Jalur Pembelajaran"
              className="hover:text-white transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
