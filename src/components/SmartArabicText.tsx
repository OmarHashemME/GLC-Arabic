import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Bookmark, Check, X } from 'lucide-react';
import type { CEFRLevel, SmartWord } from '../types/curriculum';
import { tokenizeArabicWithSmartWords } from '../utils/arabicText';
import { useLearner } from '../context/LearnerContext';
import { CefrBadge } from './CefrBadge';

interface SmartArabicTextProps {
  text: string;
  smartWords: SmartWord[];
  showTashkeel?: boolean;
  className?: string;
}

function getUnderlineClass(level: CEFRLevel): string {
  if (level === 'A1' || level === 'A2') {
    return 'border-b-2 border-dotted border-indigo-500 hover:bg-indigo-50/80';
  }
  if (level === 'B1' || level === 'B2') {
    return 'border-b-2 border-dashed border-amber-500 hover:bg-amber-50/80';
  }
  return 'border-b-2 border-solid border-rose-500 hover:bg-rose-50/80';
}

export const SmartArabicText: React.FC<SmartArabicTextProps> = ({
  text,
  smartWords,
  showTashkeel = true,
  className = '',
}) => {
  const { saveToWordBank, isWordSaved, speakArabic, stopSpeaking } = useLearner();
  const [activeWord, setActiveWord] = useState<SmartWord | null>(null);
  const [speakingTarget, setSpeakingTarget] = useState<'word' | 'example' | null>(null);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const [anchorRect, setAnchorRect] = useState<{
    top: number;
    left: number;
    placeAbove: boolean;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const segments = tokenizeArabicWithSmartWords(text, smartWords, showTashkeel);

  const closePopover = () => {
    stopSpeaking();
    setSpeakingTarget(null);
    setSpeechNotice(null);
    setActiveWord(null);
  };

  useEffect(() => {
    if (!activeWord) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node) &&
        !(e.target as HTMLElement)?.closest('[data-smartword-trigger="true"]')
      ) {
        closePopover();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePopover();
    };

    const handleScroll = () => {
      closePopover();
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeWord]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [stopSpeaking]);

  const handleSpeak = (target: 'word' | 'example', textToSpeak: string) => {
    setSpeechNotice(null);
    if (speakingTarget === target) {
      stopSpeaking();
      setSpeakingTarget(null);
      return;
    }

    const started = speakArabic(textToSpeak, {
      onStart: () => setSpeakingTarget(target),
      onEnd: () => setSpeakingTarget((curr) => (curr === target ? null : curr)),
      onError: () => {
        setSpeakingTarget((curr) => (curr === target ? null : curr));
        setSpeechNotice('Audio pelafalan browser tidak tersedia di perangkat ini.');
      },
    });

    if (!started) {
      setSpeakingTarget(null);
      setSpeechNotice('Audio pelafalan browser tidak tersedia di perangkat ini.');
    }
  };

  const handleWordClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    word: SmartWord
  ) => {
    e.stopPropagation();
    if (activeWord?.id === word.id) {
      closePopover();
      return;
    }
    stopSpeaking();
    setSpeakingTarget(null);
    setSpeechNotice(null);
    const rect = e.currentTarget.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const placeAbove = spaceBelow < 320 && rect.top > 320;
    const clampedLeft = Math.min(
      Math.max(rect.left + rect.width / 2, 175),
      window.innerWidth - 175
    );

    setAnchorRect({
      top: placeAbove ? rect.top - 10 : rect.bottom + 10,
      left: clampedLeft,
      placeAbove,
    });
    setActiveWord(word);
  };

  return (
    <div ref={containerRef} dir="rtl" className={`relative ${className}`}>
      <p className="font-arabic-reading text-lg sm:text-xl text-slate-900">
        {segments.map((seg, idx) => {
          if (!seg.word) {
            return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
          }
          const word = seg.word;
          const isOpen = activeWord?.id === word.id;
          return (
            <button
              key={`${word.id}-${idx}`}
              type="button"
              data-smartword-trigger="true"
              data-testid={`smart-word-${word.id}`}
              aria-expanded={isOpen}
              onClick={(e) => handleWordClick(e, word)}
              className={`inline px-0.5 mx-0.5 rounded-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-600 ${getUnderlineClass(
                word.level
              )} ${isOpen ? 'bg-indigo-50 text-indigo-900' : ''}`}
            >
              {seg.text}
            </button>
          );
        })}
      </p>

      {activeWord && anchorRect && (
        <div
          ref={popoverRef}
          role="dialog"
          aria-label={`Detail kosakata ${activeWord.arabicWithTashkeel}`}
          data-testid="smart-word-popover"
          dir="ltr"
          style={{
            position: 'fixed',
            top: anchorRect.top,
            left: anchorRect.left,
            transform: anchorRect.placeAbove
              ? 'translate(-50%, -100%)'
              : 'translate(-50%, 0)',
          }}
          className="z-50 w-[min(92vw,340px)] bg-white border border-gray-200 rounded-xl shadow-xl p-4 text-left space-y-3"
        >
          <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                data-testid="popover-speak-word-btn"
                aria-pressed={speakingTarget === 'word'}
                data-speaking={speakingTarget === 'word' ? 'true' : 'false'}
                onClick={() => handleSpeak('word', activeWord.arabicWithTashkeel)}
                aria-label={
                  speakingTarget === 'word'
                    ? `Hentikan pelafalan ${activeWord.arabicWithTashkeel}`
                    : `Putar pelafalan ${activeWord.arabicWithTashkeel}`
                }
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                  speakingTarget === 'word'
                    ? 'bg-indigo-600 text-white ring-2 ring-indigo-200 animate-pulse'
                    : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
                }`}
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              </button>
              <div>
                <div
                  dir="rtl"
                  className="font-arabic-reading text-xl font-bold text-slate-900 leading-none"
                >
                  {activeWord.arabicWithTashkeel}
                </div>
                <div className="mt-1 flex items-center gap-1.5">
                  <CefrBadge level={activeWord.level} />
                  <span className="text-xs font-medium text-slate-500">
                    {speakingTarget === 'word' ? 'Memutar suara…' : 'i+1 Kosakata'}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={closePopover}
              aria-label="Tutup terjemahan"
              className="p-1 text-slate-400 hover:text-slate-700 rounded-md cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {speechNotice && (
            <div className="px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-800 flex items-center gap-1.5">
              <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{speechNotice}</span>
            </div>
          )}

          <div className="space-y-1">
            <div className="text-sm font-bold text-slate-900">
              {activeWord.indonesianMeaning}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {activeWord.indonesianNote}
            </p>
          </div>

          <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-100 space-y-1">
            <div
              dir="rtl"
              className="text-xs font-arabic-ui font-semibold text-slate-700 flex flex-wrap items-center justify-between gap-2"
            >
              <span>الجذر: {activeWord.root}</span>
              <span>الوزن: {activeWord.pattern}</span>
            </div>
            <p
              dir="rtl"
              className="text-xs font-arabic-ui text-slate-600 leading-relaxed"
            >
              {activeWord.arabicDefinition}
            </p>
          </div>

          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-slate-500">Contoh Konteks:</span>
              <button
                type="button"
                data-testid="popover-speak-example-btn"
                aria-pressed={speakingTarget === 'example'}
                onClick={() => handleSpeak('example', activeWord.exampleAr)}
                aria-label={`Putar contoh kalimat ${activeWord.exampleAr}`}
                className={`px-2 py-0.5 rounded-md inline-flex items-center gap-1 font-medium cursor-pointer transition-colors ${
                  speakingTarget === 'example'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
                }`}
              >
                <Volume2 className="w-3 h-3" aria-hidden="true" />
                <span>{speakingTarget === 'example' ? 'Memutar…' : 'Dengar'}</span>
              </button>
            </div>
            <p
              dir="rtl"
              className="font-arabic-reading text-sm text-slate-900 leading-loose"
            >
              {activeWord.exampleAr}
            </p>
            <p className="text-slate-600">{activeWord.exampleId}</p>
          </div>

          <button
            type="button"
            onClick={() => saveToWordBank(activeWord)}
            disabled={isWordSaved(activeWord.id)}
            className={`w-full px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              isWordSaved(activeWord.id)
                ? 'bg-emerald-50 text-emerald-700 cursor-default'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            {isWordSaved(activeWord.id) ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tersimpan di Bank Kata / تم الحفظ</span>
              </>
            ) : (
              <>
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                <span>+ Simpan ke Bank Kata / حفظ في بنك الكلمات</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
