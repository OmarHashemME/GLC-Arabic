import React from 'react';
import type { CEFRLevel } from '../types/curriculum';

interface CefrBadgeProps {
  level: CEFRLevel;
  circular?: boolean;
}

export const CefrBadge: React.FC<CefrBadgeProps> = ({
  level,
  circular = false,
}) => {
  const colorClasses =
    level === 'A1' || level === 'A2'
      ? 'bg-emerald-50 text-emerald-700'
      : level === 'B1' || level === 'B2'
      ? 'bg-amber-50 text-amber-700'
      : 'bg-rose-50 text-rose-700';

  if (circular) {
    return (
      <span
        className={`w-9 h-9 rounded-full inline-flex items-center justify-center text-xs font-bold tabular-nums shrink-0 ${colorClasses}`}
      >
        {level}
      </span>
    );
  }

  return (
    <span
      className={`px-2 py-0.5 rounded-md text-xs font-bold tabular-nums shrink-0 ${colorClasses}`}
    >
      {level}
    </span>
  );
};
