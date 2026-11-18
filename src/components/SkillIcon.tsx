import React from 'react';
import {
  BookOpen,
  Headphones,
  Mic,
  PenLine,
  Lightbulb,
  GraduationCap,
} from 'lucide-react';
import type { SkillCategory } from '../types/curriculum';

interface SkillIconProps {
  skill: SkillCategory;
  size?: 'sm' | 'md' | 'lg';
  tintedBox?: boolean;
}

export const SkillIcon: React.FC<SkillIconProps> = ({
  skill,
  size = 'md',
  tintedBox = false,
}) => {
  const iconClass =
    size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-7 h-7' : 'w-5 h-5';

  const renderGlyph = () => {
    switch (skill) {
      case 'reading':
        return <BookOpen className={iconClass} aria-hidden="true" />;
      case 'listening':
        return <Headphones className={iconClass} aria-hidden="true" />;
      case 'speaking':
        return <Mic className={iconClass} aria-hidden="true" />;
      case 'writing':
        return <PenLine className={iconClass} aria-hidden="true" />;
      case 'vocabulary':
        return <Lightbulb className={iconClass} aria-hidden="true" />;
      case 'grammar':
        return <GraduationCap className={iconClass} aria-hidden="true" />;
    }
  };

  if (!tintedBox) {
    return <span className="text-indigo-600 shrink-0">{renderGlyph()}</span>;
  }

  const boxSize =
    size === 'lg' ? 'w-14 h-14 rounded-2xl' : 'w-11 h-11 rounded-xl';

  return (
    <div
      className={`${boxSize} bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0`}
    >
      {renderGlyph()}
    </div>
  );
};
